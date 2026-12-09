import Stripe from 'stripe';
import { ConformanceClient, Gap, Pay } from '../../support/Conformance';

const AMOUNT = 2800;

describe('The charge of a payment refunded in full', () => {
  let stripe: Stripe;
  let paid: Stripe.PaymentIntent;
  let refunding: Promise<Stripe.Refund> | undefined;

  const Refund = () =>
    (refunding ??= stripe.refunds.create({ payment_intent: paid.id }));

  beforeAll(async () => {
    stripe = await ConformanceClient('Refunded Charge Conformance');
    paid = await Pay(stripe, { amount: AMOUNT });
  });

  Gap('has a refund of its whole amount, which succeeds', async () => {
    expect(await Refund()).toMatchObject({
      status: 'succeeded',
      amount: AMOUNT,
      charge: paid.latest_charge,
    });
  });

  Gap('is marked as refunded', async () => {
    await Refund();
    const charge = await stripe.charges.retrieve(paid.latest_charge as string);

    expect(charge).toMatchObject({ refunded: true, amount_refunded: AMOUNT });
  });

  Gap('is the charge its refund is listed under', async () => {
    const refund = await Refund();
    const { data } = await stripe.refunds.list({
      charge: paid.latest_charge as string,
    });

    expect(data.map((each) => each.id)).toEqual([refund.id]);
  });
});
