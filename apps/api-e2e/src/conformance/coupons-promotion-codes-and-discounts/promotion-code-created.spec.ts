import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

const DAY = 24 * 60 * 60;
const Now = () => Math.floor(Date.now() / 1000);

describe('A promotion code for a coupon', () => {
  let stripe: Stripe;
  let coupon: Stripe.Coupon;
  let code: Stripe.PromotionCode;

  beforeAll(async () => {
    stripe = await ConformanceClient('Promotion Code Conformance');
    coupon = await stripe.coupons.create({
      percent_off: 20,
      max_redemptions: 9,
      redeem_by: Now() + 10 * DAY,
    });
    code = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon: coupon.id },
    });
  });

  it('has a code made for it, and is active', () => {
    expect(code.code).toMatch(/^[A-Z0-9]{8}$/);
    expect(code).toMatchObject({
      object: 'promotion_code',
      active: true,
      customer: null,
      livemode: false,
      max_redemptions: null,
      metadata: {},
      promotion: { type: 'coupon', coupon: coupon.id },
      times_redeemed: 0,
    });
  });

  it('has no restrictions', () => {
    expect(code.restrictions).toMatchObject({
      first_time_transaction: false,
      minimum_amount: null,
      minimum_amount_currency: null,
    });
  });

  it('expires when its coupon does', () => {
    expect(code.expires_at).toBe(coupon.redeem_by);
  });

  it('gives its coupon in full when that is expanded', async () => {
    const { promotion } = await stripe.promotionCodes.retrieve(code.id, {
      expand: ['promotion.coupon'],
    });
    expect(promotion.coupon).toMatchObject({
      id: coupon.id,
      object: 'coupon',
      percent_off: 20,
    });
  });
});

describe('A promotion code created with a code and restrictions of its own', () => {
  let stripe: Stripe;
  let coupon: string;
  let customer: string;
  let code: Stripe.PromotionCode;
  const text = `Friend-${Date.now()}`;
  const expiresAt = Now() + 5 * DAY;

  beforeAll(async () => {
    stripe = await ConformanceClient('Restricted Promotion Code Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 20 })).id;
    customer = (await stripe.customers.create({ name: 'Priya Raman' })).id;
    code = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      code: text,
      customer,
      expires_at: expiresAt,
      max_redemptions: 4,
      metadata: { sent_by: 'support' },
      restrictions: {
        first_time_transaction: true,
        minimum_amount: 2500,
        minimum_amount_currency: CURRENCY,
      },
    });
  });

  it('has them, with the code in the case it was given', () => {
    expect(code).toMatchObject({
      code: text,
      customer,
      expires_at: expiresAt,
      max_redemptions: 4,
      metadata: { sent_by: 'support' },
      restrictions: {
        first_time_transaction: true,
        minimum_amount: 2500,
        minimum_amount_currency: CURRENCY,
      },
    });
  });

  it('can be turned off and on again', async () => {
    const off = await stripe.promotionCodes.update(code.id, { active: false });
    expect(off.active).toBe(false);
    const on = await stripe.promotionCodes.update(code.id, {
      active: true,
      metadata: { sent_by: 'sales' },
    });
    expect(on).toMatchObject({ active: true, metadata: { sent_by: 'sales' } });
  });

  it('is found by its code in any case, its coupon, or its customer', async () => {
    for (const filter of [
      { code: text.toUpperCase() },
      { coupon },
      { customer },
      { coupon, active: true, created: { gte: code.created } },
    ]) {
      const { data } = await stripe.promotionCodes.list(filter);
      expect(data.map(({ id }) => id)).toEqual([code.id]);
    }
    const { data } = await stripe.promotionCodes.list({
      coupon,
      active: false,
    });
    expect(data).toEqual([]);
  });

  it('can have the same text as a code of another customer', async () => {
    const other = await stripe.customers.create({ name: 'Ola Nygaard' });
    const theirs = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
      code: text,
      customer: other.id,
    });
    expect(theirs).toMatchObject({ code: text, customer: other.id });
  });
});
