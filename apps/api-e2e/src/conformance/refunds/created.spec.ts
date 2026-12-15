import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Eventually,
  Pay,
  Refund,
} from '../../support/Conformance';

const AMOUNT = 3900;
const REFUNDED = 1400;

describe('A refund of part of a payment', () => {
  let stripe: Stripe;
  let paid: Stripe.PaymentIntent;
  let refund: Stripe.Refund;

  /** The event of a type that is about an object, once it is there to read. */
  async function EventOf(type: string, id: string) {
    const About = ({ data }: Stripe.Event) =>
      (data.object as { id: string }).id === id;
    const events = await Eventually(
      async () => (await stripe.events.list({ type, limit: 20 })).data,
      (read) => read.some(About)
    );
    return events.find(About);
  }

  beforeAll(async () => {
    stripe = await ConformanceClient('Refund Conformance');
    paid = await Pay(stripe, { amount: AMOUNT });
    refund = await Refund(stripe, {
      payment_intent: paid.id,
      amount: REFUNDED,
      reason: 'requested_by_customer',
      metadata: { ticket: '7714', agent: 'Ines Okafor' },
    });
  });

  it('names the payment it is of, and why it was made', () => {
    expect(refund).toMatchObject({
      object: 'refund',
      amount: REFUNDED,
      currency: CURRENCY,
      charge: paid.latest_charge,
      payment_intent: paid.id,
      reason: 'requested_by_customer',
      metadata: { ticket: '7714', agent: 'Ines Okafor' },
      status: 'succeeded',
    });
  });

  it('takes its amount off the balance, in the reporting category of refunds', async () => {
    const { balance_transaction } = await stripe.refunds.retrieve(refund.id, {
      expand: ['balance_transaction'],
    });

    expect(balance_transaction).toMatchObject({
      amount: -REFUNDED,
      net: -REFUNDED,
      currency: CURRENCY,
      reporting_category: 'refund',
      source: refund.id,
    });
  });

  it('expands into its charge and its payment intent', async () => {
    const { data } = await stripe.refunds.list({
      payment_intent: paid.id,
      expand: ['data.charge', 'data.payment_intent'],
    });

    expect(data[0]).toMatchObject({
      charge: { id: paid.latest_charge, amount_refunded: REFUNDED },
      payment_intent: { id: paid.id, object: 'payment_intent' },
    });
  });

  it('is announced with the event `refund.created`', async () => {
    const event = await EventOf('refund.created', refund.id);

    expect(event?.data.object).toMatchObject({ amount: REFUNDED });
  });

  it('is announced for its charge with the event `charge.refunded`', async () => {
    const event = await EventOf(
      'charge.refunded',
      paid.latest_charge as string
    );

    expect(event?.data).toMatchObject({
      object: { amount_refunded: REFUNDED, refunded: false },
      previous_attributes: { amount_refunded: 0 },
    });
  });

  it('cannot be cancelled once it has succeeded', async () => {
    await expect(stripe.refunds.cancel(refund.id)).rejects.toMatchObject({
      statusCode: 400,
      rawType: 'invalid_request_error',
    });
  });
});
