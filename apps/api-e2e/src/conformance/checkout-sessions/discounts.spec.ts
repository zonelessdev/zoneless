import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Gap,
  Pay,
} from '../../support/Conformance';

const SUCCESS_URL = 'https://example.com/thanks';

const Item = (
  amount: number,
  quantity = 1,
  product?: string
): Stripe.Checkout.SessionCreateParams.LineItem => ({
  price_data: {
    currency: CURRENCY,
    unit_amount: amount,
    ...(product ? { product } : { product_data: { name: 'Notebook' } }),
  },
  quantity,
});

function Open(
  stripe: Stripe,
  params: Stripe.Checkout.SessionCreateParams
): Promise<Stripe.Checkout.Session> {
  return stripe.checkout.sessions.create({
    mode: 'payment',
    success_url: SUCCESS_URL,
    ...params,
  });
}

describe('A Checkout Session with a discount', () => {
  let stripe: Stripe;
  let coupon: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Session Discount Conformance');
    coupon = (
      await stripe.coupons.create({ percent_off: 33.33, name: 'A third' })
    ).id;
  });

  it('rounds the discount to the nearest cent, on the whole and not on each line', async () => {
    const session = await Open(stripe, {
      line_items: [Item(105), Item(105), Item(105)],
      discounts: [{ coupon }],
    });
    // A third of 315 is 104.99. Of 105, three times, it would be 34.9965.
    expect(session).toMatchObject({
      amount_subtotal: 315,
      amount_total: 210,
      total_details: { amount_discount: 105 },
      discounts: [{ coupon, promotion_code: null }],
    });
  });

  it('shares the discount between its lines, so that they add up to it', async () => {
    const session = await Open(stripe, {
      line_items: [Item(105), Item(499, 3), Item(1)],
      discounts: [{ coupon }],
    });
    const { data } = await stripe.checkout.sessions.listLineItems(session.id);

    // The line items come back in no set order, so they are told by their amount.
    const byAmount = new Map(
      data.map((line) => [line.amount_subtotal, line.amount_discount])
    );
    const discount = session.total_details?.amount_discount;
    expect(discount).toBe(534);
    expect([...byAmount.values()].reduce((sum, part) => sum + part, 0)).toBe(
      discount
    );
    for (const line of data) {
      expect(line.amount_total).toBe(
        line.amount_subtotal - line.amount_discount
      );
    }
  });

  it('says in `total_details.breakdown` which discount took what off', async () => {
    const session = await Open(stripe, {
      line_items: [Item(1000)],
      discounts: [{ coupon }],
      expand: ['total_details.breakdown', 'line_items.data.discounts'],
    });
    const taken = {
      amount: 333,
      discount: {
        object: 'discount',
        checkout_session: null,
        promotion_code: null,
        source: { type: 'coupon', coupon },
      },
    };
    expect(session.total_details?.breakdown?.discounts).toMatchObject([taken]);
    expect(session.line_items?.data).toMatchObject([
      { amount_discount: 333, discounts: [taken] },
    ]);
  });

  Gap(
    'leaves `total_details.breakdown` out unless it is expanded',
    async () => {
      const session = await Open(stripe, {
        line_items: [Item(1000)],
        discounts: [{ coupon }],
      });
      expect(session.total_details?.amount_discount).toBe(333);
      expect(session.total_details?.breakdown ?? null).toBeNull();
    }
  );

  it('gives the coupon in full when that is expanded', async () => {
    const session = await Open(stripe, {
      line_items: [Item(1000)],
      discounts: [{ coupon }],
      expand: ['discounts.coupon'],
    });
    expect(session.discounts?.[0].coupon).toMatchObject({
      id: coupon,
      object: 'coupon',
      name: 'A third',
    });
  });

  Gap('takes it off the first payment of a subscription too', async () => {
    const { price_data, ...item } = Item(1000);
    const session = await Open(stripe, {
      mode: 'subscription',
      line_items: [
        {
          ...item,
          price_data: {
            ...(price_data as Stripe.Checkout.SessionCreateParams.LineItem.PriceData),
            recurring: { interval: 'month' },
          },
        },
      ],
      discounts: [{ coupon }],
    });
    expect(session.amount_total).toBe(667);
  });

  it('keeps the discount when its coupon is deleted', async () => {
    const { id } = await stripe.coupons.create({ percent_off: 50 });
    const session = await Open(stripe, {
      line_items: [Item(1000)],
      discounts: [{ coupon: id }],
    });
    await stripe.coupons.del(id);

    expect(await stripe.checkout.sessions.retrieve(session.id)).toMatchObject({
      status: 'open',
      amount_total: 500,
    });
  });

  it('is not a redemption until it is paid', async () => {
    const { id } = await stripe.coupons.create({
      percent_off: 50,
      max_redemptions: 1,
    });
    const params = { line_items: [Item(1000)], discounts: [{ coupon: id }] };
    await Open(stripe, params);
    await Open(stripe, params);

    expect(await stripe.coupons.retrieve(id)).toMatchObject({
      times_redeemed: 0,
      valid: true,
    });
  });
});

