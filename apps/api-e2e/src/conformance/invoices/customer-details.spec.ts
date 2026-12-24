import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

const ADDRESS = {
  line1: 'Rua das Flores 12',
  city: 'Porto',
  postal_code: '4050-262',
  country: 'PT',
};
const MOVED = {
  line1: 'Avenida da Liberdade 110',
  city: 'Lisboa',
  postal_code: '1250-146',
  country: 'PT',
};
const BEFORE = {
  name: 'Ferreira & Filhos',
  email: 'ferreira@example.com',
  phone: '+351 22 000 0000',
  address: ADDRESS,
  shipping: { name: 'Ferreira & Filhos', address: ADDRESS },
  tax_exempt: 'none',
} as const;
const AFTER = {
  name: 'Ferreira & Filhas',
  email: 'contas@ferreira.example',
  phone: '+351 21 000 0000',
  address: MOVED,
  shipping: { name: 'Ferreira & Filhas', address: MOVED },
  tax_exempt: 'reverse',
} as const;

/** The details of its customer that an invoice has. */
function Details(invoice: Stripe.Invoice) {
  return {
    name: invoice.customer_name,
    email: invoice.customer_email,
    phone: invoice.customer_phone,
    address: invoice.customer_address,
    shipping: invoice.customer_shipping,
    tax_exempt: invoice.customer_tax_exempt,
  };
}

describe('An invoice of a customer whose details change', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Customer Details Conformance');
  });

  const Draft = async () => {
    const customer = await stripe.customers.create(BEFORE);
    const invoice = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    return { customer: customer.id, invoice: invoice.id as string };
  };

  Gap(
    'has the details the customer was given since while it is a draft',
    async () => {
      const { customer, invoice } = await Draft();
      await stripe.customers.update(customer, AFTER);

      const draft = await stripe.invoices.retrieve(invoice);

      expect(Details(draft)).toMatchObject(AFTER);
    }
  );

  it('is finalized with the details the customer was given since', async () => {
    const { customer, invoice } = await Draft();
    await stripe.customers.update(customer, AFTER);

    const finalized = await stripe.invoices.finalizeInvoice(invoice);

    expect(Details(finalized)).toMatchObject(AFTER);
  });

  it('keeps the details it was finalized with when the customer changes', async () => {
    const { customer, invoice } = await Draft();
    await stripe.invoices.finalizeInvoice(invoice);
    await stripe.customers.update(customer, AFTER);

    const kept = await stripe.invoices.retrieve(invoice);

    expect(Details(kept)).toMatchObject(BEFORE);
  });
});
