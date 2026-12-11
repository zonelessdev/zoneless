import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

describe('A price created with active set to false', () => {
  let stripe: Stripe;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Price Created Archived Conformance');
    const product = await stripe.products.create({ name: 'Concordance' });
    price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 600,
      active: false,
    });
  });

  Gap('is archived', () => {
    expect(price.active).toBe(false);
  });
});
