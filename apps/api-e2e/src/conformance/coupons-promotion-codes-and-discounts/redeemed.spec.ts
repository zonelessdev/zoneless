import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Redeem } from '../../support/Conformance';

describe('A coupon used as often as it can be', () => {
  let stripe: Stripe;
  let coupon: string;
  let code: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Coupon Limit Conformance');
    coupon = (
      await stripe.coupons.create({ percent_off: 25, max_redemptions: 1 })
    ).id;
    const created = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
    });
    code = created.id;
    await Redeem(stripe, { promotion_code: code });
  });

  it('is no longer valid', async () => {
    expect(await stripe.coupons.retrieve(coupon)).toMatchObject({
      times_redeemed: 1,
      valid: false,
    });
  });

  it('turns its promotion code off', async () => {
    expect(await stripe.promotionCodes.retrieve(code)).toMatchObject({
      active: false,
      times_redeemed: 1,
    });
    await expect(
      stripe.promotionCodes.update(code, { active: true })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it('takes no new promotion code', async () => {
    await expect(
      stripe.promotionCodes.create({ promotion: { type: 'coupon', coupon } })
    ).rejects.toMatchObject({ statusCode: 400, param: 'promotion.coupon' });
  });

  it('is refused by a Checkout Session as `coupon_expired`', async () => {
    await expect(
      stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: CURRENCY,
              unit_amount: 1200,
              product_data: { name: 'Lantern' },
            },
            quantity: 1,
          },
        ],
        discounts: [{ coupon }],
        success_url: 'https://example.com/thanks',
      })
    ).rejects.toMatchObject({
      statusCode: 400,
      code: 'coupon_expired',
      param: 'discounts[0][coupon]',
    });
  });
});

describe('A promotion code used as often as it can be', () => {
  let stripe: Stripe;
  let coupon: string;
  let code: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Promotion Code Limit Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 20 })).id;
    const created = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      max_redemptions: 1,
    });
    code = created.id;
    await Redeem(stripe, { promotion_code: code });
  });

  it('is not active, and cannot be turned on', async () => {
    expect(await stripe.promotionCodes.retrieve(code)).toMatchObject({
      active: false,
      times_redeemed: 1,
    });
    await expect(
      stripe.promotionCodes.update(code, { active: true })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it('leaves its coupon valid, with one more redemption', async () => {
    expect(await stripe.coupons.retrieve(coupon)).toMatchObject({
      times_redeemed: 1,
      valid: true,
    });
  });
});
