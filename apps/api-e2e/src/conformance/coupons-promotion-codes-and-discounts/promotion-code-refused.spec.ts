import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

const DAY = 24 * 60 * 60;
const Now = () => Math.floor(Date.now() / 1000);
const refused = { statusCode: 400, rawType: 'invalid_request_error' };

describe('A promotion code that cannot be', () => {
  let stripe: Stripe;
  let coupon: string;

  const Create = (params: object) =>
    stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      ...params,
    } as Stripe.PromotionCodeCreateParams);

  beforeAll(async () => {
    stripe = await ConformanceClient('Promotion Code Errors Conformance');
    const created = await stripe.coupons.create({
      percent_off: 20,
      max_redemptions: 5,
      redeem_by: Now() + 10 * DAY,
    });
    coupon = created.id;
  });

  it.each<[string, () => object]>([
    ['nothing to promote', () => ({ promotion: undefined })],
    ['no coupon to promote', () => ({ promotion: { type: 'coupon' } })],
    ['an empty code', () => ({ code: '' })],
    ['a code with a space in it', () => ({ code: 'SPRING SALE' })],
    ['a limit of no redemptions', () => ({ max_redemptions: 0 })],
    ['a higher limit than its coupon has', () => ({ max_redemptions: 6 })],
    ['a time to expire that has passed', () => ({ expires_at: Now() - DAY })],
    [
      'a time to expire after its coupon does',
      () => ({ expires_at: Now() + 11 * DAY }),
    ],
    [
      'a minimum amount without its currency',
      () => ({ restrictions: { minimum_amount: 500 } }),
    ],
    [
      'the currency of a minimum amount without the amount',
      () => ({ restrictions: { minimum_amount_currency: CURRENCY } }),
    ],
    [
      'a minimum amount of nothing',
      () => ({
        restrictions: { minimum_amount: 0, minimum_amount_currency: CURRENCY },
      }),
    ],
  ])('is refused with %s', async (_, params) => {
    await expect(Create(params())).rejects.toMatchObject(refused);
  });

  it('is refused a coupon or a customer there is not', async () => {
    await expect(
      Create({ promotion: { type: 'coupon', coupon: 'no-such' } })
    ).rejects.toMatchObject({
      code: 'resource_missing',
      param: 'promotion[coupon]',
    });
    await expect(Create({ customer: 'cus_missing' })).rejects.toMatchObject({
      code: 'resource_missing',
      param: 'customer',
    });
  });

  it('is not found when there is none with its ID', async () => {
    const missing = {
      statusCode: 404,
      code: 'resource_missing',
      param: 'promotion_code',
    };
    await expect(
      stripe.promotionCodes.retrieve('promo_missing')
    ).rejects.toMatchObject(missing);
    await expect(
      stripe.promotionCodes.update('promo_missing', { active: false })
    ).rejects.toMatchObject(missing);
  });
});

describe('A promotion code with the text of one that is active', () => {
  let stripe: Stripe;
  let coupon: string;
  let customer: string;
  const text = `WELCOME${Date.now()}`;

  const Create = (params: object = {}) =>
    stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      code: text,
      ...params,
    });

  beforeAll(async () => {
    stripe = await ConformanceClient('Promotion Code Text Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 20 })).id;
    customer = (await stripe.customers.create({ name: 'Ebba Lindqvist' })).id;
  });

  it('is refused, in any case and for one customer too, until that is turned off', async () => {
    const first = await Create();
    await expect(Create()).rejects.toMatchObject(refused);
    await expect(Create({ code: text.toLowerCase() })).rejects.toMatchObject(
      refused
    );
    await expect(Create({ customer })).rejects.toMatchObject(refused);

    await stripe.promotionCodes.update(first.id, { active: false });
    const second = await Create();
    expect(second.active).toBe(true);
    await expect(
      stripe.promotionCodes.update(first.id, { active: true })
    ).rejects.toMatchObject(refused);
  });
});
