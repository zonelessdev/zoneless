import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('An archived price that is given a nickname', () => {
  let stripe: Stripe;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Archived Price Conformance');
    const product = await stripe.products.create({ name: 'Gazetteer' });
    const created = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 800,
    });
    await stripe.prices.update(created.id, { active: false });
    price = await stripe.prices.update(created.id, { nickname: 'Retired' });
  });

  it('takes the nickname', () => {
    expect(price.nickname).toBe('Retired');
  });

  it('stays archived', () => {
    expect(price.active).toBe(false);
  });

  it('is active again once it is told to be', async () => {
    const restored = await stripe.prices.update(price.id, { active: true });

    expect(restored.active).toBe(true);
  });
});
