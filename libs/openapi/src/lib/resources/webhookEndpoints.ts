import type { WebhookEndpoint } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

/** The endpoint as every response after its creation returns it. */
export const WEBHOOK_ENDPOINT_WITHOUT_SECRET: WebhookEndpoint = {
  id: 'we_z_1Mr5jULkdIwHu7ix',
  object: 'webhook_endpoint',
  api_version: null,
  application: null,
  created: 1704067200,
  description: 'Webhook for payout notifications',
  enabled_events: ['payout.paid', 'payout.failed'],
  livemode: true,
  metadata: {},
  status: 'enabled',
  url: 'https://example.com/my/webhook/endpoint',
  platform_account: 'acct_z_Platform123abc',
};

const EXAMPLE: WebhookEndpoint = {
  ...WEBHOOK_ENDPOINT_WITHOUT_SECRET,
  secret: 'whsec_z_wRNftLajMZNeslQOP6vEPm4iVx5NlZ6z',
};

export const WEBHOOK_ENDPOINT_RESOURCE: ApiResource = {
  tag: 'Webhook Endpoints',
  name: 'Webhook Endpoint',
  type: 'WebhookEndpoint',
  description:
    "You can configure webhook endpoints via the API to be notified about events that happen in your Zoneless platform. When an event occurs (such as a payout completing or an account being updated), Zoneless sends a signed POST request to your configured URL with the event data.\n\nEach webhook endpoint can subscribe to specific event types, or use `['*']` to receive all events. The webhook payload contains the full [Event object](https://docs.zoneless.com/events/object) including the affected resource.",
  notes: [
    {
      variant: 'info',
      title: 'Delivery status:',
      text: 'A delivery that does not receive a `2xx` response is recorded as failed. Use `event.id` for idempotent processing and the Events API when reconciling application state.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints',
};