describe('A Checkout Session with an amount off', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Session Amount Off Conformance');
  });

  const AmountOff = (amount_off: number, products?: string[]) =>
    stripe.coupons.create({
      amount_off,
      currency: CURRENCY,
      applies_to: products && { products },
    });

  it('takes it off the total once, whatever the quantity', async () => {
    const { id } = await AmountOff(700);
    const session = await Open(stripe, {
      line_items: [Item(1000, 2), Item(500)],
      discounts: [{ coupon: id }],
    });
    expect(session).toMatchObject({
      amount_subtotal: 2500,
      amount_total: 1800,
    });
  });

  it('is free, and not less, when that is more than its total', async () => {
    const { id } = await AmountOff(5000);
    const session = await Open(stripe, {
      line_items: [Item(1200)],
      discounts: [{ coupon: id }],
    });
    expect(session).toMatchObject({
      amount_subtotal: 1200,
      amount_total: 0,
      payment_intent: null,
      payment_status: 'unpaid',
      status: 'open',
      total_details: { amount_discount: 1200 },
    });
  });

  it('takes it off the products of the coupon alone', async () => {
    const mug = await stripe.products.create({ name: 'Mug' });
    const bowl = await stripe.products.create({ name: 'Bowl' });
    const { id } = await AmountOff(2000, [mug.id]);
    const session = await Open(stripe, {
      line_items: [Item(1500, 1, mug.id), Item(4000, 1, bowl.id)],
      discounts: [{ coupon: id }],
    });
    const { data } = await stripe.checkout.sessions.listLineItems(session.id);

    expect(session).toMatchObject({
      amount_subtotal: 5500,
      amount_total: 4000,
    });
    expect(
      data.map(({ amount_subtotal, amount_discount }) => [
        amount_subtotal,
        amount_discount,
      ])
    ).toEqual(
      expect.arrayContaining([
        [1500, 1500],
        [4000, 0],
      ])
    );
  });
});

