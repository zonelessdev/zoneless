import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Eventually,
  Gap,
  Pay,
} from '../../support/Conformance';

const AMOUNT = 5900;

describe('The charge of a payment that succeeded', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let charge: Stripe.Charge;

  beforeAll(async () => {
    stripe = await ConformanceClient('Paid Charge Conformance');
    customer = await stripe.customers.create({ name: 'Ruairi Castellanos' });
    const paid = await Pay(stripe, { amount: AMOUNT, customer: customer.id });
    charge = await stripe.charges.retrieve(paid.latest_charge as string);
  });

  it('is paid, captured and succeeded', () => {
    expect(charge).toMatchObject({
      paid: true,
      captured: true,
      status: 'succeeded',
    });
  });

  it('is for the whole amount, with nothing refunded', () => {
    expect(charge).toMatchObject({
      amount: AMOUNT,
      amount_captured: AMOUNT,
      amount_refunded: 0,
      refunded: false,
      currency: CURRENCY,
    });
  });

  it('belongs to the customer who paid', () => {
    expect(charge.customer).toBe(customer.id);
  });

  it('is listed among the charges of its customer', async () => {
    const { data } = await stripe.charges.list({ customer: customer.id });

    expect(data.map((each) => each.id)).toEqual([charge.id]);
  });

  it('is listed among the charges of its payment intent', async () => {
    const { data } = await stripe.charges.list({
      payment_intent: charge.payment_intent as string,
    });

    expect(data.map((each) => each.id)).toEqual([charge.id]);
  });

  it('has a balance transaction for its amount, less the fee', async () => {
    const settled = await Eventually(
      () => stripe.charges.retrieve(charge.id),
      (read) => read.balance_transaction !== null
    );
    const transaction = await stripe.balanceTransactions.retrieve(
      settled.balance_transaction as string
    );

    expect(transaction).toMatchObject({
      amount: AMOUNT,
      currency: CURRENCY,
      source: charge.id,
    });
    expect(transaction.net).toBe(AMOUNT - transaction.fee);
  });

  Gap(
    'has a balance transaction in the reporting category of charges',
    async () => {
      const settled = await Eventually(
        () =>
          stripe.charges.retrieve(charge.id, {
            expand: ['balance_transaction'],
          }),
        (read) => read.balance_transaction !== null
      );

      expect(settled.balance_transaction).toMatchObject({
        reporting_category: 'charge',
      });
    }
  );

  it('cannot be captured a second time', async () => {
    await expect(stripe.charges.capture(charge.id)).rejects.toMatchObject({
      type: 'StripeInvalidRequestError',
    });
  });

  Gap(
    'gives the code charge_already_captured when a second capture is refused',
    async () => {
      await expect(stripe.charges.capture(charge.id)).rejects.toMatchObject({
        code: 'charge_already_captured',
      });
    }
  );
});
