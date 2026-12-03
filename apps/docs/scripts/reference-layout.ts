import { NODE_INIT } from '../src/app/pages/docs/data/shared';
import type { DocPageSection } from '../src/app/pages/docs/data/types';

/**
 * What a generated reference page takes from here and not from the spec,
 * because it is a choice about the page and not about the API.
 *
 * The attributes a page shows first, in this order. The rest sit under "More
 * attributes", in the spec's order. A page that is not listed shows every
 * attribute.
 */
export const PRIMARY_ATTRIBUTES: Record<string, Record<string, string[]>> = {
  balance: {
    object: ['object', 'available', 'livemode', 'pending'],
  },
  'balance-transactions': {
    object: [
      'id',
      'object',
      'amount',
      'available_on',
      'balance_type',
      'created',
      'currency',
      'description',
      'fee',
      'fee_details',
      'net',
      'reporting_category',
      'source',
      'status',
      'type',
    ],
    list: [],
  },
  charges: {
    object: [
      'id',
      'object',
      'amount',
      'amount_captured',
      'amount_refunded',
      'application',
      'application_fee',
      'application_fee_amount',
      'balance_transaction',
      'billing_details',
      'calculated_statement_descriptor',
      'captured',
      'created',
      'currency',
      'customer',
      'description',
      'disputed',
      'failure_balance_transaction',
      'failure_code',
      'failure_message',
      'fraud_details',
      'livemode',
      'metadata',
      'on_behalf_of',
      'outcome',
      'paid',
      'payment_intent',
      'payment_method',
      'payment_method_details',
      'presentment_details',
      'radar_options',
      'receipt_email',
      'receipt_number',
      'receipt_url',
      'refunded',
      'refunds',
      'review',
      'shipping',
      'source_transfer',
      'statement_descriptor',
      'statement_descriptor_suffix',
      'status',
      'transfer',
      'transfer_data',
      'transfer_group',
    ],
    create: [
      'amount',
      'currency',
      'customer',
      'description',
      'metadata',
      'source',
    ],
    update: [
      'customer',
      'description',
      'fraud_details',
      'metadata',
      'receipt_email',
      'shipping',
      'transfer_group',
    ],
    list: ['customer', 'payment_intent', 'transfer_group'],
    capture: [
      'amount',
      'application_fee_amount',
      'receipt_email',
      'statement_descriptor',
      'statement_descriptor_suffix',
      'transfer_data',
      'transfer_group',
    ],
  },
  events: {
    object: [
      'id',
      'object',
      'account',
      'api_version',
      'context',
      'created',
      'data',
      'livemode',
      'pending_webhooks',
      'request',
      'type',
    ],
    list: [],
  },
  'payment-intents': {
    object: [
      'id',
      'object',
      'amount',
      'amount_capturable',
      'amount_details',
      'amount_received',
      'application',
      'application_fee_amount',
      'automatic_payment_methods',
      'canceled_at',
      'cancellation_reason',
      'capture_method',
      'client_secret',
      'confirmation_method',
      'created',
      'currency',
      'customer',
      'customer_account',
      'description',
      'last_payment_error',
      'latest_charge',
      'livemode',
      'metadata',
      'next_action',
      'on_behalf_of',
      'payment_method',
      'payment_method_options',
      'payment_method_types',
      'receipt_email',
      'setup_future_usage',
      'shipping',
      'statement_descriptor',
      'statement_descriptor_suffix',
      'status',
      'transfer_data',
      'transfer_group',
    ],
    create: [
      'amount',
      'currency',
      'automatic_payment_methods',
      'confirm',
      'customer',
      'description',
      'metadata',
      'payment_method',
      'payment_method_types',
    ],
    update: [
      'amount',
      'currency',
      'customer',
      'description',
      'metadata',
      'payment_method',
      'receipt_email',
      'shipping',
    ],
    retrieve: ['client_secret'],
    list: ['customer', 'customer_account', 'status'],
    cancel: ['cancellation_reason'],
  },
  payouts: {
    object: [
      'id',
      'object',
      'account',
      'amount',
      'arrival_date',
      'automatic',
      'balance_transaction',
      'created',
      'currency',
      'description',
      'destination',
      'failure_code',
      'failure_message',
      'livemode',
      'metadata',
      'method',
      'source_type',
      'statement_descriptor',
      'status',
      'type',
    ],
    create: [
      'amount',
      'currency',
      'description',
      'destination',
      'metadata',
      'method',
      'statement_descriptor',
    ],
    list: ['arrival_date', 'destination', 'status'],
  },
  'webhook-endpoints': {
    object: [
      'id',
      'object',
      'api_version',
      'application',
      'created',
      'description',
      'enabled_events',
      'livemode',
      'metadata',
      'secret',
      'status',
      'url',
    ],
    create: ['enabled_events', 'url'],
    update: ['description', 'disabled', 'enabled_events', 'metadata', 'url'],
    list: [],
  },
  products: {
    object: [
      'id',
      'active',
      'default_price',
      'description',
      'metadata',
      'name',
      'tax_code',
    ],
    create: [
      'name',
      'active',
      'description',
      'id',
      'metadata',
      'tax_code',
      'tax_details',
    ],
    update: [
      'active',
      'default_price',
      'description',
      'metadata',
      'name',
      'tax_code',
    ],
    list: ['active'],
  },
  prices: {
    object: [
      'id',
      'active',
      'currency',
      'metadata',
      'nickname',
      'product',
      'recurring',
      'tax_behavior',
      'type',
      'unit_amount',
    ],
    create: [
      'currency',
      'active',
      'metadata',
      'nickname',
      'product',
      'recurring',
      'tax_behavior',
      'unit_amount',
    ],
    update: ['active', 'metadata', 'nickname', 'tax_behavior'],
    list: ['active', 'currency', 'product', 'type'],
  },
  transfers: {
    object: [
      'id',
      'object',
      'amount',
      'amount_reversed',
      'balance_transaction',
      'created',
      'currency',
      'description',
      'destination',
      'destination_payment',
      'livemode',
      'metadata',
      'reversals',
      'reversed',
      'source_transaction',
      'source_type',
      'transfer_group',
    ],
    create: ['amount', 'currency', 'destination', 'description', 'metadata'],
    list: ['destination', 'transfer_group'],
  },
  topups: {
    object: [
      'id',
      'object',
      'amount',
      'balance_transaction',
      'created',
      'currency',
      'description',
      'expected_availability_date',
      'failure_code',
      'failure_message',
      'livemode',
      'metadata',
      'source',
      'statement_descriptor',
      'status',
      'transfer_group',
    ],
    create: ['amount', 'currency', 'description', 'metadata'],
    list: ['status'],
  },
  customers: {
    object: [
      'id',
      'address',
      'balance',
      'created',
      'currency',
      'default_source',
      'delinquent',
      'description',
      'discount',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'phone',
      'preferred_locales',
      'shipping',
      'sources',
      'subscriptions',
      'tax_exempt',
      'tax_ids',
      'test_clock',
    ],
    create: [
      'address',
      'balance',
      'description',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'payment_method',
      'phone',
      'preferred_locales',
      'shipping',
      'tax_exempt',
    ],
    update: [
      'address',
      'balance',
      'default_source',
      'description',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'phone',
      'preferred_locales',
      'shipping',
      'tax_exempt',
    ],
    list: ['email', 'test_clock'],
  },
};