describe('A Checkout Session with a promotion code', () => {
  let stripe: Stripe;
  let coupon: string;
  let customer: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Session Promotion Code Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 10 })).id;
    customer = (await stripe.customers.create({ name: 'Yusuf Demir' })).id;
  });

  const Code = async (
    params: Partial<Stripe.PromotionCodeCreateParams> = {}
  ) => {
    const { id } = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      ...params,
    });
    return id;
  };

  const With = (
    promotion_code: string,
    params: Partial<Stripe.Checkout.SessionCreateParams> = {}
  ) =>
    Open(stripe, {
      line_items: [Item(2000)],
      discounts: [{ promotion_code }],
      ...params,
    });

  it('takes off what its coupon does, and names the code and not the coupon', async () => {
    const promotion_code = await Code();
    expect(await With(promotion_code)).toMatchObject({
      amount_total: 1800,
      discounts: [{ coupon: null, promotion_code }],
    });
  });

  it('is taken at the minimum amount of the code, and refused under it', async () => {
    const promotion_code = await Code({
      restrictions: { minimum_amount: 2000, minimum_amount_currency: CURRENCY },
    });
    expect((await With(promotion_code)).amount_total).toBe(1800);
    await expect(
      With(promotion_code, { line_items: [Item(1999)] })
    ).rejects.toMatchObject({
      statusCode: 400,
      code: 'promotion_code_amount_insufficient',
    });
  });

  it('is taken for the customer of the code, and refused for anyone else', async () => {
    const promotion_code = await Code({ customer });
    const other = await stripe.customers.create({ name: 'Anouk Petit' });

    expect((await With(promotion_code, { customer })).amount_total).toBe(1800);
    for (const params of [{ customer: other.id }, {}]) {
      await expect(With(promotion_code, params)).rejects.toMatchObject({
        statusCode: 400,
        code: 'promotion_code_customer_mismatch',
      });
    }
  });

  it('is refused a code that is turned off', async () => {
    const promotion_code = await Code();
    await stripe.promotionCodes.update(promotion_code, { active: false });
    await expect(With(promotion_code)).rejects.toMatchObject({
      statusCode: 400,
      code: 'promotion_code_inactive',
    });
  });
});

describe('A Checkout Session with a discount it cannot have', () => {
  let stripe: Stripe;
  let coupon: string;

  const refused = { statusCode: 400, rawType: 'invalid_request_error' };

  const With = (params: Partial<Stripe.Checkout.SessionCreateParams>) =>
    Open(stripe, { line_items: [Item(2000)], ...params });

  beforeAll(async () => {
    stripe = await ConformanceClient('Session Discount Errors Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 10 })).id;
  });

  it('is refused a coupon or a promotion code there is not', async () => {
    await expect(
      With({ discounts: [{ coupon: 'no-such' }] })
    ).rejects.toMatchObject({
      code: 'resource_missing',
      param: 'discounts[0][coupon]',
    });
    await expect(
      With({ discounts: [{ promotion_code: 'promo_missing' }] })
    ).rejects.toMatchObject({
      code: 'resource_missing',
      param: 'discounts[0][promotion_code]',
    });
  });

  it('is refused a discount and a box for promotion codes at once', async () => {
    await expect(
      With({ discounts: [{ coupon }], allow_promotion_codes: true })
    ).rejects.toMatchObject({ ...refused, param: 'allow_promotion_codes' });
  });

  it('is refused two discounts', async () => {
    await expect(
      With({ discounts: [{ coupon }, { coupon }] })
    ).rejects.toMatchObject(refused);
  });

  it('is refused a coupon for none of its products', async () => {
    const lamp = await stripe.products.create({ name: 'Lamp' });
    const { id } = await stripe.coupons.create({
      percent_off: 10,
      applies_to: { products: [lamp.id] },
    });
    await expect(With({ discounts: [{ coupon: id }] })).rejects.toMatchObject({
      ...refused,
      code: 'coupon_applies_to_nothing',
    });
  });
});

describe('A Checkout Session of a customer, with a promotion code for a first order', () => {
  let stripe: Stripe;
  let promotion_code: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Session First Order Conformance');
    const coupon = await stripe.coupons.create({ percent_off: 10 });
    const code = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon: coupon.id },
      restrictions: { first_time_transaction: true },
    });
    promotion_code = code.id;
  });

  const For = (customer?: string) =>
    Open(stripe, {
      line_items: [Item(2000)],
      discounts: [{ promotion_code }],
      customer,
    });

  it('has the discount when the customer has paid for nothing, or is not known', async () => {
    const { id } = await stripe.customers.create({ name: 'Marisol Vega' });
    expect((await For(id)).amount_total).toBe(1800);
    expect((await For()).amount_total).toBe(1800);
  });

  it('is refused when the customer has paid before', async () => {
    const { id } = await stripe.customers.create({ name: 'Henrik Dahl' });
    await Pay(stripe, { amount: 1500, customer: id });
    await expect(For(id)).rejects.toMatchObject({
      statusCode: 400,
      code: 'promotion_code_customer_not_first_time',
    });
  });
});
