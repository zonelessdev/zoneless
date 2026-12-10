import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('A lookup key that a price has', () => {
  // Stripe keeps the key of an earlier run, so each run names a new one.
  const key = `standard_weekly_${Date.now()}`;
  let stripe: Stripe;
  let weekly: Stripe.PriceCreateParams;
  let holder: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Taken Lookup Key Conformance');
    const product = await stripe.products.create({ name: 'Almanac' });
    weekly = {
      product: product.id,
      currency: CURRENCY,
      unit_amount: 300,
      recurring: { interval: 'week' },
    };
    holder = await stripe.prices.create({ ...weekly, lookup_key: key });
  });

  it('is refused to a new price that does not ask for its transfer', async () => {
    await expect(
      stripe.prices.create({ ...weekly, lookup_key: key })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('is refused to another price updated without asking for its transfer', async () => {
    const other = await stripe.prices.create(weekly);

    await expect(
      stripe.prices.update(other.id, { lookup_key: key })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('can be given again to the price that has it', async () => {
    const same = await stripe.prices.update(holder.id, { lookup_key: key });

    expect(same.lookup_key).toBe(key);
  });
});
