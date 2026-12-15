import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Pay } from '../../support/Conformance';

const AMOUNT = 2100;

describe('A refund that cannot be made', () => {
  let stripe: Stripe;
  let paid: Stripe.PaymentIntent;
  let charge: string;

  const refused = { statusCode: 400, rawType: 'invalid_request_error' };
  const missing = { ...refused, statusCode: 404, code: 'resource_missing' };

  beforeAll(async () => {
    stripe = await ConformanceClient('Refund Errors Conformance');
    paid = await Pay(stripe, { amount: AMOUNT });
    charge = paid.latest_charge as string;
  });

  it('is refused when it is for more than was paid', async () => {
    await expect(
      stripe.refunds.create({ charge, amount: AMOUNT + 1 })
    ).rejects.toMatchObject(refused);
  });

  it.each([0, -100])('is refused an amount of %i', async (amount) => {
    await expect(
      stripe.refunds.create({ charge, amount })
    ).rejects.toMatchObject(refused);
  });

  it('is refused when it names no payment', async () => {
    await expect(stripe.refunds.create({})).rejects.toMatchObject(refused);
  });

  it('is refused when it names both a charge and a payment intent', async () => {
    await expect(
      stripe.refunds.create({ charge, payment_intent: paid.id })
    ).rejects.toMatchObject(refused);
  });

  it('is refused a reason that there is not', async () => {
    await expect(
      stripe.refunds.create({
        charge,
        reason: 'regret' as Stripe.RefundCreateParams.Reason,
      })
    ).rejects.toMatchObject(refused);
  });

  it('is refused a parameter that it does not have', async () => {
    await expect(
      stripe.refunds.create({
        charge,
        nonsense: '1',
      } as Stripe.RefundCreateParams)
    ).rejects.toMatchObject(refused);
  });

  it('is refused for a payment intent that has not been paid', async () => {
    const unpaid = await stripe.paymentIntents.create({
      amount: AMOUNT,
      currency: CURRENCY,
    });

    await expect(
      stripe.refunds.create({ payment_intent: unpaid.id })
    ).rejects.toMatchObject(refused);
  });

  it('is refused as not found for a charge that does not exist', async () => {
    await expect(
      stripe.refunds.create({ charge: 'ch_missing' })
    ).rejects.toMatchObject(missing);
  });

  it('is refused as not found for a payment intent that does not exist', async () => {
    await expect(
      stripe.refunds.create({ payment_intent: 'pi_missing' })
    ).rejects.toMatchObject(missing);
  });

  it('is not found when it is read, changed or cancelled', async () => {
    const refund = 're_missing';
    const answers = await Promise.allSettled([
      stripe.refunds.retrieve(refund),
      stripe.refunds.update(refund, { metadata: { ticket: '1' } }),
      stripe.refunds.cancel(refund),
    ]);

    for (const answer of answers) {
      expect(answer).toMatchObject({
        status: 'rejected',
        reason: { ...missing, param: 'refund' },
      });
    }
  });

  it('leaves the charge with nothing refunded', async () => {
    expect(await stripe.charges.retrieve(charge)).toMatchObject({
      amount_refunded: 0,
      refunded: false,
    });
  });
});
