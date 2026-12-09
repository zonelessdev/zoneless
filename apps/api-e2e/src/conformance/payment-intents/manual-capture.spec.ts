import Stripe from 'stripe';
import { ConformanceClient, Gap, Pay } from '../../support/Conformance';

const AMOUNT = 6400;

describe('A payment intent paid with its capture left for later', () => {
  let stripe: Stripe;
  let paymentIntent: Stripe.PaymentIntent;

  beforeAll(async () => {
    stripe = await ConformanceClient('Manual Capture Conformance');
    const paid = await Pay(stripe, { amount: AMOUNT, capture: 'manual' });
    paymentIntent = await stripe.paymentIntents.retrieve(paid.id);
  });

  Gap('waits to be captured, with nothing received yet', () => {
    expect(paymentIntent).toMatchObject({
      status: 'requires_capture',
      amount_capturable: AMOUNT,
      amount_received: 0,
    });
  });

  Gap('succeeds for its whole amount once it is captured', async () => {
    const captured = await stripe.paymentIntents.capture(paymentIntent.id);

    expect(captured).toMatchObject({
      status: 'succeeded',
      amount_received: AMOUNT,
    });
  });
});
