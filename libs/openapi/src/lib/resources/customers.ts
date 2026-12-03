import type { Customer } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const ID = 'cus_z_NffrFeUfNV2Hib';

const EXAMPLE: Customer = {
  id: ID,
  object: 'customer',
  address: null,
  balance: 0,
  business_name: null,
  cash_balance: {
    object: 'cash_balance',
    available: {},
    customer: ID,
    customer_account: null,
    livemode: false,
    settings: {
      reconciliation_mode: 'automatic',
      using_merchant_default: true,
    },
  },
  created: 1778894772,
  currency: null,
  customer_account: null,
  default_source: null,
  delinquent: false,
  description: null,
  discount: null,
  email: 'tomjones@example.com',
  individual_name: null,
  invoice_credit_balance: {},
  invoice_prefix: '024A99CD',
  invoice_settings: {
    custom_fields: null,
    default_payment_method: null,
    footer: null,
    rendering_options: null,
  },
  livemode: false,
  metadata: {},
  name: 'Tom Jones',
  next_invoice_sequence: 1,
  phone: null,
  preferred_locales: [],
  shipping: null,
  sources: {
    object: 'list',
    data: [],
    has_more: false,
    url: `/v1/customers/${ID}/sources`,
  },
  subscriptions: {
    object: 'list',
    data: [],
    has_more: false,
    url: `/v1/customers/${ID}/subscriptions`,
  },
  tax: {
    automatic_tax: 'not_collecting',
    ip_address: null,
    location: null,
    provider: 'zoneless',
  },
  tax_exempt: 'none',
  tax_ids: {
    object: 'list',
    data: [],
    has_more: false,
    url: `/v1/customers/${ID}/tax_ids`,
  },
  test_clock: null,
  platform_account: 'acct_z_Platform123abc',
};

export const CUSTOMER_RESOURCE: ApiResource = {
  tag: 'Customers',
  name: 'Customer',
  type: 'Customer',
  description:
    'This object represents a customer of your business. Use it to create recurring subscriptions, save wallet and contact information, and track USDC payments that belong to the same customer.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: "A customer's `sources` are linked Solana wallets used to pay your platform, not bank accounts. This is distinct from [External Wallets](https://docs.zoneless.com/external-wallets), which sellers use to receive USDC payouts.",
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/customers/object',
};
