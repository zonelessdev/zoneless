import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

const AMOUNT = 1200;
const SHIPPING = 500;
const SUCCESS_URL = 'https://example.com/thanks';

describe('A Checkout Session for three of a recurring price', () => {
  let stripe: Stripe;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Quantity Conformance');
    const product = await stripe.products.create({ name: 'Seat' });
    price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: AMOUNT,
      recurring: { interval: 'month' },
    });
  });

  Gap('is opened, for three times the price', async () => {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: price.id, quantity: 3 }],
      success_url: SUCCESS_URL,
    });

    expect(session).toMatchObject({ status: 'open', amount_total: 3 * AMOUNT });
  });
});

describe('A Checkout Session with one way to ship', () => {
  let stripe: Stripe;
  let session: Stripe.Checkout.Session;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Shipping Conformance');
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: CURRENCY,
            unit_amount: AMOUNT,
            product_data: { name: 'Field Atlas' },
          },
          quantity: 1,
        },
      ],
      shipping_options: [
        {
          shipping_rate_data: {
            display_name: 'Standard',
            type: 'fixed_amount',
            fixed_amount: { amount: SHIPPING, currency: CURRENCY },
          },
        },
      ],
      success_url: SUCCESS_URL,
    });
  });

  it('counts the goods as its subtotal', () => {
    expect(session.amount_subtotal).toBe(AMOUNT);
  });

  Gap('adds the cost of shipping to its total', () => {
    expect(session.amount_total).toBe(AMOUNT + SHIPPING);
    expect(session.total_details?.amount_shipping).toBe(SHIPPING);
  });

  it('names the way to ship among its options', () => {
    expect(session.shipping_options).toHaveLength(1);
    expect(session.shipping_options[0].shipping_amount).toBe(SHIPPING);
  });
});
