import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('A price updated with transfer_lookup_key and the lookup key of another price', () => {
  // Stripe keeps the key of an earlier run, so each run names a new one.
  const key = `standard_yearly_${Date.now()}`;
  let stripe: Stripe;
  let former: Stripe.Price;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Updated Lookup Key Conformance');
    const product = await stripe.products.create({ name: 'Almanac' });
    const yearly = {
      product: product.id,
      currency: CURRENCY,
      recurring: { interval: 'year' as const },
    };
    former = await stripe.prices.create({
      ...yearly,
      unit_amount: 10000,
      lookup_key: key,
    });
    const created = await stripe.prices.create({
      ...yearly,
      unit_amount: 12000,
    });
    price = await stripe.prices.update(created.id, {
      lookup_key: key,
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
