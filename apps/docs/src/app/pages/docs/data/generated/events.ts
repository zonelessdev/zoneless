// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const EVENTS_SUBSECTION: DocSubSection = {
  id: 'events',
  title: 'Events',
  children: [
    { id: 'object', title: 'The Event object' },
    { id: 'retrieve', title: 'Retrieve an event' },
    { id: 'list', title: 'List all events' },
    { id: 'types', title: 'Types of events' },
  ],
};

export const EVENTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Event object',
    description:
      'Events allow you to track and react to activity in your Zoneless integration. When the state of another API resource changes, Zoneless creates an Event object that contains all the relevant information associated with that action, including the affected API resource.',
    stripeDocsUrl: 'https://docs.stripe.com/api/events',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/events/:id',
        pageId: 'retrieve',
        title: 'Retrieve an event',
      },
      {
        method: 'GET',
        path: '/v1/events',
        pageId: 'list',
        title: 'List all events',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Event retention: ',
            text: 'You can access events through the API for 30 days.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'For example, a successful payout triggers a <code>payout.paid</code> event, which contains the <a href="/payouts/object">Payout</a> in the event\'s <code>data</code> property. Some actions trigger multiple events.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Configure a <a href="/webhook-endpoints/object">webhook endpoint</a> in your platform to listen for events that represent actions your integration needs to respond to. You can also retrieve individual events or a list of events from the API.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'id',
                type: 'string',
                description:
                  'Unique identifier for the object. Zoneless event IDs are prefixed with <code>evt_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value. Always <code>event</code>.",
              },
              {
                name: 'account',
                type: 'string',
                description: 'The connected account that originates the event.',
                nullable: true,
              },
              {
                name: 'api_version',
                type: 'string',
                description:
                  'The API version used to render <code>data</code> when the event was created.',
                nullable: true,
              },
              {
                name: 'context',
                type: 'string',
                description:
                  'Authentication context needed to fetch the event or related object.',
                nullable: true,
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'data',
                type: 'object',
                description:
                  'Object containing data associated with the event.',
                children: [
                  {
                    name: 'object',
                    type: 'object',
                    description:
                      'Object containing the API resource relevant to the event. For example, an <code>account.updated</code> event contains a full <a href="/accounts/object">Account object</a>.',
                  },
                  {
                    name: 'previous_attributes',
                    type: 'object',
                    description:
                      'Object containing the names of the updated attributes and their values prior to the event. Only included in events of type <code>*.updated</code>. If an array attribute has any updated elements, this object contains the entire array.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'Has the value <code>true</code> if the object exists in live mode or the value <code>false</code> if the object exists in test mode.',
              },
              {
                name: 'pending_webhooks',
                type: 'integer',
                description:
                  "Number of webhooks that haven't been successfully delivered (for example, to return a 2xx response) to the URLs you specify.",
              },
              {
                name: 'request',
                type: 'object',
                description:
                  'Information on the API request that triggers the event.',
                nullable: true,
                children: [
                  {
                    name: 'id',
                    type: 'string',
                    description:
                      'ID of the API request that caused the event. If null, the event was automatic (e.g., a scheduled payout).',
                    nullable: true,
                  },
                  {
                    name: 'idempotency_key',
                    type: 'string',
                    description:
                      'The idempotency key transmitted during the request, if any.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'type',
                type: 'string',
                description:
                  'Description of the event (for example, <code>account.updated</code> or <code>payout.paid</code>). See the <a href="/events/types">types of events</a>.',
              },
            ],
            moreAttributes: [
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE EVENT OBJECT',
            code: '{\n  "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n  "object": "event",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "api_version": null,\n  "context": null,\n  "created": 1704067200,\n  "data": {\n    "object": {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    "previous_attributes": null\n  },\n  "livemode": true,\n  "pending_webhooks": 1,\n  "request": {\n    "id": "req_z_abc123",\n    "idempotency_key": null\n  },\n  "type": "payout.paid",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve an event',
    description:
      'Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.',
    stripeDocsUrl: 'https://docs.stripe.com/api/events/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/events/:id' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an <code>Event</code> object if a valid identifier was provided. All events share a common structure. The only property that differs is <code>data</code>.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'In each case, <code>data</code> has an attribute called <code>object</code>, and its value is the same as retrieving that object directly from the API. For example, a <code>payout.paid</code> event has the same information as retrieving the payout would.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Where the attributes of an object have changed, <code>data</code> also contains a dictionary called <code>previous_attributes</code> with the values they had before.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/events/:id' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/events/evt_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst event = await zoneless.events.retrieve('evt_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nevent = client.v1.events.retrieve("evt_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$event = $zoneless->events->retrieve('evt_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n  "object": "event",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "api_version": null,\n  "context": null,\n  "created": 1704067200,\n  "data": {\n    "object": {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    "previous_attributes": null\n  },\n  "livemode": true,\n  "pending_webhooks": 1,\n  "request": {\n    "id": "req_z_abc123",\n    "idempotency_key": null\n  },\n  "type": "payout.paid",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all events',
    description:
      'Lists events, going back up to 30 days. Platforms receive events for themselves and all their connected accounts.',
    stripeDocsUrl: 'https://docs.stripe.com/api/events/list',
    endpoints: [{ method: 'GET', path: '/v1/events' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return events that were created during the given date interval.',
                children: [
                  {
                    name: 'gt',
                    type: 'integer',
                    description: 'Minimum value to filter by (exclusive).',
                  },
                  {
                    name: 'gte',
                    type: 'integer',
                    description: 'Minimum value to filter by (inclusive).',
                  },
                  {
                    name: 'lt',
                    type: 'integer',
                    description: 'Maximum value to filter by (exclusive).',
                  },
                  {
                    name: 'lte',
                    type: 'integer',
                    description: 'Maximum value to filter by (inclusive).',
                  },
                ],
              },
              {
                name: 'ending_before',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>ending_before</code> is an object ID that defines your place in the list. If a list request returns 100 objects starting with <code>obj_bar</code>, pass <code>ending_before=obj_bar</code> to fetch the previous page.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
              {
                name: 'related_object',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Only return the events for this object, for example the events of one payment intent. Events match when their <code>data.object.id</code> is this ID.',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'type',
                type: 'string',
                description:
                  'A specific event name, or a group of events using <code>*</code> as a wildcard. For example, <code>account.*</code> returns all account events.',
              },
              {
                name: 'types',
                type: 'array of strings',
                description:
                  'An array of up to 20 specific event names. You may pass either <code>type</code> or <code>types</code>, but not both.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> events, starting after event <code>starting_after</code>. Each entry in the array is a separate <code>Event</code> object. If no more events are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/events' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/events?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst events = await zoneless.events.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nevents = client.v1.events.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$events = $zoneless->events->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/events",\n  "has_more": false,\n  "data": [\n    {\n      "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n      "object": "event",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "api_version": null,\n      "context": null,\n      "created": 1704067200,\n      "data": {\n        "object": {\n          "id": "po_z_1Nv0FGQ9RKHgCVdK",\n          "object": "payout",\n          "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n          "amount": 110000,\n          "arrival_date": 1704067200,\n          "automatic": false,\n          "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n          "created": 1704067200,\n          "currency": "usdc",\n          "description": "Weekly seller payout",\n          "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n          "failure_balance_transaction": null,\n          "failure_code": null,\n          "failure_message": null,\n          "livemode": true,\n          "metadata": {\n            "network": "solana-mainnet",\n            "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n            "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n            "gas_fee": 0,\n            "gas_fee_currency": "sol"\n          },\n          "method": "instant",\n          "source_type": "wallet",\n          "statement_descriptor": null,\n          "status": "paid",\n          "type": "wallet",\n          "platform_account": "acct_z_Platform123abc"\n        },\n        "previous_attributes": null\n      },\n      "livemode": true,\n      "pending_webhooks": 1,\n      "request": {\n        "id": "req_z_abc123",\n        "idempotency_key": null\n      },\n      "type": "payout.paid",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'types',
    title: 'Types of events',
    description:
      'This is a list of all the event types currently supported by Zoneless. Events use the resource.event naming convention.',
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Event types' },
          {
            type: 'attributes',
            title: 'Event types',
            attributes: [
              {
                name: 'account.created',
                type: 'Account',
                description:
                  '<strong>Zoneless extension:</strong> Occurs whenever a connected account is created. <code>data.object</code> is an <a href="/accounts/object">Account</a>.',
              },
              {
                name: 'account.updated',
                type: 'Account',
                description:
                  'Occurs whenever an account status or property has changed. <code>data.object</code> is an <a href="/accounts/object">Account</a>.',
              },
              {
                name: 'api_key.created',
                type: 'ApiKey',
                description:
                  '<strong>Zoneless extension:</strong> Occurs whenever a new API key is created for the platform.',
              },
              {
                name: 'api_key.updated',
                type: 'ApiKey',
                description:
                  '<strong>Zoneless extension:</strong> Occurs whenever an API key is updated (e.g., name changed or rolled).',
              },
              {
                name: 'api_key.deleted',
                type: 'ApiKey',
                description:
                  '<strong>Zoneless extension:</strong> Occurs whenever an API key is deleted.',
              },
              {
                name: 'balance.available',
                type: 'Balance',
                description:
                  'Occurs whenever funds are added to the available balance of your platform or of a connected account, such as when a payment is made, a transfer arrives or a payout is cancelled. It is not sent when funds leave a balance. <code>data.object</code> is a <a href="/balance/object">Balance</a>.',
              },
              {
                name: 'charge.captured',
                type: 'Charge',
                description:
                  'Occurs whenever a previously uncaptured charge is captured. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.expired',
                type: 'Charge',
                description:
                  'Occurs whenever an uncaptured charge expires. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.failed',
                type: 'Charge',
                description:
                  'Occurs whenever a failed charge attempt occurs. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.pending',
                type: 'Charge',
                description:
                  'Occurs whenever a pending charge is created. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.refund.updated',
                type: 'Refund',
                description:
                  'Occurs whenever a refund of a charge is updated, which includes when it succeeds, fails or is canceled. <code>data.object</code> is a <a href="/refunds/object">Refund</a>.',
              },
              {
                name: 'charge.refunded',
                type: 'Charge',
                description:
                  'Occurs whenever a charge is refunded, including partial refunds. It is sent when the refund is created. Listen to <code>refund.updated</code> to know when the refund has succeeded. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.succeeded',
                type: 'Charge',
                description:
                  'Occurs whenever a charge is successful. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'charge.updated',
                type: 'Charge',
                description:
                  'Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture. <code>data.object</code> is a <a href="/charges/object">Charge</a>.',
              },
              {
                name: 'checkout.session.async_payment_failed',
                type: 'Checkout Session',
                description:
                  'Occurs when a Checkout Session\'s payment attempt fails. <code>data.object</code> is a <a href="/checkout-sessions/object">Checkout Session</a>.',
              },
              {
                name: 'checkout.session.async_payment_succeeded',
                type: 'Checkout Session',
                description:
                  'Occurs when a Checkout Session\'s payment attempt succeeds. <code>data.object</code> is a <a href="/checkout-sessions/object">Checkout Session</a>.',
              },
              {
                name: 'checkout.session.completed',
                type: 'Checkout Session',
                description:
                  'Occurs when a Checkout Session has been successfully completed. <code>data.object</code> is a <a href="/checkout-sessions/object">Checkout Session</a>.',
              },
              {
                name: 'checkout.session.expired',
                type: 'Checkout Session',
                description:
                  'Occurs when a Checkout Session is expired. <code>data.object</code> is a <a href="/checkout-sessions/object">Checkout Session</a>.',
              },
              {
                name: 'coupon.created',
                type: 'Coupon',
                description:
                  'Occurs whenever a coupon is created. <code>data.object</code> is a <a href="/coupons/object">Coupon</a>.',
              },
              {
                name: 'coupon.deleted',
                type: 'Coupon',
                description:
                  'Occurs whenever a coupon is deleted. <code>data.object</code> is a <a href="/coupons/object">Coupon</a>.',
              },
              {
                name: 'coupon.updated',
                type: 'Coupon',
                description:
                  'Occurs whenever a coupon is updated, and when it has been redeemed as often as it can be and so is no longer valid. <code>data.object</code> is a <a href="/coupons/object">Coupon</a>.',
              },
              {
                name: 'customer.created',
                type: 'Customer',
                description:
                  'Occurs whenever a new customer is created. <code>data.object</code> is a <a href="/customers/object">Customer</a>.',
              },
              {
                name: 'customer.updated',
                type: 'Customer',
                description:
                  'Occurs whenever any property of a customer changes. <code>data.object</code> is a <a href="/customers/object">Customer</a>.',
              },
              {
                name: 'customer.deleted',
                type: 'Customer',
                description:
                  'Occurs whenever a customer is deleted. <code>data.object</code> is a <a href="/customers/object">Customer</a>.',
              },
              {
                name: 'customer.subscription.created',
                type: 'Subscription',
                description:
                  'Occurs whenever a customer is signed up for a new subscription. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.deleted',
                type: 'Subscription',
                description:
                  'Occurs whenever a customer\'s subscription ends. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.paused',
                type: 'Subscription',
                description:
                  'Occurs whenever a subscription\'s status becomes <code>paused</code> when a trial ends without a payment method. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.pending_update_applied',
                type: 'Subscription',
                description:
                  'Occurs whenever a pending update is applied to a subscription after the latest invoice is paid. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.pending_update_expired',
                type: 'Subscription',
                description:
                  'Occurs whenever a pending update expires before it can be applied. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.resumed',
                type: 'Subscription',
                description:
                  'Occurs whenever a paused subscription is resumed and becomes <code>active</code> again. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.trial_will_end',
                type: 'Subscription',
                description:
                  'Occurs three days before a subscription\'s trial period is scheduled to end, if the subscription has a trial period. <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.subscription.updated',
                type: 'Subscription',
                description:
                  'Occurs whenever a subscription changes (for example, switching from one price to another, or changing the status from trial to active). <code>data.object</code> is a <a href="/subscriptions/object">Subscription</a>.',
              },
              {
                name: 'customer.tax_id.created',
                type: 'Tax ID',
                description:
                  'Occurs whenever a tax ID is added to a customer, which includes each one a customer is created with. <code>data.object</code> is a <a href="/tax-ids/object">Tax ID</a>.',
              },
              {
                name: 'customer.tax_id.deleted',
                type: 'Tax ID',
                description:
                  'Occurs whenever a tax ID is deleted from a customer. It is not sent when the customer is deleted. <code>data.object</code> is a <a href="/tax-ids/object">Tax ID</a>.',
              },
              {
                name: 'customer.tax_id.updated',
                type: 'Tax ID',
                description:
                  'Occurs whenever the verification of a customer\'s tax ID changes. Zoneless does not look tax IDs up in a government register, so it does not send this event. <code>data.object</code> is a <a href="/tax-ids/object">Tax ID</a>.',
              },
              {
                name: 'external_account.created',
                type: 'External Wallet',
                description:
                  'Occurs whenever an external wallet is created (a Solana wallet address added to receive USDC payouts). <code>data.object</code> is an <a href="/external-wallets/object">External Wallet</a>.',
              },
              {
                name: 'external_account.updated',
                type: 'External Wallet',
                description:
                  'Occurs whenever an external wallet is updated. <code>data.object</code> is an <a href="/external-wallets/object">External Wallet</a>.',
              },
              {
                name: 'external_account.deleted',
                type: 'External Wallet',
                description:
                  'Occurs whenever an external wallet is deleted. <code>data.object</code> is an <a href="/external-wallets/object">External Wallet</a>.',
              },
              {
                name: 'identity.verification_session.created',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session is created. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'identity.verification_session.processing',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session transitions to <code>processing</code>, once the seller submits their documents or moves through the flow. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'identity.verification_session.requires_input',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session transitions to <code>requires_input</code>, when the seller needs to provide more information or try again. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'identity.verification_session.verified',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session transitions to <code>verified</code>, once the check passes. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'identity.verification_session.canceled',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session is canceled. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'identity.verification_session.redacted',
                type: 'VerificationSession',
                description:
                  'Occurs whenever a verification session is redacted. <code>data.object</code> is a <a href="/identity-verification-sessions/object">VerificationSession</a>.',
              },
              {
                name: 'invoice.created',
                type: 'Invoice',
                description:
                  'Occurs whenever a new invoice is created. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.deleted',
                type: 'Invoice',
                description:
                  'Occurs whenever a draft invoice is deleted. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.finalized',
                type: 'Invoice',
                description:
                  'Occurs whenever a draft invoice is finalized and updated to be an open invoice. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.marked_uncollectible',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice is marked uncollectible. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.paid',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.payment_failed',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice payment attempt fails, for example due to insufficient USDC or a missing payment method. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.payment_succeeded',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice payment attempt succeeds. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.updated',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice changes (for example, the invoice amount). <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoice.voided',
                type: 'Invoice',
                description:
                  'Occurs whenever an invoice is voided. <code>data.object</code> is an <a href="/invoices/object">Invoice</a>.',
              },
              {
                name: 'invoiceitem.created',
                type: 'Invoice Item',
                description:
                  'Occurs whenever an invoice item is created. <code>data.object</code> is an <a href="/invoiceitems/object">Invoice Item</a>.',
              },
              {
                name: 'invoiceitem.deleted',
                type: 'Invoice Item',
                description:
                  'Occurs whenever an invoice item is deleted. <code>data.object</code> is an <a href="/invoiceitems/object">Invoice Item</a>.',
              },
              {
                name: 'payment_intent.created',
                type: 'PaymentIntent',
                description:
                  'Occurs when a new PaymentIntent is created. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.updated',
                type: 'PaymentIntent',
                description:
                  '<strong>Zoneless extension:</strong> Occurs when a PaymentIntent is updated. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.canceled',
                type: 'PaymentIntent',
                description:
                  'Occurs when a PaymentIntent is canceled. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.payment_failed',
                type: 'PaymentIntent',
                description:
                  'Occurs when a PaymentIntent has failed the attempt to create a payment. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.processing',
                type: 'PaymentIntent',
                description:
                  'Occurs when a PaymentIntent has started processing. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.requires_action',
                type: 'PaymentIntent',
                description:
                  'Occurs when a PaymentIntent transitions to <code>requires_action</code>. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_intent.succeeded',
                type: 'PaymentIntent',
                description:
                  'Occurs when a PaymentIntent has successfully completed payment. <code>data.object</code> is a <a href="/payment-intents/object">PaymentIntent</a>.',
              },
              {
                name: 'payment_link.created',
                type: 'Payment Link',
                description:
                  'Occurs whenever a payment link is created. <code>data.object</code> is a <a href="/payment-links/object">Payment Link</a>.',
              },
              {
                name: 'payment_link.updated',
                type: 'Payment Link',
                description:
                  'Occurs whenever a payment link is updated. <code>data.object</code> is a <a href="/payment-links/object">Payment Link</a>.',
              },
              {
                name: 'payout.created',
                type: 'Payout',
                description:
                  'Occurs whenever a payout is created. <code>data.object</code> is a <a href="/payouts/object">Payout</a>.',
              },
              {
                name: 'payout.updated',
                type: 'Payout',
                description:
                  'Occurs whenever a payout is updated. <code>data.object</code> is a <a href="/payouts/object">Payout</a>.',
              },
              {
                name: 'payout.paid',
                type: 'Payout',
                description:
                  'Occurs whenever a payout is expected to be available in the destination wallet. The USDC has been sent on-chain to the connected account\'s Solana wallet. <code>data.object</code> is a <a href="/payouts/object">Payout</a>.',
              },
              {
                name: 'payout.failed',
                type: 'Payout',
                description:
                  'Occurs whenever a payout attempt fails. This can happen if the destination wallet is invalid or if there\'s an on-chain error. <code>data.object</code> is a <a href="/payouts/object">Payout</a>.',
              },
              {
                name: 'payout.canceled',
                type: 'Payout',
                description:
                  'Occurs whenever a payout is canceled. <code>data.object</code> is a <a href="/payouts/object">Payout</a>.',
              },
              {
                name: 'person.created',
                type: 'Person',
                description:
                  'Occurs whenever a person associated with an account is created. <code>data.object</code> is a <a href="/persons/object">Person</a>.',
              },
              {
                name: 'person.updated',
                type: 'Person',
                description:
                  'Occurs whenever a person associated with an account is updated. <code>data.object</code> is a <a href="/persons/object">Person</a>.',
              },
              {
                name: 'person.deleted',
                type: 'Person',
                description:
                  'Occurs whenever a person associated with an account is deleted. <code>data.object</code> is a <a href="/persons/object">Person</a>.',
              },
              {
                name: 'product.created',
                type: 'Product',
                description:
                  'Occurs whenever a product is created. <code>data.object</code> is a <a href="/products/object">Product</a>.',
              },
              {
                name: 'product.updated',
                type: 'Product',
                description:
                  'Occurs whenever a product is updated. <code>data.object</code> is a <a href="/products/object">Product</a>.',
              },
              {
                name: 'product.deleted',
                type: 'Product',
                description:
                  'Occurs whenever a product is deleted. <code>data.object</code> is a <a href="/products/object">Product</a>.',
              },
              {
                name: 'price.created',
                type: 'Price',
                description:
                  'Occurs whenever a price is created. <code>data.object</code> is a <a href="/prices/object">Price</a>.',
              },
              {
                name: 'price.updated',
                type: 'Price',
                description:
                  'Occurs whenever a price is updated. <code>data.object</code> is a <a href="/prices/object">Price</a>.',
              },
              {
                name: 'price.deleted',
                type: 'Price',
                description:
                  'Occurs whenever a price is deleted. <code>data.object</code> is a <a href="/prices/object">Price</a>.',
              },
              {
                name: 'promotion_code.created',
                type: 'Promotion Code',
                description:
                  'Occurs whenever a promotion code is created. <code>data.object</code> is a <a href="/promotion-codes/object">Promotion Code</a>.',
              },
              {
                name: 'promotion_code.updated',
                type: 'Promotion Code',
                description:
                  'Occurs whenever a promotion code is updated, and when it can no longer be used because it, or its coupon, has been used as often as it can be. <code>data.object</code> is a <a href="/promotion-codes/object">Promotion Code</a>.',
              },
              {
                name: 'refund.created',
                type: 'Refund',
                description:
                  'Occurs whenever a refund is created. <code>data.object</code> is a <a href="/refunds/object">Refund</a>.',
              },
              {
                name: 'refund.failed',
                type: 'Refund',
                description:
                  'Occurs whenever the transaction of a refund does not go through. The amount is back on your available balance. <code>data.object</code> is a <a href="/refunds/object">Refund</a>.',
              },
              {
                name: 'refund.updated',
                type: 'Refund',
                description:
                  'Occurs whenever a refund is updated, which includes when it is sent, succeeds or is canceled. <code>data.object</code> is a <a href="/refunds/object">Refund</a>.',
              },
              {
                name: 'topup.created',
                type: 'Top-up',
                description:
                  'Occurs whenever a top-up is created. Top-ups add USDC to your platform balance by sending USDC to your platform\'s Solana wallet. <code>data.object</code> is a <a href="/topups/object">Top-up</a>.',
              },
              {
                name: 'topup.canceled',
                type: 'Top-up',
                description:
                  'Occurs whenever a top-up is canceled. <code>data.object</code> is a <a href="/topups/object">Top-up</a>.',
              },
              {
                name: 'topup.failed',
                type: 'Top-up',
                description:
                  'Occurs whenever a top-up fails. <code>data.object</code> is a <a href="/topups/object">Top-up</a>.',
              },
              {
                name: 'topup.reversed',
                type: 'Top-up',
                description:
                  'Occurs whenever a top-up is reversed. <code>data.object</code> is a <a href="/topups/object">Top-up</a>.',
              },
              {
                name: 'topup.succeeded',
                type: 'Top-up',
                description:
                  'Occurs whenever a top-up succeeds and the USDC is available in your platform balance. <code>data.object</code> is a <a href="/topups/object">Top-up</a>.',
              },
              {
                name: 'transfer.created',
                type: 'Transfer',
                description:
                  'Occurs whenever a transfer is created. Transfers move funds from your platform balance to a connected account\'s balance. <code>data.object</code> is a <a href="/transfers/object">Transfer</a>.',
              },
              {
                name: 'transfer.updated',
                type: 'Transfer',
                description:
                  'Occurs whenever a transfer\'s description or metadata is updated. <code>data.object</code> is a <a href="/transfers/object">Transfer</a>.',
              },
              {
                name: 'transfer.reversed',
                type: 'Transfer',
                description:
                  'Occurs whenever a transfer is reversed, in whole or in part. <code>data.object</code> is a <a href="/transfers/object">Transfer</a>.',
              },
            ],
          },
        ],
      },
    ],
  },
];