/**
 * The fields a page shows of an object that also has many it leaves out.
 * Keyed by the object's schema in the spec. A charge's payment method details
 * have a field for every payment method Stripe has, so that code written for
 * Stripe reads them without errors; only `crypto` is ever set.
 */
export const SHOWN_FIELDS: Record<string, string[]> = {
  ChargePaymentMethodDetails: ['type', 'crypto'],
};

/**
 * Pages whose address is not the name of their method. A page keeps the
 * address it has always had.
 */
export const PAGE_IDS: Record<string, Record<string, string>> = {
  topups: { check_deposits: 'check-deposits' },
};

/**
 * Sections added to the end of a generated page. They describe helpers of an
 * SDK that wrap several endpoints, which the spec has no place for.
 */
export const EXTRA_SECTIONS: Record<
  string,
  Record<string, DocPageSection[]>
> = {
  payouts: {
    broadcast: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Using SDK helper functions' },
          {
            type: 'paragraph',
            text: 'The Node SDK has helper functions that build, sign and broadcast in a single call. For most platforms they are the simplest way to process payouts.',
          },
          { type: 'heading', level: 3, text: 'processBatch()' },
          {
            type: 'paragraph',
            text: 'Process up to 10 pending payouts in a single batch. Returns a <code>has_more</code> flag indicating if more payouts remain.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'processAll()' },
          {
            type: 'paragraph',
            text: 'Process all pending payouts automatically, handling multiple batches until none remain. Returns an array of results, one per batch.',
          },
        ],
        right: [
          {
            type: 'code',
            title: 'SDK HELPER FUNCTIONS',
            tabs: [
              {
                id: 'processBatch',
                label: 'processBatch()',
                code: `${NODE_INIT}

// Process up to 10 pending payouts
const result = await zoneless.payouts.processBatch(
  process.env.SOLANA_SECRET_KEY
);

console.log(\`Processed \${result.payouts.length} payouts\`);
console.log(\`Transaction: \${result.signature}\`);

if (result.has_more) {
  console.log('More payouts pending...');
}`,
              },
              {
                id: 'processAll',
                label: 'processAll()',
                code: `${NODE_INIT}

// Process ALL pending payouts (multiple batches)
const results = await zoneless.payouts.processAll(
  process.env.SOLANA_SECRET_KEY
);

const totalProcessed = results.reduce(
  (sum, r) => sum + r.payouts.length, 0
);

console.log(
  \`Processed \${totalProcessed} payouts in \${results.length} batches\`
);`,
              },
            ],
          },
        ],
      },
    ],
  },
};
