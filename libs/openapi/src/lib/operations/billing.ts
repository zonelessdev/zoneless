import { RunBillingForPlatformSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Billing';

export const BILLING_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/billing/run_for_platform',
    tag: TAG,
    summary: 'Run billing for your platform',
    description:
      'Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.',
    body: RunBillingForPlatformSchema,
    response: { type: 'BillingRun' },
    extension: true,
    idempotent: false,
  },
  {
    method: 'get',
    path: '/v1/billing/monitor/status',
    tag: TAG,
    summary: 'Retrieve monitor status',
    description:
      'Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.',
    response: { type: 'BillingMonitorStatus' },
    extension: true,
  },
];
