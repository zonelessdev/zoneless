import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

const DAY = 24 * 60 * 60;

describe('A subscription that starts with a trial', () => {
  let stripe: Stripe;
  let subscription: Stripe.Subscription;

  beforeAll(async () => {
    stripe = await ConformanceClient('Trial Conformance');
    const customer = await stripe.customers.create({
      name: 'Imogen Achterberg',
    });
    const product = await stripe.products.create({ name: 'Atlas' });
    const price = await stripe.prices.create({
      currency: CURRENCY,
      unit_amount: 1500,
      product: product.id,
      recurring: { interval: 'month' },
    });
    subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: price.id }],
      trial_period_days: 7,
    });
  });

  afterAll(async () => {
    if (subscription) {
      await stripe.subscriptions.cancel(subscription.id);
    }
  });

  it('is trialing for the days it was given', () => {
    expect(subscription.status).toBe('trialing');
    expect(subscription.trial_end! - subscription.trial_start!).toBe(7 * DAY);
  });

  it('ends its first period when the trial ends', () => {
    const [item] = subscription.items.data;

    expect(item.current_period_start).toBe(subscription.trial_start);
    expect(item.current_period_end).toBe(subscription.trial_end);
  });

  it('takes no payment while the trial lasts', async () => {
    const invoices = await stripe.invoices.list({
      subscription: subscription.id,
    });

    expect(invoices.data.map((invoice) => invoice.amount_paid)).not.toContain(
      1500
    );
  });
});
