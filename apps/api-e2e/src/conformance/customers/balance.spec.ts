import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

const CREDIT = 1500;
const AMOUNT = 4200;

describe('A customer with credit on its balance', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let invoice: Stripe.Invoice;

  beforeAll(async () => {
    stripe = await ConformanceClient('Customer Balance Conformance');
    customer = await stripe.customers.create({
      name: 'Bastien Okonkwo',
      email: 'bastien.okonkwo@example.com',
      balance: -CREDIT,
    });
    await stripe.invoiceItems.create({
      customer: customer.id,
      amount: AMOUNT,
      currency: CURRENCY,
    });
    const draft = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
      pending_invoice_items_behavior: 'include',
    });
    invoice = await stripe.invoices.finalizeInvoice(draft.id as string);
  });

  it('keeps the balance it was created with', () => {
    expect(customer.balance).toBe(-CREDIT);
  });

  it('is invoiced for the whole of what it bought', () => {
    expect(invoice.total).toBe(AMOUNT);
  });

  Gap('has the credit taken off what a finalised invoice is due', () => {
    expect(invoice).toMatchObject({
      starting_balance: -CREDIT,
      ending_balance: 0,
      amount_due: AMOUNT - CREDIT,
    });
  });

  Gap('has no credit left once the invoice has used it', async () => {
    const after = await stripe.customers.retrieve(customer.id);

    expect((after as Stripe.Customer).balance).toBe(0);
  });
});
