import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

describe('An invoice that takes in the pending items of its customer', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let first: Stripe.Invoice;
  let second: Stripe.Invoice;

  beforeAll(async () => {
    stripe = await ConformanceClient('Pending Items Conformance');
    customer = await stripe.customers.create({
      name: 'Anselm Okafor',
      email: 'anselm.okafor@example.com',
    });
    const Invoice = async (amount: number) => {
      await stripe.invoiceItems.create({
        customer: customer.id,
        amount,
        currency: CURRENCY,
      });
      return stripe.invoices.create({
        customer: customer.id,
        collection_method: 'send_invoice',
        days_until_due: 30,
        pending_invoice_items_behavior: 'include',
      });
    };
    first = await Invoice(2000);
    second = await Invoice(700);
  });

  it('is for what was pending when it was created', () => {
    expect(first.total).toBe(2000);
  });

  it('leaves out an item that is already on another invoice', () => {
    expect(second.lines.data).toHaveLength(1);
    expect(second.total).toBe(700);
  });

  it('leaves no item pending afterwards', async () => {
    const { data } = await stripe.invoiceItems.list({
      customer: customer.id,
      pending: true,
    });

    expect(data).toEqual([]);
  });
});
