import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

describe('A product that is deleted', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Deleted Product Conformance');
  });

  it('is gone when it has no price', async () => {
    const product = await stripe.products.create({ name: 'Almanac' });

    const deleted = await stripe.products.del(product.id);

    expect(deleted).toMatchObject({ id: product.id, deleted: true });
  });

  Gap('is refused when it has a price', async () => {
    const product = await stripe.products.create({ name: 'Atlas' });
    await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 1200,
    });

    await expect(stripe.products.del(product.id)).rejects.toMatchObject({
      type: 'StripeInvalidRequestError',
    });
  });
});
