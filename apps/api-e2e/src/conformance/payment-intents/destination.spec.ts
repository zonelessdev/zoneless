import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
  Eventually,
  Gap,
  Pay,
} from '../../support/Conformance';

const AMOUNT = 3000;
const FEE = 300;

describe('A payment for a connected account, with a fee for the platform', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let paymentIntent: Stripe.PaymentIntent;

  beforeAll(async () => {
    stripe = await ConformanceClient('Destination Payment Conformance');
    account = await ConnectedAccount(stripe);
    const paid = await Pay(stripe, {
      amount: AMOUNT,
      destination: { account: account.id, fee: FEE },
    });
    paymentIntent = await stripe.paymentIntents.retrieve(paid.id);
  });

  it('keeps the fee and the account it was given', () => {
    expect(paymentIntent).toMatchObject({
      status: 'succeeded',
      application_fee_amount: FEE,
      transfer_data: { destination: account.id },
    });
  });

  Gap(
    'is followed by a transfer to the account, drawn on its charge',
    async () => {
      const { data } = await Eventually(
        () => stripe.transfers.list({ destination: account.id }),
        (read) => read.data.length > 0
      );

      expect(data).toHaveLength(1);
      expect(data[0].source_transaction).toBe(paymentIntent.latest_charge);
    }
  );

  Gap('names that transfer on its charge', async () => {
    const charge = await Eventually(
      () => stripe.charges.retrieve(paymentIntent.latest_charge as string),
      (read) => typeof read.transfer === 'string'
    );

    expect(charge.transfer).toEqual(expect.any(String));
  });

  Gap('leaves the account with the payment less the fee', async () => {
    const Held = async () => {
      const balance = await stripe.balance.retrieve(
        {},
        { stripeAccount: account.id }
      );
      return [...balance.available, ...balance.pending].reduce(
        (total, each) => total + each.amount,
        0
      );
    };
    const held = await Eventually(Held, (amount) => amount !== 0);

    expect(held).toBe(AMOUNT - FEE);
  });
});

describe('A payment intent whose fee is more than its amount', () => {
  it('is created, as its amount can change until it is paid', async () => {
    const stripe = await ConformanceClient('Destination Fee Conformance');
    const account = await ConnectedAccount(stripe);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 1000,
      currency: CURRENCY,
      application_fee_amount: 1500,
      transfer_data: { destination: account.id },
    });
    expect(paymentIntent).toMatchObject({
      amount: 1000,
      application_fee_amount: 1500,
    });
  });
});
