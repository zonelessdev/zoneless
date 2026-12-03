import { RunBillingForPlatformSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import {
  BILLING_MONITOR_STATUS_EXAMPLE,
  RUN_FOR_PLATFORM_URL,
} from '../resources/billing';

const TAG = 'Billing';

export const BILLING_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/billing/run_for_platform',
    tag: TAG,
    summary: 'Run billing for your platform',
    description:
      'Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.\n\nEach subscription is claimed with a short `billing_lock_until` window so overlapping runners do not create duplicate cycle invoices. Failed automatic payments move the subscription toward `past_due` and `unpaid` after repeated attempts.',
    body: RunBillingForPlatformSchema,
    response: { type: 'BillingRun' },
    extension: true,
    idempotent: false,
    notes: [
      {
        variant: 'info',
        title: 'Recommended:',
        text: 'Schedule this endpoint from your host, for example with cron. Prefer this over the in-process monitor when you run multiple API instances.',
      },
    ],
    example: { params: { batch_size: 25 } },
    returns:
      'Returns a `billing.run` object summarizing how many subscriptions were processed, succeeded, failed, or skipped.',
  },
  {
    method: 'get',
    path: '/v1/billing/monitor/status',
    tag: TAG,
    summary: 'Retrieve monitor status',
    description:
      'Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.\n\nWhen enabled, the API starts a loop that periodically runs the same billing pass as `run_for_platform`, across all platforms on that instance. Enable it with `BILLING_MONITOR_ENABLED=true` (the value must be exactly `true`), and set the poll interval in milliseconds with `BILLING_POLL_INTERVAL_MS` (default `60000`).',
    response: { type: 'BillingMonitorStatus' },
    extension: true,
    notes: [
      {
        variant: 'warning',
        title: 'Single-instance only:',
        text: `The in-process monitor is disabled by default. Enable it only for local development or a single API instance. For deployments with several instances, schedule [run_for_platform](${RUN_FOR_PLATFORM_URL}) instead.`,
      },
    ],
    returns: 'Returns a `billing.monitor_status` object for this API instance.',
    responseExample: BILLING_MONITOR_STATUS_EXAMPLE,
  },
];
