import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Fund,
  Pay,
} from '../../support/Conformance';

const SENT = 1800;

describe('A transfer that is reversed until nothing is left', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let charge: string;
  let transfer: Stripe.Transfer;
  let reversals: Stripe.TransferReversal[];

  beforeAll(async () => {
    stripe = await ConformanceClient('Full Reversal Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    const paid = await Pay(stripe, { amount: SENT });
    charge = paid.latest_charge as string;
    transfer = await stripe.transfers.create({
      amount: SENT,
      currency: CURRENCY,
      destination: account.id,
      source_transaction: charge,
    });
    reversals = [];
    for (const amount of [500, 300, undefined]) {
      reversals.push(
        await stripe.transfers.createReversal(transfer.id, { amount })
      );
    }
  });

  it('gives back all that is left when no amount is given', () => {
    expect(reversals.map(({ amount }) => amount)).toEqual([500, 300, 1000]);
  });

  it('is reversed, and holds its reversals with the newest first', async () => {
    const read = await stripe.transfers.retrieve(transfer.id);

    expect(read).toMatchObject({ amount_reversed: SENT, reversed: true });
    expect(read.reversals.data.map(({ id }) => id)).toEqual(
      reversals.map(({ id }) => id).reverse()
    );
  });

  it('leaves the connected account with nothing of it', async () => {
    const { available, pending } = await stripe.balance.retrieve(
      {},
      { stripeAccount: account.id }
    );

    expect([...available, ...pending].map(({ amount }) => amount)).toEqual([
      0, 0,
    ]);
  });

  it('lists its reversals a page at a time', async () => {
    const [first, second, third] = reversals;
    const newest = await stripe.transfers.listReversals(transfer.id, {
      limit: 2,
    });
    const oldest = await stripe.transfers.listReversals(transfer.id, {
      starting_after: second.id,
    });
    const before = await stripe.transfers.listReversals(transfer.id, {
      ending_before: second.id,
    });

    expect(newest).toMatchObject({
      object: 'list',
      data: [{ id: third.id }, { id: second.id }],
      has_more: true,
      url: `/v1/transfers/${transfer.id}/reversals`,
    });
    expect(oldest).toMatchObject({ data: [{ id: first.id }], has_more: false });
    expect(before).toMatchObject({ data: [{ id: third.id }], has_more: false });
  });

  it.each([undefined, 1])(
    'cannot be reversed again, with the amount %s',
    async (amount) => {
      await expect(
        stripe.transfers.createReversal(transfer.id, { amount })
      ).rejects.toMatchObject({
        statusCode: 400,
        rawType: 'invalid_request_error',
      });
    }
  );

  it('leaves the charge it was drawn on for another transfer', async () => {
    const another = await stripe.transfers.create({
      amount: SENT,
      currency: CURRENCY,
      destination: account.id,
      source_transaction: charge,
    });

    expect(another).toMatchObject({ amount: SENT, reversed: false });
  });
});

describe('A transfer with more than ten reversals', () => {
  it('holds the ten newest, and says that there are more', async () => {
    const stripe = await ConformanceClient('Many Reversals Conformance');
    const account = await ConnectedAccount(stripe);
    await Fund(stripe, 500);
    const { id } = await stripe.transfers.create({
      amount: 200,
      currency: CURRENCY,
      destination: account.id,
    });
    for (let amount = 1; amount <= 11; amount++) {
      await stripe.transfers.createReversal(id, { amount });
    }

    const { amount_reversed, reversals } = await stripe.transfers.retrieve(id);

    expect(amount_reversed).toBe(66);
    expect(reversals.has_more).toBe(true);
    expect(reversals.data.map(({ amount }) => amount)).toEqual([
      11, 10, 9, 8, 7, 6, 5, 4, 3, 2,
    ]);
  });
});
