import type { PaymentLink } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { LINE_ITEM_EXAMPLE } from './checkoutSessions';

const ID = 'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA';

const EXAMPLE: PaymentLink = {
  id: ID,
  object: 'payment_link',
  active: true,
  created: 1725123600,
  after_completion: {
    hosted_confirmation: {
      custom_message: null,
    },
    redirect: null,
    type: 'hosted_confirmation',
  },
  allow_promotion_codes: false,
  application: null,
  application_fee_amount: null,
  application_fee_percent: null,
  automatic_tax: {
    enabled: false,
    liability: null,
  },
  billing_address_collection: 'auto',
  consent_collection: null,
  currency: 'usdc',
  custom_fields: [],
  custom_text: {
    after_submit: null,
    shipping_address: null,
    submit: null,
    terms_of_service_acceptance: null,
  },
  customer_creation: 'if_required',
  inactive_message: null,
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
  managed_payments: null,
  metadata: {},
  name_collection: null,
  on_behalf_of: null,
  optional_items: null,
  payment_intent_data: null,
  payment_method_collection: 'always',
  payment_method_options: null,
  payment_method_types: ['crypto'],
  phone_number_collection: {
    enabled: false,
  },
  restrictions: null,
  shipping_address_collection: null,
  shipping_options: [],
  submit_type: 'auto',
  subscription_data: null,
  tax_id_collection: {
    enabled: false,
  },
  transfer_data: null,
  url: 'https://pay.yourdomain.com/b/n4k8m2p7q1',
  url_slug: 'n4k8m2p7q1',
  platform_account: 'acct_z_Platform123abc',
  line_items: {
    object: 'list',
    data: [LINE_ITEM_EXAMPLE],
    has_more: false,
    url: `/v1/payment_links/${ID}/line_items`,
  },
};

export const PAYMENT_LINK_ID = ID;

export const PAYMENT_LINK_RESOURCE: ApiResource = {
  tag: 'Payment Links',
  name: 'Payment Link',
  type: 'PaymentLink',
  description:
    'A payment link is a shareable URL that takes your customers to a hosted payment page. A payment link can be shared and used multiple times.\n\nWhen a customer opens a payment link, Zoneless creates a new [Checkout Session](https://docs.zoneless.com/checkout-sessions/object) to render the payment page. Use Checkout Session events such as `checkout.session.completed` to track payments made through payment links.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Share a Payment Link URL with customers so they can pay in USDC through a hosted Checkout page. Each visit creates a new Checkout Session. Listen for session events to fulfill orders.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/payment-link',
};
