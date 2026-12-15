import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

const FIRST = { type: 'us_ein', value: '47-3916825' } as const;
const LATER = { type: 'us_ein', value: '47-3916826' } as const;

describe('An invoice of a customer with a tax ID', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Tax IDs Conformance');
  });

  const Draft = async () => {
    const customer = await stripe.customers.create({
      name: 'Ferreira & Filhos',
      email: 'ferreira@example.com',
      tax_id_data: [FIRST],
    });
    const invoice = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    return { customer: customer.id, invoice: invoice.id as string };
  };

  it('has the tax ID on it', async () => {
    const { invoice } = await Draft();

    const { customer_tax_ids } = await stripe.invoices.retrieve(invoice);
    expect(customer_tax_ids).toEqual([FIRST]);
  });

  it('keeps the tax ID it was finalized with when that is deleted from the customer', async () => {
    const { customer, invoice } = await Draft();
    await stripe.invoices.finalizeInvoice(invoice);
    const { data } = await stripe.customers.listTaxIds(customer);
    await stripe.customers.deleteTaxId(customer, data[0].id);

    const { customer_tax_ids } = await stripe.invoices.retrieve(invoice);
    expect(customer_tax_ids).toEqual([FIRST]);
  });

  Gap('is finalized with one the customer was given since', async () => {
    const { customer, invoice } = await Draft();
    await stripe.customers.createTaxId(customer, LATER);

    const { customer_tax_ids } = await stripe.invoices.finalizeInvoice(invoice);
    expect(customer_tax_ids).toHaveLength(2);
    expect(customer_tax_ids).toEqual(expect.arrayContaining([FIRST, LATER]));
  });
});
