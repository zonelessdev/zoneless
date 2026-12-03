import type { Subscription } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { SUBSCRIPTION_ITEM_EXAMPLE } from './subscriptionItems';

const EXAMPLE: Subscription = {
  id: 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',
  object: 'subscription',
  application: null,
  application_fee_percent: null,
  automatic_tax: {
    enabled: false,
    disabled_reason: null,
    liability: null,
  },
  billing_cycle_anchor: 1784745600,
  billing_cycle_anchor_config: null,
  billing_mode: {
    type: 'flexible',
    flexible: {
      proration_discounts: 'included',
    },
    updated_at: 1784745600,
  },
  billing_schedules: [],
  billing_thresholds: null,
  cancel_at: null,
  cancel_at_period_end: false,
  canceled_at: null,
  cancellation_details: {
    comment: null,
    feedback: null,
    reason: null,
  },
  collection_method: 'charge_automatically',
  created: 1784745600,
  currency: 'usdc',
  customer: 'cus_z_MayaChen91kL2',
  customer_account: null,
  days_until_due: null,
  default_payment_method: 'pm_z_cryptoWallet7Hx',
  default_source: null,
  default_tax_rates: [],
  description: 'Pro membership',
  discounts: [],
  ended_at: null,
  invoice_settings: {
    account_tax_ids: null,
    custom_fields: null,
    description: null,
    footer: null,
    issuer: {
      type: 'self',
      account: null,
    },
  },
  items: {
    object: 'list',
    data: [SUBSCRIPTION_ITEM_EXAMPLE],
    has_more: false,
    url: '/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',
  },
  latest_invoice: 'in_z_1QvK9nT3eZvKYlo2C8mR2qPx',
  livemode: false,
  managed_payments: null,
  metadata: {},
  next_pending_invoice_item_invoice: null,
  on_behalf_of: null,
  pause_collection: null,
  payment_settings: {
    payment_method_options: {
      crypto: {
        setup_future_usage: 'none',
      },
    },
    payment_method_types: ['crypto'],
    save_default_payment_method: 'off',
  },
  pending_invoice_item_interval: null,
  pending_setup_intent: null,
  pending_update: null,
  presentment_details: null,
  schedule: null,
  start_date: 1784745600,
  status: 'active',
  test_clock: null,
  transfer_data: null,
  trial_end: null,
  trial_settings: {
    end_behavior: {
      missing_payment_method: 'create_invoice',
    },
  },
  trial_start: null,
  platform_account: 'acct_z_Platform123abc',
  subscription_delegation_pda: '7xK9Nv3F...abc123',
  billing_lock_until: null,
};

export const SUBSCRIPTION_RESOURCE: ApiResource = {
  tag: 'Subscriptions',
  name: 'Subscription',
  type: 'Subscription',
  description:
    'Subscriptions allow you to charge a customer on a recurring basis in USDC.',
  notes: [
    {
      variant: 'info',
      title: 'Processing renewals:',
      text: 'Creating a subscription does not collect future cycle invoices on its own. Call [run billing for your platform](https://docs.zoneless.com/billing/run_for_platform) on a schedule, or enable the in-process billing monitor, to invoice and collect due subscriptions in USDC.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions',
};
