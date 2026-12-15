import Stripe from 'stripe';
import {
  ConformanceClient,
  Eventually,
  Pay,
  Refund,
} from '../../support/Conformance';

describe('A refund whose metadata is changed', () => {
  let stripe: Stripe;
  let refund: Stripe.Refund;
  let updated: Stripe.Refund;

  beforeAll(async () => {
    stripe = await ConformanceClient('Updated Refund Conformance');
    const paid = await Pay(stripe, { amount: 2300 });
    refund = await Refund(stripe, {
      payment_intent: paid.id,
      reason: 'duplicate',
      metadata: { ticket: '3120', agent: 'Ines Okafor' },
    });
    updated = await stripe.refunds.update(refund.id, {
      metadata: { agent: '', order: '88-204' },
      expand: ['charge'],
    });
  });

  it('keeps the keys that are not given, and loses one given an empty value', () => {
    expect(updated.metadata).toEqual({ ticket: '3120', order: '88-204' });
  });

  it('is otherwise as it was', () => {
    expect(updated).toMatchObject({
      id: refund.id,
      amount: 2300,
      reason: 'duplicate',
      status: 'succeeded',
      charge: { id: refund.charge },
    });
  });

  it.each(['refund.updated', 'charge.refund.updated'])(
    'is announced with the event `%s`, with the metadata it had',
    async (type) => {
      const IsOfTheChange = ({ data }: Stripe.Event) =>
        (data.object as { id: string }).id === refund.id &&
        'metadata' in (data.previous_attributes ?? {});
      const events = await Eventually(
        async () => (await stripe.events.list({ type, limit: 20 })).data,
        (read) => read.some(IsOfTheChange)
      );

      expect(events.find(IsOfTheChange)?.data).toMatchObject({
        object: { metadata: { order: '88-204' } },
        previous_attributes: { metadata: { agent: 'Ines Okafor' } },
      });
    }
  );
});
