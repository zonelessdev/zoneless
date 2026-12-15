import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Fund,
} from '../../support/Conformance';

describe('A reversal whose metadata is changed', () => {
  let stripe: Stripe;
  let transfer: Stripe.Transfer;
  let reversal: Stripe.TransferReversal;
  let updated: Stripe.TransferReversal;

  beforeAll(async () => {
    stripe = await ConformanceClient('Updated Reversal Conformance');
    const account = await ConnectedAccount(stripe);
    await Fund(stripe, 1000);
    transfer = await stripe.transfers.create({
      amount: 700,
      currency: CURRENCY,
      destination: account.id,
    });
    reversal = await stripe.transfers.createReversal(transfer.id, {
      amount: 250,
      metadata: { order: '1907', agent: 'Ines Okafor' },
    });
    updated = await stripe.transfers.updateReversal(transfer.id, reversal.id, {
      metadata: { agent: '', ticket: '64' },
      expand: ['transfer'],
    });
  });

  it('keeps the keys that are not given, and loses one given an empty value', () => {
    expect(updated.metadata).toEqual({ order: '1907', ticket: '64' });
  });

  it('is otherwise as it was', () => {
    expect(updated).toMatchObject({
      id: reversal.id,
      amount: 250,
      balance_transaction: reversal.balance_transaction,
      transfer: { id: transfer.id, amount_reversed: 250 },
    });
  });

  it('has the same metadata when it is read by itself, in the list and within its transfer', async () => {
    const alone = await stripe.transfers.retrieveReversal(
      transfer.id,
      reversal.id
    );
    const { data: listed } = await stripe.transfers.listReversals(transfer.id);
    const { reversals } = await stripe.transfers.retrieve(transfer.id);

    for (const read of [alone, listed[0], reversals.data[0]]) {
      expect(read).toMatchObject({
        id: reversal.id,
        metadata: updated.metadata,
      });
    }
  });

  it('loses all of its metadata when it is given an empty value', async () => {
    const { metadata } = await stripe.transfers.updateReversal(
      transfer.id,
      reversal.id,
      { metadata: '' }
    );

    expect(metadata).toEqual({});
  });
});
