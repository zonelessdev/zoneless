import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Gap,
  Subscribe,
} from '../../support/Conformance';

describe('A customer deleted while it has a subscription', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let subscription: Stripe.Subscription;
  let deleted: Stripe.DeletedCustomer;

  beforeAll(async () => {
    stripe = await ConformanceClient('Deleted Customer Conformance');
    customer = await stripe.customers.create({
      name: 'Henrike Solberg',
      email: 'henrike.solberg@example.com',
    });
    const product = await stripe.products.create({ name: 'Almanac' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 2300,
      recurring: { interval: 'month' },
    });
    subscription = await Subscribe(stripe, {
      customer: customer.id,
      price: price.id,
    });
    deleted = await stripe.customers.del(customer.id);
  });

  it('is reported as deleted', () => {
    expect(deleted).toMatchObject({ id: customer.id, deleted: true });
  });

  Gap('is still found by its ID, marked as deleted', async () => {
    const found = await stripe.customers.retrieve(customer.id);

    expect(found.deleted).toBe(true);
  });

  it('is no longer listed', async () => {
    const { data } = await stripe.customers.list({
      email: 'henrike.solberg@example.com',
    });

    expect(data.map((each) => each.id)).not.toContain(customer.id);
  });

  Gap('has its subscription cancelled', async () => {
    const left = await stripe.subscriptions.retrieve(subscription.id);

    expect(left.status).toBe('canceled');
  });
});
