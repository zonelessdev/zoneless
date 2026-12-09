import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

const FOOTER = 'Payable within thirty days.';
const FIELD = { name: 'Purchase order', value: 'PO-4471' };

describe('A customer with invoice settings', () => {
  let stripe: Stripe;
  let invoice: Stripe.Invoice;

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Settings Conformance');
    const customer = await stripe.customers.create({
      name: 'Ingrid Vasquez',
      email: 'ingrid.vasquez@example.com',
      invoice_settings: { footer: FOOTER, custom_fields: [FIELD] },
    });
    invoice = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
  });

  Gap('gives its footer to a new invoice', () => {
    expect(invoice.footer).toBe(FOOTER);
  });

  Gap('gives its custom fields to a new invoice', () => {
    expect(invoice.custom_fields).toEqual([FIELD]);
  });
});
