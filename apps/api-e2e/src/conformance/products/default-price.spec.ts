import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('A product given a default price', () => {
  let stripe: Stripe;
  let product: Stripe.Product;
  let price: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Default Price Conformance');
    product = await stripe.products.create({ name: 'Ledger' });
    price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 900,
    });
  });

  it('has the price as its default', async () => {
    const updated = await stripe.products.update(product.id, {
      default_price: price.id,
    });

    expect(updated.default_price).toBe(price.id);
  });

  it('is refused a price that is archived', async () => {
    const archived = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 700,
    });
    await stripe.prices.update(archived.id, { active: false });

    await expect(
      stripe.products.update(product.id, { default_price: archived.id })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('is refused the price of another product', async () => {
    const other = await stripe.products.create({ name: 'Folio' });
    const foreign = await stripe.prices.create({
      product: other.id,
      currency: CURRENCY,
      unit_amount: 500,
    });

    await expect(
      stripe.products.update(product.id, { default_price: foreign.id })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });
});
