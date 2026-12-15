import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Fund,
  SpendFrom,
} from '../../support/Conformance';

const SENT = 1300;

const refused = { statusCode: 400, rawType: 'invalid_request_error' };
const missing = {
  statusCode: 404,
  rawType: 'invalid_request_error',
  code: 'resource_missing',
  param: 'id',
};

describe('A reversal that cannot be made', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let transfer: Stripe.Transfer;

  beforeAll(async () => {
    stripe = await ConformanceClient('Reversal Errors Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    transfer = await stripe.transfers.create({
      amount: SENT,
      currency: CURRENCY,
      destination: account.id,
    });
  });

  it.each([0, -100, 1.5])('is refused an amount of %s', async (amount) => {
    await expect(
      stripe.transfers.createReversal(transfer.id, { amount })
    ).rejects.toMatchObject(refused);
  });

  it('is refused when it is for more than was transferred', async () => {
    await expect(
      stripe.transfers.createReversal(transfer.id, { amount: SENT + 1 })
    ).rejects.toMatchObject(refused);
  });

  it('is refused a parameter that it does not have', async () => {
    await expect(
      stripe.transfers.createReversal(transfer.id, {
        nonsense: '1',
      } as Stripe.TransferCreateReversalParams)
    ).rejects.toMatchObject(refused);
  });

  it('is refused as not found for a transfer that does not exist', async () => {
    for (const request of [
      () => stripe.transfers.createReversal('tr_missing'),
      () => stripe.transfers.listReversals('tr_missing'),
    ]) {
      await expect(request()).rejects.toMatchObject(missing);
    }
  });

  it('is refused as not found to the connected account that was paid', async () => {
    await expect(
      stripe.transfers.createReversal(
        transfer.id,
        {},
        { stripeAccount: account.id }
      )
    ).rejects.toMatchObject(missing);
  });

  it('leaves the transfer as it was', async () => {
    expect(await stripe.transfers.retrieve(transfer.id)).toMatchObject({
      amount_reversed: 0,
      reversed: false,
      reversals: { data: [] },
    });
  });
});

describe('A reversal that does not exist', () => {
  let stripe: Stripe;
  let transfer: Stripe.Transfer;
  let another: Stripe.Transfer;

  beforeAll(async () => {
    stripe = await ConformanceClient('Missing Reversal Conformance');
    const account = await ConnectedAccount(stripe);
    await Fund(stripe, 500);
    const sent = {
      amount: 100,
      currency: CURRENCY,
      destination: account.id,
    };
    transfer = await stripe.transfers.create(sent);
    another = await stripe.transfers.create(sent);
  });

  it('is not found when it is read or changed', async () => {
    const answers = await Promise.allSettled([
      stripe.transfers.retrieveReversal(transfer.id, 'trr_missing'),
      stripe.transfers.updateReversal(transfer.id, 'trr_missing', {
        metadata: { order: '1' },
      }),
    ]);

    for (const answer of answers) {
      expect(answer).toMatchObject({ status: 'rejected', reason: missing });
    }
  });

  it('is refused for its transfer when that does not exist either', async () => {
    const metadata = { order: '1' };

    for (const request of [
      () => stripe.transfers.retrieveReversal('tr_missing', 'trr_missing'),
      () =>
        stripe.transfers.updateReversal('tr_missing', 'trr_missing', {
          metadata,
        }),
    ]) {
      await expect(request()).rejects.toMatchObject({
        ...missing,
        param: 'transfer',
      });
    }
  });

  it('is not found when it is a reversal of another transfer', async () => {
    const { id } = await stripe.transfers.createReversal(another.id);

    await expect(
      stripe.transfers.retrieveReversal(transfer.id, id)
    ).rejects.toMatchObject(missing);
    await expect(
      stripe.transfers.listReversals(transfer.id, { starting_after: id })
    ).rejects.toMatchObject(refused);
  });
});

describe('A reversal of more than the connected account has left', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let transfer: Stripe.Transfer;

  /** What the connected account has, which it can spend. */
  const Held = async (): Promise<number> => {
    const { available } = await stripe.balance.retrieve(
      {},
      { stripeAccount: account.id }
    );
    return available[0].amount;
  };

  beforeAll(async () => {
    stripe = await ConformanceClient('Uncovered Reversal Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    transfer = await stripe.transfers.create({
      amount: SENT,
      currency: CURRENCY,
      destination: account.id,
    });
    await SpendFrom(stripe, account.id);
  });

  it('is refused, and takes nothing from the account', async () => {
    const held = await Held();
    expect(held).toBeLessThan(SENT);

    await expect(
      stripe.transfers.createReversal(transfer.id)
    ).rejects.toMatchObject(refused);

    expect(await Held()).toBe(held);
    expect(await stripe.transfers.retrieve(transfer.id)).toMatchObject({
      amount_reversed: 0,
      reversals: { data: [] },
    });
  });

  it('can be made for what the account has', async () => {
    const amount = await Held();

    await stripe.transfers.createReversal(transfer.id, { amount });

    expect(await Held()).toBe(0);
  });
});
