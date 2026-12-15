import Stripe from 'stripe';
import { ConformanceClient, Pay, Refund } from '../../support/Conformance';

const AMOUNT = 2800;

describe('The charge of a payment refunded in full', () => {
  let stripe: Stripe;
  let paid: Stripe.PaymentIntent;
  let refund: Stripe.Refund;

  beforeAll(async () => {
    stripe = await ConformanceClient('Refunded Charge Conformance');
    paid = await Pay(stripe, { amount: AMOUNT });
    refund = await Refund(stripe, { payment_intent: paid.id });
  });

  it('has a refund of its whole amount, which succeeds', () => {
    expect(refund).toMatchObject({
      status: 'succeeded',
      amount: AMOUNT,
      charge: paid.latest_charge,
    });
  });

  it('is marked as refunded', async () => {
    const charge = await stripe.charges.retrieve(paid.latest_charge as string);

    expect(charge).toMatchObject({ refunded: true, amount_refunded: AMOUNT });
  });

  it('is the charge its refund is listed under', async () => {
    const { data } = await stripe.refunds.list({
      charge: paid.latest_charge as string,
    });

    expect(data.map((each) => each.id)).toEqual([refund.id]);
  });
});
