import type {
  PaymentIntent,
  PaymentIntentAmountDetailsLineItem,
} from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: PaymentIntent = {
  id: 'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b',
  object: 'payment_intent',
  amount: 3500,
  amount_capturable: 0,
  amount_details: { tip: {} },
  amount_received: 0,
  application: null,
  application_fee_amount: null,
  automatic_payment_methods: { allow_redirects: null, enabled: true },
  canceled_at: null,
  cancellation_reason: null,
  capture_method: 'automatic_async',
  client_secret: 'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF',
  confirmation_method: 'automatic',
  created: 1721486400,
  currency: 'usdc',
  customer: null,
  customer_account: null,
  description: null,
  excluded_payment_method_types: null,
  hooks: null,
  last_payment_error: null,
  latest_charge: null,
  livemode: false,
  managed_payments: null,
  metadata: {},
  next_action: null,
  on_behalf_of: null,
  payment_details: null,
  payment_method: null,
  payment_method_configuration_details: null,
  payment_method_options: { crypto: {} },
  payment_method_types: ['crypto'],
  presentment_details: null,
  processing: null,
  receipt_email: null,
  review: null,
  setup_future_usage: null,
  shared_payment_granted_token: null,
  shipping: null,
  statement_descriptor: null,
  statement_descriptor_suffix: null,
  status: 'requires_payment_method',
  transfer_data: null,
  transfer_group: null,
  platform_account: 'acct_z_Platform123abc',
};

const LINE_ITEM: PaymentIntentAmountDetailsLineItem = {
  id: 'uli_z_K8mWqR2vLpQbNx',
  object: 'payment_intent_amount_details_line_item',
  discount_amount: 75,
  payment_method_options: null,
  product_code: 'SKU214',
  product_name: 'Ceramic Mug',
  quantity: 1,
  tax: { total_tax_amount: 28 },
  unit_cost: 3500,
  unit_of_measure: 'each',
};

export const PAYMENT_INTENT_ID = EXAMPLE.id;

export const PAYMENT_INTENT_LINE_ITEMS_EXAMPLE = {
  object: 'list',
  url: `/v1/payment_intents/${EXAMPLE.id}/amount_details_line_items`,
  has_more: false,
  data: [LINE_ITEM],
};

export const PAYMENT_INTENT_RESOURCE: ApiResource = {
  tag: 'Payment Intents',
  name: 'PaymentIntent',
  type: 'PaymentIntent',
  description:
    'A PaymentIntent guides you through collecting a payment from your customer. Create one PaymentIntent per order or customer session, then reference it later to inspect the history of payment attempts for that session.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'A PaymentIntent transitions through multiple statuses as the customer authorizes a USDC wallet payment on Solana. Successful confirmation creates at most one Charge.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents',
};
