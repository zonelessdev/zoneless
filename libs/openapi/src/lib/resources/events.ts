import type { Event } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { PAYOUT_EXAMPLE } from './payouts';

const EXAMPLE: Event = {
  id: 'evt_z_1Nv0FGQ9RKHgCVdK',
  object: 'event',
  account: PAYOUT_EXAMPLE.account,
  api_version: null,
  context: null,
  created: 1704067200,
  data: {
    object: PAYOUT_EXAMPLE,
    previous_attributes: null,
  },
  livemode: true,
  pending_webhooks: 1,
  request: {
    id: 'req_z_abc123',
    idempotency_key: null,
  },
  type: 'payout.paid',
  platform_account: 'acct_z_Platform123abc',
};

export const EVENT_RESOURCE: ApiResource = {
  tag: 'Events',
  name: 'Event',
  type: 'Event',
  description:
    "Events allow you to track and react to activity in your Zoneless integration. When the state of another API resource changes, Zoneless creates an Event object that contains all the relevant information associated with that action, including the affected API resource.\n\nFor example, a successful payout triggers a `payout.paid` event, which contains the [Payout](https://docs.zoneless.com/payouts/object) in the event's `data` property. Some actions trigger multiple events.\n\nConfigure a [webhook endpoint](https://docs.zoneless.com/webhook-endpoints/object) in your platform to listen for events that represent actions your integration needs to respond to. You can also retrieve individual events or a list of events from the API.",
  notes: [
    {
      variant: 'info',
      title: 'Event retention:',
      text: 'You can access events through the API for 30 days.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/events',
};
