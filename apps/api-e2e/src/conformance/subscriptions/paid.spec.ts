import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Gap,
  Subscribe,
} from '../../support/Conformance';

const AMOUNT = 1900;
const DAY = 24 * 60 * 60;

describe('A subscription whose first payment has been taken', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let subscription: Stripe.Subscription;

  beforeAll(async () => {
    stripe = await ConformanceClient('Paid Subscription Conformance');
    customer = await stripe.customers.create({
      name: 'Marisol Whitcombe',
      email: 'marisol.whitcombe@example.com',
    });
    const product = await stripe.products.create({ name: 'Lantern' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: AMOUNT,
      recurring: { interval: 'month' },
    });
    const created = await Subscribe(stripe, {
      customer: customer.id,
      price: price.id,
    });
    subscription = await stripe.subscriptions.retrieve(created.id, {
      expand: ['latest_invoice'],
    });
  });

  it('is active', () => {
    expect(subscription.status).toBe('active');
  });

  it('has a first period of a month, which began when it was created', () => {
    const [item] = subscription.items.data;
    const length = item.current_period_end - item.current_period_start;

    expect(item.current_period_start).toBe(subscription.start_date);
    expect(length).toBeGreaterThanOrEqual(28 * DAY);
    expect(length).toBeLessThanOrEqual(31 * DAY);
  });

  it('has a paid invoice for the first period', () => {
    expect(subscription.latest_invoice).toMatchObject({
      status: 'paid',
      billing_reason: 'subscription_create',
      amount_due: AMOUNT,
      amount_paid: AMOUNT,
      amount_remaining: 0,
      customer: customer.id,
    });
  });

  it('bills that invoice automatically, as one line for the period', () => {
    const invoice = subscription.latest_invoice as Stripe.Invoice;
    const [item] = subscription.items.data;

    expect(invoice.collection_method).toBe('charge_automatically');
    expect(invoice.lines.data).toHaveLength(1);
    expect(invoice.lines.data[0]).toMatchObject({
      amount: AMOUNT,
      period: {
        start: item.current_period_start,
        end: item.current_period_end,
      },
    });
  });

  Gap('carries the price of its item in full, not its ID alone', () => {
    expect(subscription.items.data[0].price).toMatchObject({
      unit_amount: AMOUNT,
      currency: CURRENCY,
    });
  });

  Gap('leaves no invoice item pending for its customer', async () => {
    const { data } = await stripe.invoiceItems.list({
      customer: customer.id,
      pending: true,
    });

    expect(data).toEqual([]);
  });

  it('is the only subscription of its customer', async () => {
    const { data } = await stripe.subscriptions.list({
      customer: customer.id,
    });

    expect(data.map((each) => each.id)).toEqual([subscription.id]);
  });
});

describe('A paid subscription set to cancel when its period ends', () => {
  let stripe: Stripe;
  let subscription: Stripe.Subscription;

  beforeAll(async () => {
    stripe = await ConformanceClient('Cancelling Subscription Conformance');
    const customer = await stripe.customers.create({ name: 'Teodor Aldana' });
    const product = await stripe.products.create({ name: 'Beacon' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: AMOUNT,
      recurring: { interval: 'month' },
    });
    const created = await Subscribe(stripe, {
      customer: customer.id,
      price: price.id,
    });
    subscription = await stripe.subscriptions.update(created.id, {
      cancel_at_period_end: true,
    });
  });

  it('stays active until then', () => {
    expect(subscription.status).toBe('active');
    expect(subscription.canceled_at).not.toBeNull();
  });

  it('is to be cancelled at the end of the period it has paid for', () => {
    expect(subscription.cancel_at).toBe(
      subscription.items.data[0].current_period_end
    );
  });

  it('goes on as before when the cancellation is taken back', async () => {
    const resumed = await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: false,
    });

    expect(resumed).toMatchObject({
      status: 'active',
      cancel_at_period_end: false,
      cancel_at: null,
      canceled_at: null,
    });
  });
});
