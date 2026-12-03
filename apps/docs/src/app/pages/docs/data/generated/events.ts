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
            code: '{\n  "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n  "object": "event",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "api_version": null,\n  "context": null,\n  "created": 1704067200,\n  "data": {\n    "object": {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    "previous_attributes": null\n  },\n  "livemode": true,\n  "pending_webhooks": 1,\n  "request": {\n    "id": "req_z_abc123",\n    "idempotency_key": null\n  },\n  "type": "payout.paid",\n  "platform_account": "acct_z_Platform123abc"\n}',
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
          { type: 'paragraph', text: 'No parameters.' },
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
                code: 'from zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nevent = client.v1.events.retrieve("evt_z_1Nv0FGQ9RKHgCVdK")',
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n  "object": "event",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "api_version": null,\n  "context": null,\n  "created": 1704067200,\n  "data": {\n    "object": {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    "previous_attributes": null\n  },\n  "livemode": true,\n  "pending_webhooks": 1,\n  "request": {\n    "id": "req_z_abc123",\n    "idempotency_key": null\n  },\n  "type": "payout.paid",\n  "platform_account": "acct_z_Platform123abc"\n}',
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
                type: 'object',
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
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst events = await zoneless.events.list({ limit: 3 });",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'from zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nevents = client.v1.events.list({"limit": 3})',
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/events",\n  "has_more": false,\n  "data": [\n    {\n      "id": "evt_z_1Nv0FGQ9RKHgCVdK",\n      "object": "event",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "api_version": null,\n      "context": null,\n      "created": 1704067200,\n      "data": {\n        "object": {\n          "id": "po_z_1Nv0FGQ9RKHgCVdK",\n          "object": "payout",\n          "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n          "amount": 110000,\n          "arrival_date": 1704067200,\n          "automatic": false,\n          "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n          "created": 1704067200,\n          "currency": "usdc",\n          "description": "Weekly seller payout",\n          "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n          "failure_code": null,\n          "failure_message": null,\n          "livemode": true,\n          "metadata": {\n            "network": "solana-mainnet",\n            "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n            "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n            "gas_fee": 0,\n            "gas_fee_currency": "sol"\n          },\n          "method": "instant",\n          "source_type": "wallet",\n          "statement_descriptor": null,\n          "status": "paid",\n          "type": "wallet",\n          "platform_account": "acct_z_Platform123abc"\n        },\n        "previous_attributes": null\n      },\n      "livemode": true,\n      "pending_webhooks": 1,\n      "request": {\n        "id": "req_z_abc123",\n        "idempotency_key": null\n      },\n      "type": "payout.paid",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
