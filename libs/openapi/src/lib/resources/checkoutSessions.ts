import type {
  CheckoutSession,
  CheckoutSessionLineItem,
  Price,
} from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { PRICE_EXAMPLE } from './prices';

const ID = 'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY';

const LINE_ITEM_PRICE: Price = {
  ...PRICE_EXAMPLE,
  id: 'price_z_1RqEsLkdIwHu7ix7Ssho8Cl',
  created: 1723910400,
  nickname: null,
  product: 'prod_z_9K2mLpQ8vRxWnJc4',
  recurring: null,
  type: 'one_time',
  unit_amount: 2299,
  unit_amount_decimal: '2299',
};

export const LINE_ITEM_EXAMPLE: CheckoutSessionLineItem = {
  id: 'li_z_1RqBEoLkdIwHu7ixWtXug1yk',
  object: 'item',
  amount_discount: 0,
  amount_subtotal: 4598,
  amount_tax: 0,
  amount_total: 4598,
  currency: 'usdc',
  description: 'Canvas Tote',
  discounts: [],
  metadata: {},
  quantity: 2,
  taxes: [],
  price: LINE_ITEM_PRICE,
};

const EXAMPLE: CheckoutSession = {
  id: ID,
  object: 'checkout.session',
  after_expiration: null,
  allow_promotion_codes: null,
  amount_subtotal: 4598,
  amount_total: 4598,
  automatic_tax: {
    enabled: false,
    liability: null,
    provider: null,
    status: null,
  },
  billing_address_collection: null,
  branding_settings: null,
  cancel_url: null,
  client_reference_id: null,
  client_secret: null,
  collected_information: null,
  consent: null,
  consent_collection: null,
  created: 1723910400,
  currency: 'usdc',
  custom_fields: [],
  custom_text: {
    after_submit: null,
    shipping_address: null,
    submit: null,
    terms_of_service_acceptance: null,
  },
  customer: null,
  customer_account: null,
  customer_creation: 'if_required',
  customer_details: null,
  customer_email: null,
  discounts: null,
  expires_at: 1723996800,
  invoice: null,
  invoice_creation: {
    enabled: false,
    invoice_data: {
      account_tax_ids: null,
      custom_fields: null,
      description: null,
      footer: null,
      issuer: null,
      metadata: {},
      rendering_options: null,
    },
  },
  livemode: false,
  locale: null,
  metadata: {},
  mode: 'payment',
  payment_intent: null,
  payment_link: null,
  payment_method_collection: 'always',
  payment_method_options: {
    crypto: {},
  },
  payment_method_types: ['crypto'],
  payment_status: 'unpaid',
  phone_number_collection: {
    enabled: false,
  },
  recovered_from: null,
  setup_intent: null,
  shipping_address_collection: null,
  shipping_cost: null,
  shipping_options: [],
  status: 'open',
  submit_type: null,
  subscription: null,
  success_url: 'https://shop.example.com/order/complete',
  total_details: {
    amount_discount: 0,
    amount_shipping: 0,
    amount_tax: 0,
    breakdown: null,
  },
  ui_mode: 'hosted_page',
  url: 'https://checkout.yourdomain.com/c/x7k9m2p4q8',
  return_url: null,
  platform_account: 'acct_z_Platform123abc',
  url_slug: 'x7k9m2p4q8',
  payment_details: null,
  adaptive_pricing: null,
  currency_conversion: null,
  excluded_payment_method_types: null,
  integration_identifier: null,
  line_items: {
    object: 'list',
    data: [LINE_ITEM_EXAMPLE],
    has_more: false,
    url: `/v1/checkout/sessions/${ID}/line_items`,
  },
  managed_payments: null,
  name_collection: null,
  optional_items: null,
  origin_context: null,
  payment_method_configuration_details: null,
  permissions: null,
  presentment_details: null,
  redirect_on_completion: null,
  saved_payment_method_options: null,
  after_completion: null,
  tax_id_collection: null,
  wallet_options: null,
};

export const CHECKOUT_SESSION_ID = ID;

/** The list of line items that a Checkout Session and a payment link both return. */
export function LineItemsExample(url: string): object {
  return { object: 'list', url, has_more: false, data: [LINE_ITEM_EXAMPLE] };
}

export const CHECKOUT_SESSION_RESOURCE: ApiResource = {
  tag: 'Checkout Sessions',
  name: 'Checkout Session',
  type: 'CheckoutSession',
  description:
    "A Checkout Session represents your customer's session as they pay for one-time purchases or subscriptions through Checkout or Payment Links. Create a new Session each time your customer attempts to pay.\n\nOnce payment succeeds, the Session references the Customer and either the successful PaymentIntent or an active Subscription. Create a Session on your server and redirect to its `url` to begin Checkout.",
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: "A Checkout Session powers a hosted payment page where customers pay in USDC. In live mode they connect a Solana wallet. In test mode they approve a simulated wallet. Redirect your customer to the Session's `url` to begin, and they land back on your `success_url` once payment completes.",
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions',
};
