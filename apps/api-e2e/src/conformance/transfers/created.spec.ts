import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Fund,
  Gap,
  Pay,
} from '../../support/Conformance';

const AMOUNT = 500;

describe('A transfer to a connected account', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let transfer: Stripe.Transfer;

  beforeAll(async () => {
    stripe = await ConformanceClient('Transfer Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    transfer = await stripe.transfers.create({
      amount: AMOUNT,
      currency: CURRENCY,
      destination: account.id,
    });
  });

  it('is for the amount asked, with nothing reversed', () => {
    expect(transfer).toMatchObject({
      amount: AMOUNT,
      amount_reversed: 0,
      reversed: false,
      currency: CURRENCY,
      destination: account.id,
    });
  });

  it('takes its amount from the balance of the platform', async () => {
    const transaction = await stripe.balanceTransactions.retrieve(
      transfer.balance_transaction as string
    );

    expect(transaction).toMatchObject({
      amount: -AMOUNT,
      net: -AMOUNT,
      type: 'transfer',
      source: transfer.id,
    });
  });

  it('is the only transfer to that account', async () => {
    const { data } = await stripe.transfers.list({ destination: account.id });

    expect(data.map((each) => each.id)).toEqual([transfer.id]);
  });

  Gap('names a payment that the connected account can read', async () => {
    const payment = await stripe.charges.retrieve(
      transfer.destination_payment as string,
      {},
      { stripeAccount: account.id }
    );

    expect(payment).toMatchObject({ amount: AMOUNT, paid: true });
  });

  Gap(
    'is not found by a request made as another connected account',
    async () => {
      const another = await ConnectedAccount(stripe);

      await expect(
        stripe.transfers.retrieve(
          transfer.id,
          {},
          { stripeAccount: another.id }
        )
      ).rejects.toMatchObject({ statusCode: 404 });
    }
  );

  it('adds its amount to the balance of the connected account', async () => {
    const balance = await stripe.balance.retrieve(
      {},
      { stripeAccount: account.id }
    );
    const held = [...balance.available, ...balance.pending].reduce(
      (total, each) => total + each.amount,
      0
    );

    expect(held).toBe(AMOUNT);
  });
});

describe('A transfer drawn on a charge', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let charge: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Source Transaction Conformance');
    account = await ConnectedAccount(stripe);
    await Fund(stripe, 5000);
    const paid = await Pay(stripe, { amount: 3000 });
    charge = paid.latest_charge as string;
  });

  it('is tied to the charge it is drawn on', async () => {
    const transfer = await stripe.transfers.create({
      amount: 1000,
      currency: CURRENCY,
      destination: account.id,
      source_transaction: charge,
    });

    expect(transfer.source_transaction).toBe(charge);
  });

  it('cannot be for more than is left of the charge', async () => {
    await expect(
      stripe.transfers.create({
        amount: 2500,
        currency: CURRENCY,
        destination: account.id,
        source_transaction: charge,
      })
    ).rejects.toMatchObject({ type: 'StripeInvalidRequestError' });
  });
});
