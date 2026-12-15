import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

const DAY = 24 * 60 * 60;
const Now = () => Math.floor(Date.now() / 1000);

describe('A coupon that takes a percentage off', () => {
  let stripe: Stripe;
  let coupon: Stripe.Coupon;

  beforeAll(async () => {
    stripe = await ConformanceClient('Percentage Coupon Conformance');
    coupon = await stripe.coupons.create({ percent_off: 12.5 });
  });

  it('has an ID made for it, and applies once', () => {
    expect(coupon.id).toMatch(/^[a-zA-Z0-9]{8}$/);
    expect(coupon).toMatchObject({
      object: 'coupon',
      percent_off: 12.5,
      amount_off: null,
      currency: null,
      duration: 'once',
      duration_in_months: null,
      livemode: false,
    });
  });

  it('is valid, has not been redeemed and has no limits', () => {
    expect(coupon).toMatchObject({
      max_redemptions: null,
      metadata: {},
      name: null,
      redeem_by: null,
      times_redeemed: 0,
      valid: true,
    });
  });

  it('can be retrieved by its ID', async () => {
    expect(await stripe.coupons.retrieve(coupon.id)).toMatchObject({
      id: coupon.id,
      percent_off: 12.5,
    });
  });
});

describe('A coupon created with an ID, a name and limits of its own', () => {
  let stripe: Stripe;
  let coupon: Stripe.Coupon;
  const id = `SPRING-${Date.now()}`;
  const redeemBy = Now() + 30 * DAY;

  beforeAll(async () => {
    stripe = await ConformanceClient('Named Coupon Conformance');
    coupon = await stripe.coupons.create({
      id,
      amount_off: 750,
      currency: CURRENCY,
      duration: 'repeating',
      duration_in_months: 3,
      max_redemptions: 20,
      metadata: { campaign: 'spring' },
      name: 'Spring offer',
      redeem_by: redeemBy,
    });
  });

  it('has them', () => {
    expect(coupon).toMatchObject({
      id,
      amount_off: 750,
      percent_off: null,
      currency: CURRENCY,
      duration: 'repeating',
      duration_in_months: 3,
      max_redemptions: 20,
      metadata: { campaign: 'spring' },
      name: 'Spring offer',
      redeem_by: redeemBy,
    });
  });
});

describe('A coupon for some of the products', () => {
  let stripe: Stripe;
  let coupon: Stripe.Coupon;
  let product: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Product Coupon Conformance');
    product = (await stripe.products.create({ name: 'Tea towel' })).id;
    coupon = await stripe.coupons.create({
      percent_off: 10,
      applies_to: { products: [product] },
    });
  });

  it('names them only when `applies_to` is expanded', async () => {
    expect(coupon).not.toHaveProperty('applies_to');
    const expanded = await stripe.coupons.retrieve(coupon.id, {
      expand: ['applies_to'],
    });
    expect(expanded.applies_to).toEqual({ products: [product] });
  });

  it('names them in a list that expands them', async () => {
    const { data } = await stripe.coupons.list({
      limit: 10,
      expand: ['data.applies_to'],
    });
    const listed = data.find(({ id }) => id === coupon.id);
    expect(listed?.applies_to).toEqual({ products: [product] });
  });
});

describe('A list of coupons', () => {
  let stripe: Stripe;
  let older: Stripe.Coupon;
  let newer: Stripe.Coupon;

  beforeAll(async () => {
    stripe = await ConformanceClient('Coupon List Conformance');
    older = await stripe.coupons.create({ percent_off: 5 });
    await new Promise((resolve) => setTimeout(resolve, 1100));
    newer = await stripe.coupons.create({ percent_off: 6 });
  });

  it('has the newest first', async () => {
    const { data } = await stripe.coupons.list({
      limit: 100,
      created: { gte: older.created },
    });
    const ids = data.map(({ id }) => id);
    expect(ids).toContain(newer.id);
    expect(ids.indexOf(newer.id)).toBeLessThan(ids.indexOf(older.id));
  });

  it('goes on from the coupon that `starting_after` names', async () => {
    const { data, url } = await stripe.coupons.list({
      starting_after: newer.id,
      limit: 20,
    });
    const ids = data.map(({ id }) => id);
    expect(url).toBe('/v1/coupons');
    expect(ids).toContain(older.id);
    expect(ids).not.toContain(newer.id);
  });

  it('has the coupons just before the one that `ending_before` names', async () => {
    const { data } = await stripe.coupons.list({
      ending_before: older.id,
      limit: 20,
    });
    const ids = data.map(({ id }) => id);
    expect(ids).toContain(newer.id);
    expect(ids).not.toContain(older.id);
  });
});
