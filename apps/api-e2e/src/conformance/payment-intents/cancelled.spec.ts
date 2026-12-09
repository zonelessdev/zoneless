import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('A payment intent that has been cancelled', () => {
  let stripe: Stripe;
  let paymentIntent: Stripe.PaymentIntent;

  beforeAll(async () => {
    stripe = await ConformanceClient('Cancelled Payment Intent Conformance');
    const created = await stripe.paymentIntents.create({
      amount: 2100,
      currency: CURRENCY,
    });
    paymentIntent = await stripe.paymentIntents.cancel(created.id, {
      cancellation_reason: 'abandoned',
    });
  });

  it('is cancelled, for the reason it was given', () => {
    expect(paymentIntent).toMatchObject({
      status: 'canceled',
      cancellation_reason: 'abandoned',
    });
    expect(paymentIntent.canceled_at).toEqual(expect.any(Number));
  });

  it('keeps metadata it is given afterwards', async () => {
    const updated = await stripe.paymentIntents.update(paymentIntent.id, {
      metadata: { order: '7732' },
    });

    expect(updated.metadata).toEqual({ order: '7732' });
  });

  it('keeps a description it is given afterwards', async () => {
    const updated = await stripe.paymentIntents.update(paymentIntent.id, {
      description: 'Abandoned basket',
    });

    expect(updated.description).toBe('Abandoned basket');
  });

  it('cannot have its amount changed', async () => {
    await expect(
      stripe.paymentIntents.update(paymentIntent.id, { amount: 2200 })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });

  it('cannot be cancelled a second time', async () => {
    await expect(
      stripe.paymentIntents.cancel(paymentIntent.id)
    ).rejects.toMatchObject({
      type: 'StripeInvalidRequestError',
      code: 'payment_intent_unexpected_state',
    });
  });
});
