import Stripe from 'stripe';
import { ConformanceClient } from '../../support/Conformance';

describe('A subscription to a price that does not exist', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Subscription Errors Conformance');
  });

  it('is refused with the code `resource_missing`, which names the price by its place in the items', async () => {
    const customer = await stripe.customers.create({ name: 'Ines Okafor' });

    await expect(
      stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: 'price_NoSuchPrice' }],
      })
    ).rejects.toMatchObject({
      rawType: 'invalid_request_error',
      code: 'resource_missing',
      param: 'items[0][price]',
    });
  });
});
