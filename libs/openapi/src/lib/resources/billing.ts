import type { BillingMonitorStatus, BillingRun } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: BillingRun = {
  object: 'billing.run',
  processed: 12,
  succeeded: 10,
  failed: 1,
  skipped: 1,
  errors: [
    {
      subscription: 'sub_z_1NGQwV2eZvKYlo2CjrVqXzAb',
      error: 'Insufficient USDC allowance for subscription delegation',
    },
  ],
};

export const BILLING_MONITOR_STATUS_EXAMPLE: BillingMonitorStatus = {
  object: 'billing.monitor_status',
  running: false,
  enabled: false,
  poll_interval_ms: 60000,
  platform_account: 'acct_z_Platform123abc',
};

export const RUN_FOR_PLATFORM_URL =
  'https://docs.zoneless.com/billing/run_for_platform';

export const BILLING_RESOURCE: ApiResource = {
  tag: 'Billing',
  name: 'Billing run',
  type: 'BillingRun',
  description:
    'Billing helpers process due subscription renewals and invoice retries for your platform. On Zoneless Cloud the operator runs billing on a schedule. If you self-host, you trigger it yourself or enable the optional in-process monitor.\n\nAutomatic collection only runs for subscriptions that have a `subscription_delegation_pda`, use `collection_method=charge_automatically`, are not paused, and are in `active`, `past_due`, or (after trial end) `trialing`.',
  notes: [
    {
      variant: 'info',
      title: 'Zoneless extension:',
      text: 'These endpoints are specific to Zoneless. They exist so platforms can collect recurring subscription payments in USDC on Solana.',
    },
    {
      variant: 'info',
      title: 'How billing works:',
      text: `**Self-host:** call [run_for_platform](${RUN_FOR_PLATFORM_URL}) on a schedule with your platform API key, from cron or your host's job runner. For single-instance setups you can instead enable \`BILLING_MONITOR_ENABLED\`. **Zoneless Cloud:** the operator runs billing for you, so you do not need to schedule it. Each run finds due subscriptions, creates cycle invoices, and collects through Solana subscription delegation.`,
    },
  ],
  example: EXAMPLE,
};
