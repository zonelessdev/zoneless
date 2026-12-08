import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

describe('An invoice item created for a draft invoice', () => {
  let stripe: Stripe;
  let invoice: Stripe.Invoice;

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Item Conformance');
    const customer = await stripe.customers.create({
      name: 'Lucian Ferreira',
      email: 'lucian.ferreira@example.com',
    });
    const draft = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    await stripe.invoiceItems.create({
      customer: customer.id,
      invoice: draft.id,
      amount: 4200,
      currency: CURRENCY,
    });
    invoice = await stripe.invoices.retrieve(draft.id!);
  });

  it('leaves the invoice a draft', () => {
    expect(invoice.status).toBe('draft');
  });

  Gap('adds its amount to what the invoice is due', () => {
    expect(invoice.amount_due).toBe(4200);
  });
});
