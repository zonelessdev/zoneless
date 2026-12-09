import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

const AMOUNT = 4500;
const SUCCESS_URL = 'https://example.com/thanks';

const Item = (
  extra: Partial<Stripe.Checkout.SessionCreateParams.LineItem> = {}
): Stripe.Checkout.SessionCreateParams.LineItem => ({
  price_data: {
    currency: CURRENCY,
    unit_amount: AMOUNT,
    product_data: { name: 'Ledger' },
  },
  quantity: 1,
  ...extra,
});

describe('A Checkout Session with a coupon for a fifth off', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Discount Conformance');
  });

  Gap('takes the discount off its total', async () => {
    const coupon = await stripe.coupons.create({
      percent_off: 20,
      duration: 'once',
    });
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [Item()],
      discounts: [{ coupon: coupon.id }],
      success_url: SUCCESS_URL,
    });

    expect(session).toMatchObject({
      amount_subtotal: AMOUNT,
      amount_total: AMOUNT * 0.8,
      total_details: { amount_discount: AMOUNT * 0.2 },
    });
  });
});

describe('A Checkout Session with a tax rate on its line', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Tax Conformance');
  });

  Gap('adds the tax to its total', async () => {
    const rate = await stripe.taxRates.create({
      display_name: 'Sales tax',
      percentage: 20,
      inclusive: false,
    });
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [Item({ tax_rates: [rate.id] })],
      success_url: SUCCESS_URL,
    });

    expect(session).toMatchObject({
      amount_subtotal: AMOUNT,
      amount_total: AMOUNT * 1.2,
      total_details: { amount_tax: AMOUNT * 0.2 },
    });
  });
});

describe('A Checkout Session for 25 of a price sold in tens', () => {
  let stripe: Stripe;
  let session: Stripe.Checkout.Session;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Packs Conformance');
    const product = await stripe.products.create({ name: 'Envelopes' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 900,
      transform_quantity: { divide_by: 10, round: 'up' },
    });
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: price.id, quantity: 25 }],
      success_url: SUCCESS_URL,
    });
  });

  Gap('charges for three tens', () => {
    expect(session.amount_total).toBe(3 * 900);
  });
});

describe('A Checkout Session for ten of a price that is cheaper in volume', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Tiers Conformance');
  });

  Gap('charges every one of them at the price of its tier', async () => {
    const product = await stripe.products.create({ name: 'Licence' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      recurring: { interval: 'month' },
      billing_scheme: 'tiered',
      tiers_mode: 'volume',
      tiers: [
        { up_to: 5, unit_amount: 1000 },
        { up_to: 'inf', unit_amount: 800 },
      ],
    });
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: price.id, quantity: 10 }],
      success_url: SUCCESS_URL,
    });

    expect(session.amount_total).toBe(10 * 800);
  });
});

describe('A Checkout Session to be embedded in a page', () => {
  let stripe: Stripe;
  let session: Stripe.Checkout.Session;

  beforeAll(async () => {
    stripe = await ConformanceClient('Embedded Checkout Conformance');
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      ui_mode: 'embedded_page',
      line_items: [Item()],
      return_url: 'https://example.com/return',
    });
  });

  it('has a client secret for the page, and no URL of its own', () => {
    expect(session.client_secret).toEqual(expect.any(String));
    expect(session.url).toBeNull();
  });
});
