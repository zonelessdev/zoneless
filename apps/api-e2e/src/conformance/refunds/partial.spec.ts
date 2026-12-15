import Stripe from 'stripe';
import { ConformanceClient, Pay, Refund } from '../../support/Conformance';

const AMOUNT = 4600;
const FIRST = 1700;

describe('A payment refunded in two parts', () => {
  let stripe: Stripe;
  let paid: Stripe.PaymentIntent;
  let charge: string;
  let first: Stripe.Refund;
  let afterFirst: Stripe.Charge;
  let second: Stripe.Refund;

  beforeAll(async () => {
    stripe = await ConformanceClient('Partial Refunds Conformance');
    paid = await Pay(stripe, { amount: AMOUNT });
    charge = paid.latest_charge as string;
    first = await Refund(stripe, { charge, amount: FIRST });
    afterFirst = await stripe.charges.retrieve(charge);
    await expect(
      stripe.refunds.create({ charge, amount: AMOUNT - FIRST + 1 })
    ).rejects.toMatchObject({ rawType: 'invalid_request_error' });
    second = await Refund(stripe, { payment_intent: paid.id });
  });

  it('has a first refund of the amount that was asked for', () => {
    expect(first).toMatchObject({ amount: FIRST, status: 'succeeded' });
  });

  it('counts the first refund on its charge, which is not refunded yet', () => {
    expect(afterFirst).toMatchObject({
      amount_refunded: FIRST,
      refunded: false,
      status: 'succeeded',
    });
  });

  it('has a second refund of all that is left, when no amount is given', () => {
    expect(second).toMatchObject({
      amount: AMOUNT - FIRST,
      status: 'succeeded',
    });
  });

  it('has a refunded charge once the two make up its amount', async () => {
    expect(await stripe.charges.retrieve(charge)).toMatchObject({
      amount_refunded: AMOUNT,
      refunded: true,
      status: 'succeeded',
    });
  });

  it('still has a payment intent that succeeded, for all that was received', async () => {
    expect(await stripe.paymentIntents.retrieve(paid.id)).toMatchObject({
      status: 'succeeded',
      amount_received: AMOUNT,
    });
  });

  it('holds its refunds on its charge when they are expanded, the newest first', async () => {
    const { refunds } = await stripe.charges.retrieve(charge, {
      expand: ['refunds'],
    });

    expect(refunds?.data.map(({ id }) => id)).toEqual([second.id, first.id]);
  });

  it('is refused a third refund, with the code `charge_already_refunded`', async () => {
    await expect(
      stripe.refunds.create({ payment_intent: paid.id, amount: 1 })
    ).rejects.toMatchObject({
      statusCode: 400,
      rawType: 'invalid_request_error',
      code: 'charge_already_refunded',
    });
  });

  it('lists its refunds under its charge, the newest first', async () => {
    const { data } = await stripe.refunds.list({ charge });

    expect(data.map(({ id }) => id)).toEqual([second.id, first.id]);
  });

  it('lists its refunds under its payment intent, a page at a time', async () => {
    const payment_intent = paid.id;
    const page = await stripe.refunds.list({ payment_intent, limit: 1 });
    const next = await stripe.refunds.list({
      payment_intent,
      limit: 1,
      starting_after: second.id,
    });
    const back = await stripe.refunds.list({
      payment_intent,
      ending_before: first.id,
    });

    expect(page.data.map(({ id }) => id)).toEqual([second.id]);
    expect(page.has_more).toBe(true);
    expect(next.data.map(({ id }) => id)).toEqual([first.id]);
    expect(next.has_more).toBe(false);
    expect(back.data.map(({ id }) => id)).toEqual([second.id]);
  });

  it('lists no refund made before the first one', async () => {
    const { data } = await stripe.refunds.list({
      charge,
      created: { lt: first.created },
    });

    expect(data).toEqual([]);
  });
});
