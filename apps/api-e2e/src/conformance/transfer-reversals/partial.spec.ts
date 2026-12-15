import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Eventually,
  Fund,
  Gap,
} from '../../support/Conformance';

const SENT = 2400;
const REVERSED = 900;

describe('A reversal of part of a transfer', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let transfer: Stripe.Transfer;
  let reversal: Stripe.TransferReversal;

  beforeAll(async () => {
    stripe = await ConformanceClient('Partial Reversal Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    transfer = await stripe.transfers.create({
      amount: SENT,
      currency: CURRENCY,
      destination: account.id,
    });
    reversal = await stripe.transfers.createReversal(transfer.id, {
      amount: REVERSED,
      metadata: { order: '5512' },
    });
  });

  it('names the transfer it is of, and how much of it goes back', () => {
    expect(reversal).toMatchObject({
      object: 'transfer_reversal',
      amount: REVERSED,
      currency: CURRENCY,
      metadata: { order: '5512' },
      source_refund: null,
      transfer: transfer.id,
    });
  });

  it('adds its amount to the balance of the platform, as a transaction of the transfer', async () => {
    const { balance_transaction } = await stripe.transfers.retrieveReversal(
      transfer.id,
      reversal.id,
      { expand: ['balance_transaction'] }
    );

    expect(balance_transaction).toMatchObject({
      amount: REVERSED,
      net: REVERSED,
      fee: 0,
      currency: CURRENCY,
      type: 'transfer_refund',
      reporting_category: 'transfer_reversal',
      source: transfer.id,
      status: 'available',
    });
  });

  it('takes its amount off the balance of the connected account', async () => {
    const { available } = await stripe.balance.retrieve(
      {},
      { stripeAccount: account.id }
    );

    expect(available).toMatchObject([{ amount: SENT - REVERSED }]);
  });

  it('is held by the transfer, which is not reversed yet', async () => {
    expect(await stripe.transfers.retrieve(transfer.id)).toMatchObject({
      amount: SENT,
      amount_reversed: REVERSED,
      reversed: false,
      reversals: {
        object: 'list',
        data: [{ id: reversal.id, amount: REVERSED }],
        has_more: false,
        url: `/v1/transfers/${transfer.id}/reversals`,
      },
    });
  });

  it('expands into its transfer, and is expanded within it', async () => {
    const { data } = await stripe.transfers.listReversals(transfer.id, {
      expand: ['data.transfer'],
    });
    const { reversals } = await stripe.transfers.retrieve(transfer.id, {
      expand: ['reversals.data.balance_transaction'],
    });

    expect(data).toMatchObject([
      { transfer: { id: transfer.id, amount_reversed: REVERSED } },
    ]);
    expect(reversals.data).toMatchObject([
      { balance_transaction: { amount: REVERSED } },
    ]);
  });

  it('is announced for its transfer with the event `transfer.reversed`', async () => {
    const IsOfTheTransfer = ({ data }: Stripe.Event) =>
      (data.object as { id: string }).id === transfer.id;
    const events = await Eventually(
      async () =>
        (
          await stripe.events.list({ type: 'transfer.reversed', limit: 20 })
        ).data,
      (read) => read.some(IsOfTheTransfer)
    );

    expect(events.find(IsOfTheTransfer)?.data).toMatchObject({
      object: {
        object: 'transfer',
        amount_reversed: REVERSED,
        reversed: false,
        reversals: { data: [{ id: reversal.id }] },
      },
      previous_attributes: { amount_reversed: 0, reversals: { data: [] } },
    });
  });

  Gap(
    'is left out of the balance transactions that are listed for its transfer',
    async () => {
      // Both are on the balance by now, so neither is missing for being late.
      const { data } = await stripe.balanceTransactions.list({ limit: 20 });
      const ofTransfer = data.filter(({ source }) => source === transfer.id);
      expect(ofTransfer.map(({ type }) => type).sort()).toEqual([
        'transfer',
        'transfer_refund',
      ]);

      const listed = await stripe.balanceTransactions.list({
        source: transfer.id,
      });
      expect(listed.data.map(({ type }) => type)).toEqual(['transfer']);
    }
  );

  Gap('names a refund that the connected account can read', async () => {
    const refund = await stripe.refunds.retrieve(
      reversal.destination_payment_refund as string,
      {},
      { stripeAccount: account.id }
    );

    expect(refund).toMatchObject({ object: 'refund', amount: REVERSED });
  });

  Gap('can be given a description', async () => {
    const described = await stripe.transfers.createReversal(transfer.id, {
      amount: 1,
      description: 'Sent twice',
    });

    expect(described.amount).toBe(1);
  });
});
