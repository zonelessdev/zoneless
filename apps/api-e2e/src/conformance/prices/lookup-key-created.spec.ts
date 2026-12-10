import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('A price created with transfer_lookup_key and the lookup key of another price', () => {
  // Stripe keeps the key of an earlier run, so each run names a new one.
  const key = `standard_monthly_${Date.now()}`;
  let stripe: Stripe;
  let former: Stripe.Price;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Created Lookup Key Conformance');
    const product = await stripe.products.create({ name: 'Almanac' });
    const monthly = {
      product: product.id,
      currency: CURRENCY,
      recurring: { interval: 'month' as const },
      lookup_key: key,
    };
    former = await stripe.prices.create({ ...monthly, unit_amount: 1000 });
    price = await stripe.prices.create({
      ...monthly,
      unit_amount: 2000,
      transfer_lookup_key: true,
    });
  });

  it('has the lookup key', () => {
    expect(price.lookup_key).toBe(key);
  });

  it('leaves the other price without a lookup key', async () => {
    const left = await stripe.prices.retrieve(former.id);

    expect(left.lookup_key).toBeNull();
  });

  it('is the only price listed for the key', async () => {
    const { data } = await stripe.prices.list({ lookup_keys: [key] });

    expect(data.map((each) => each.id)).toEqual([price.id]);
  });
});
