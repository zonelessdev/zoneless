import type { InvoiceItem } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: InvoiceItem = {
  id: 'ii_z_1QfGHtLkdIwHu7ixBYwjAM42',
  object: 'invoiceitem',
  amount: 2500,
  currency: 'usdc',
  customer: 'cus_z_KmR4eUfNV2Hib',
  customer_account: null,
  date: 1721415600,
  created: 1721415600,
  description: 'Studio license',
  discountable: true,
  discounts: [],
  invoice: null,
  livemode: false,
  metadata: {},
  net_amount: null,
  parent: null,
  period: { end: 1721415600, start: 1721415600 },
  pricing: {
    price_details: {
      price: 'price_z_1QfGHsLkdIwHu7ix1be5Ljaj',
      product: 'prod_z_KmR47xbBdJT8EN',
    },
    type: 'price_details',
    unit_amount_decimal: '2500',
  },
  proration: false,
  proration_details: null,
  quantity: 1,
  quantity_decimal: '1',
  tax_rates: [],
  test_clock: null,
  platform_account: 'acct_z_Platform123abc',
};

export const INVOICE_ITEM_RESOURCE: ApiResource = {
  tag: 'Invoice Items',
  name: 'Invoice Item',
  type: 'InvoiceItem',
  description:
    "Invoice Items represent the component lines of an invoice. When you create an invoice item with an `invoice` field, it is attached to the specified invoice and included as an invoice line item within `invoice.lines`. Invoice items can be created before you are ready to send the invoice, which is useful with subscriptions when you want to add a charge or credit that settles with the customer's wallet at the end of a billing cycle.",
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems',
};
