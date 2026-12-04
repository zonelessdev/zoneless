// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const BILLING_SUBSECTION: DocSubSection = {
  id: 'billing',
  title: 'Billing',
  children: [
    { id: 'object', title: 'The Billing run object' },
    { id: 'run_for_platform', title: 'Run billing for your platform' },
    { id: 'monitor-status', title: 'Retrieve monitor status' },
  ],
};

export const BILLING_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Billing run object',
    description:
      'Billing helpers process due subscription renewals and invoice retries for your platform. On Zoneless Cloud the operator runs billing on a schedule. If you self-host, you trigger it yourself or enable the optional in-process monitor.',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/billing/run_for_platform',
        pageId: 'run_for_platform',
        title: 'Run billing for your platform',
      },
      {
        method: 'GET',
        path: '/v1/billing/monitor/status',
        pageId: 'monitor-status',
        title: 'Retrieve monitor status',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'These endpoints are specific to Zoneless. They exist so platforms can collect recurring subscription payments in USDC on Solana.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'How billing works: ',
            text: '<strong>Self-host:</strong> call <a href="/billing/run_for_platform">run_for_platform</a> on a schedule with your platform API key, from cron or your host\'s job runner. For single-instance setups you can instead enable <code>BILLING_MONITOR_ENABLED</code>. <strong>Zoneless Cloud:</strong> the operator runs billing for you, so you do not need to schedule it. Each run finds due subscriptions, creates cycle invoices, and collects through Solana subscription delegation.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Automatic collection only runs for subscriptions that have a <code>subscription_delegation_pda</code>, use <code>collection_method=charge_automatically</code>, are not paused, and are in <code>active</code>, <code>past_due</code>, or (after trial end) <code>trialing</code>.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Always <code>billing.run</code>.",
              },
              {
                name: 'processed',
                type: 'integer',
                description:
                  'Total number of subscriptions considered in this pass (succeeded, failed, and skipped).',
              },
              {
                name: 'succeeded',
                type: 'integer',
                description:
                  'Subscriptions that were successfully invoiced and collected in this pass.',
              },
              {
                name: 'failed',
                type: 'integer',
                description:
                  'Subscriptions that failed during processing. See <code>errors</code> for details.',
              },
              {
                name: 'skipped',
                type: 'integer',
                description:
                  'Subscriptions skipped in this pass (for example, already claimed by another runner or not due).',
              },
              {
                name: 'errors',
                type: 'array of objects',
                description: 'Per-subscription failure details from this pass.',
                children: [
                  {
                    name: 'subscription',
                    type: 'string',
                    description: 'ID of the subscription that failed.',
                  },
                  {
                    name: 'error',
                    type: 'string',
                    description: 'Human-readable error message.',
                  },
                ],
              },
            ],
            moreAttributes: [],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE BILLING RUN OBJECT',
            code: '{\n  "object": "billing.run",\n  "processed": 12,\n  "succeeded": 10,\n  "failed": 1,\n  "skipped": 1,\n  "errors": [\n    {\n      "subscription": "sub_z_1NGQwV2eZvKYlo2CjrVqXzAb",\n      "error": "Insufficient USDC allowance for subscription delegation"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'run_for_platform',
    title: 'Run billing for your platform',
    description:
      'Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.',
    endpoints: [{ method: 'POST', path: '/v1/billing/run_for_platform' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Recommended: ',
            text: 'Schedule this endpoint from your host, for example with cron. Prefer this over the in-process monitor when you run multiple API instances.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Each subscription is claimed with a short <code>billing_lock_until</code> window so overlapping runners do not create duplicate cycle invoices. Failed automatic payments move the subscription toward <code>past_due</code> and <code>unpaid</code> after repeated attempts.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'batch_size',
                type: 'integer',
                description:
                  "Maximum number of subscriptions to process in this pass. Defaults to the API's configured batch size when omitted.",
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>billing.run</code> object summarizing how many subscriptions were processed, succeeded, failed, or skipped.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/billing/run_for_platform' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/billing/run_for_platform \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "batch_size": 25\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst billingRun = await zoneless.billing.runForPlatform({ batch_size: 25 });",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'from zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbilling_run = client.v1.billing.run_for_platform({"batch_size": 25})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$client = new \\Zoneless\\ZonelessClient([\n    'api_key' => 'sk_live_z_YOUR_API_KEY',\n    'api_base' => 'https://api.zoneless.com',\n]);\n\n$billingRun = $client->billing->runForPlatform(['batch_size' => 25]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "billing.run",\n  "processed": 12,\n  "succeeded": 10,\n  "failed": 1,\n  "skipped": 1,\n  "errors": [\n    {\n      "subscription": "sub_z_1NGQwV2eZvKYlo2CjrVqXzAb",\n      "error": "Insufficient USDC allowance for subscription delegation"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'monitor-status',
    title: 'Retrieve monitor status',
    description:
      'Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.',
    endpoints: [{ method: 'GET', path: '/v1/billing/monitor/status' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Single-instance only: ',
            text: 'The in-process monitor is disabled by default. Enable it only for local development or a single API instance. For deployments with several instances, schedule <a href="/billing/run_for_platform">run_for_platform</a> instead.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'When enabled, the API starts a loop that periodically runs the same billing pass as <code>run_for_platform</code>, across all platforms on that instance. Enable it with <code>BILLING_MONITOR_ENABLED=true</code> (the value must be exactly <code>true</code>), and set the poll interval in milliseconds with <code>BILLING_POLL_INTERVAL_MS</code> (default <code>60000</code>).',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>billing.monitor_status</code> object for this API instance.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'Response attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Always <code>billing.monitor_status</code>.",
              },
              {
                name: 'running',
                type: 'boolean',
                description:
                  'True when the in-process monitor loop is active on this API instance.',
              },
              {
                name: 'enabled',
                type: 'boolean',
                description:
                  'True when BILLING_MONITOR_ENABLED is set on the API instance.',
              },
              {
                name: 'poll_interval_ms',
                type: 'integer',
                description: 'Configured poll interval in milliseconds.',
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  'Platform account the request was authenticated as.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/billing/monitor/status' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/billing/monitor/status \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.billing.monitorStatus();",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'from zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.billing.monitor_status()',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$client = new \\Zoneless\\ZonelessClient([\n    'api_key' => 'sk_live_z_YOUR_API_KEY',\n    'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $client->billing->monitorStatus();",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "billing.monitor_status",\n  "running": false,\n  "enabled": false,\n  "poll_interval_ms": 60000,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
];
