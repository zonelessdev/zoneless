import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

const AMOUNT = 4200;

describe('An invoice for one item', () => {
  let stripe: Stripe;

  const Invoice = async (
    extra: Partial<Stripe.InvoiceCreateParams>
  ): Promise<Stripe.Invoice> => {
    const customer = await stripe.customers.create({
      name: 'Cosima Draper',
      email: 'cosima.draper@example.com',
    });
    await stripe.invoiceItems.create({
      customer: customer.id,
      amount: AMOUNT,
      currency: CURRENCY,
    });
    return stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
      pending_invoice_items_behavior: 'include',
      ...extra,
    });
  };

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Totals Conformance');
  });

  it('totals the amount of the item', async () => {
    const invoice = await Invoice({});

    expect(invoice).toMatchObject({ subtotal: AMOUNT, total: AMOUNT });
  });

  Gap('adds the tax of a tax rate it is given to its total', async () => {
    const rate = await stripe.taxRates.create({
      display_name: 'Sales tax',
      percentage: 20,
      inclusive: false,
    });
    const invoice = await Invoice({ default_tax_rates: [rate.id] });

    expect(invoice).toMatchObject({ subtotal: AMOUNT, total: AMOUNT * 1.2 });
  });

  Gap('takes the discount of a coupon it is given off its total', async () => {
    const coupon = await stripe.coupons.create({
      percent_off: 20,
      duration: 'once',
    });
    const invoice = await Invoice({ discounts: [{ coupon: coupon.id }] });

    expect(invoice).toMatchObject({ subtotal: AMOUNT, total: AMOUNT * 0.8 });
  });

  Gap('adds a cost of shipping it is given to its total', async () => {
    const invoice = await Invoice({
      shipping_cost: {
        shipping_rate_data: {
          display_name: 'Courier',
          type: 'fixed_amount',
          fixed_amount: { amount: 500, currency: CURRENCY },
        },
      },
    });

    expect(invoice).toMatchObject({ subtotal: AMOUNT, total: AMOUNT + 500 });
  });
});
