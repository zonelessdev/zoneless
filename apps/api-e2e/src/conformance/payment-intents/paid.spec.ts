import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Pay } from '../../support/Conformance';

const AMOUNT = 3700;

describe('A payment intent that has been paid', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let paymentIntent: Stripe.PaymentIntent;

  beforeAll(async () => {
    stripe = await ConformanceClient('Paid Payment Intent Conformance');
    customer = await stripe.customers.create({
      name: 'Odalys Brennan',
      email: 'odalys.brennan@example.com',
    });
    const paid = await Pay(stripe, { amount: AMOUNT, customer: customer.id });
    paymentIntent = await stripe.paymentIntents.retrieve(paid.id);
  });

  it('has succeeded', () => {
    expect(paymentIntent.status).toBe('succeeded');
  });

  it('has received the whole of its amount', () => {
    expect(paymentIntent).toMatchObject({
      amount: AMOUNT,
      amount_received: AMOUNT,
      currency: CURRENCY,
    });
  });

  it('belongs to the customer who paid', () => {
    expect(paymentIntent.customer).toBe(customer.id);
  });

  it('names the charge that paid it', async () => {
    const charge = await stripe.charges.retrieve(
      paymentIntent.latest_charge as string
    );

    expect(charge.payment_intent).toBe(paymentIntent.id);
  });

  it('cannot have its amount changed', async () => {
    await expect(
      stripe.paymentIntents.update(paymentIntent.id, { amount: AMOUNT + 100 })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('keeps metadata it is given afterwards', async () => {
    const updated = await stripe.paymentIntents.update(paymentIntent.id, {
      metadata: { order: '7731' },
    });

    expect(updated.metadata).toEqual({ order: '7731' });
    expect(updated.status).toBe('succeeded');
  });

  it('keeps a description it is given afterwards', async () => {
    const updated = await stripe.paymentIntents.update(paymentIntent.id, {
      description: 'Order 7731',
    });

    expect(updated.description).toBe('Order 7731');
  });

  it('is the only payment intent of its customer', async () => {
    const { data } = await stripe.paymentIntents.list({
      customer: customer.id,
    });

    expect(data.map((each) => each.id)).toEqual([paymentIntent.id]);
  });

  it('can no longer be cancelled', async () => {
    await expect(
      stripe.paymentIntents.cancel(paymentIntent.id)
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('gives the code payment_intent_unexpected_state when its cancelling is refused', async () => {
    await expect(
      stripe.paymentIntents.cancel(paymentIntent.id)
    ).rejects.toMatchObject({ code: 'payment_intent_unexpected_state' });
  });
});
