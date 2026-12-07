// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const WEBHOOK_ENDPOINTS_SUBSECTION: DocSubSection = {
  id: 'webhook-endpoints',
  title: 'Webhook Endpoints',
  children: [
    { id: 'object', title: 'The Webhook Endpoint object' },
    { id: 'create', title: 'Create a webhook endpoint' },
    { id: 'update', title: 'Update a webhook endpoint' },
    { id: 'retrieve', title: 'Retrieve a webhook endpoint' },
    { id: 'list', title: 'List all webhook endpoints' },
    { id: 'delete', title: 'Delete a webhook endpoint' },
  ],
};

export const WEBHOOK_ENDPOINTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Webhook Endpoint object',
    description:
      'You can configure webhook endpoints via the API to be notified about events that happen in your Zoneless platform. When an event occurs (such as a payout completing or an account being updated), Zoneless sends a signed POST request to your configured URL with the event data.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/webhook_endpoints',
        pageId: 'create',
        title: 'Create a webhook endpoint',
      },
      {
        method: 'POST',
        path: '/v1/webhook_endpoints/:webhook_endpoint',
        pageId: 'update',
        title: 'Update a webhook endpoint',
      },
      {
        method: 'GET',
        path: '/v1/webhook_endpoints/:webhook_endpoint',
        pageId: 'retrieve',
        title: 'Retrieve a webhook endpoint',
      },
      {
        method: 'GET',
        path: '/v1/webhook_endpoints',
        pageId: 'list',
        title: 'List all webhook endpoints',
      },
      {
        method: 'DELETE',
        path: '/v1/webhook_endpoints/:webhook_endpoint',
        pageId: 'delete',
        title: 'Delete a webhook endpoint',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Delivery status: ',
            text: 'A delivery that does not receive a <code>2xx</code> response is recorded as failed. Use <code>event.id</code> for idempotent processing and the Events API when reconciling application state.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Each webhook endpoint can subscribe to specific event types, or use <code>[\'*\']</code> to receive all events. The webhook payload contains the full <a href="/events/object">Event object</a> including the affected resource.',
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
                  'Unique identifier for the object. Zoneless webhook endpoint IDs are prefixed with <code>we_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value. Always <code>webhook_endpoint</code>.",
              },
              {
                name: 'api_version',
                type: 'string',
                description:
                  'The API version events are rendered as for this webhook endpoint.',
                nullable: true,
              },
              {
                name: 'application',
                type: 'string',
                description:
                  'The ID of the associated Connect application. Currently always <code>null</code> as OAuth applications are not yet supported.',
                nullable: true,
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An optional description of what the webhook is used for.',
                nullable: true,
              },
              {
                name: 'enabled_events',
                type: 'array of strings',
                description:
                  "The list of events to enable for this endpoint. <code>['*']</code> indicates that all events are enabled.",
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'Has the value <code>true</code> if the object exists in live mode or the value <code>false</code> if the object exists in test mode.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'secret',
                type: 'string',
                description:
                  'The endpoint\'s secret, used to generate webhook signatures. <strong>Only returned at creation.</strong> See <a href="/webhooks">Webhooks</a> for information on verifying webhook signatures.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the webhook.',
                enumValues: [
                  {
                    value: 'disabled',
                    description:
                      'The webhook endpoint is disabled and will not receive events.',
                  },
                  {
                    value: 'enabled',
                    description:
                      'The webhook endpoint is active and will receive events.',
                  },
                ],
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL of the webhook endpoint. Must use HTTPS in production.',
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
            title: 'THE WEBHOOK ENDPOINT OBJECT',
            code: '{\n  "id": "we_z_1Mr5jULkdIwHu7ix",\n  "object": "webhook_endpoint",\n  "api_version": null,\n  "application": null,\n  "created": 1704067200,\n  "description": "Webhook for payout notifications",\n  "enabled_events": [\n    "payout.paid",\n    "payout.failed"\n  ],\n  "livemode": true,\n  "metadata": {},\n  "status": "enabled",\n  "url": "https://example.com/my/webhook/endpoint",\n  "platform_account": "acct_z_Platform123abc",\n  "secret": "whsec_z_wRNftLajMZNeslQOP6vEPm4iVx5NlZ6z"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a webhook endpoint',
    description:
      "Creates a webhook endpoint. When events matching <code>enabled_events</code> occur, a POST request is sent to the endpoint's <code>url</code>. The <code>secret</code> is only returned in this response; store it securely to verify webhook signatures.",
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/create',
    endpoints: [{ method: 'POST', path: '/v1/webhook_endpoints' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Save your secret: ',
            text: 'The <code>secret</code> field is only returned when the webhook endpoint is created. Store it securely. You need it to verify webhook signatures.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'enabled_events',
                type: 'array of strings',
                description:
                  'The list of events to enable for this endpoint. Specify <code>[\'*\']</code> to enable all events. See the <a href="/events/types">types of events</a>.',
                required: true,
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL of the webhook endpoint. Must use HTTPS in production; HTTP is allowed in test mode for local development.',
                required: true,
              },
            ],
            moreAttributes: [
              {
                name: 'api_version',
                type: 'string',
                description: 'The API version that events are rendered with.',
              },
              {
                name: 'connect',
                type: 'boolean',
                description:
                  'Accepted for compatibility and ignored. Every webhook endpoint receives the events of your platform and of its connected accounts.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An optional description of what the webhook is used for. Maximum 500 characters.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the webhook endpoint object with the <code>secret</code> field populated.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/webhook_endpoints' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/webhook_endpoints \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "enabled_events": [\n      "payout.paid",\n      "payout.failed"\n    ],\n    "url": "https://example.com/my/webhook/endpoint"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst webhookEndpoint = await zoneless.webhookEndpoints.create({\n  enabled_events: ['payout.paid', 'payout.failed'],\n  url: 'https://example.com/my/webhook/endpoint',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nwebhook_endpoint = client.v1.webhook_endpoints.create({\n  "enabled_events": ["payout.paid", "payout.failed"],\n  "url": "https://example.com/my/webhook/endpoint",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$webhookEndpoint = $zoneless->webhookEndpoints->create([\n  'enabled_events' => [\n    'payout.paid',\n    'payout.failed',\n  ],\n  'url' => 'https://example.com/my/webhook/endpoint',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "we_z_1Mr5jULkdIwHu7ix",\n  "object": "webhook_endpoint",\n  "api_version": null,\n  "application": null,\n  "created": 1704067200,\n  "description": "Webhook for payout notifications",\n  "enabled_events": [\n    "payout.paid",\n    "payout.failed"\n  ],\n  "livemode": true,\n  "metadata": {},\n  "status": "enabled",\n  "url": "https://example.com/my/webhook/endpoint",\n  "platform_account": "acct_z_Platform123abc",\n  "secret": "whsec_z_wRNftLajMZNeslQOP6vEPm4iVx5NlZ6z"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a webhook endpoint',
    description:
      'Updates the webhook endpoint. You may edit the <code>url</code>, the list of <code>enabled_events</code>, and the status of your endpoint. At least one parameter must be provided.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/update',
    endpoints: [
      { method: 'POST', path: '/v1/webhook_endpoints/:webhook_endpoint' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'description',
                type: 'string',
                description:
                  'An optional description of what the webhook is used for.',
                nullable: true,
              },
              {
                name: 'disabled',
                type: 'boolean',
                description:
                  'Disable the webhook endpoint if set to <code>true</code>.',
              },
              {
                name: 'enabled_events',
                type: 'array of strings',
                description:
                  'The list of events to enable for this endpoint. Specify <code>[\'*\']</code> to enable all events. See the <a href="/events/types">types of events</a>.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'url',
                type: 'string',
                description: 'The URL of the webhook endpoint.',
              },
            ],
            moreAttributes: [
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
            text: 'Returns the updated webhook endpoint object if successful. Otherwise, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/webhook_endpoints/:webhook_endpoint',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/webhook_endpoints/we_z_1Mr5jULkdIwHu7ix \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "enabled_events": [\n      "payout.paid",\n      "payout.failed",\n      "payout.created"\n    ],\n    "url": "https://example.com/new_endpoint"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst webhookEndpoint = await zoneless.webhookEndpoints.update(\n  'we_z_1Mr5jULkdIwHu7ix',\n  {\n    enabled_events: ['payout.paid', 'payout.failed', 'payout.created'],\n    url: 'https://example.com/new_endpoint',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nwebhook_endpoint = client.v1.webhook_endpoints.update(\n  "we_z_1Mr5jULkdIwHu7ix",\n  {\n    "enabled_events": ["payout.paid", "payout.failed", "payout.created"],\n    "url": "https://example.com/new_endpoint",\n  },\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$webhookEndpoint = $zoneless->webhookEndpoints->update(\n  'we_z_1Mr5jULkdIwHu7ix',\n  [\n    'enabled_events' => [\n      'payout.paid',\n      'payout.failed',\n      'payout.created',\n    ],\n    'url' => 'https://example.com/new_endpoint',\n  ]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "we_z_1Mr5jULkdIwHu7ix",\n  "object": "webhook_endpoint",\n  "api_version": null,\n  "application": null,\n  "created": 1704067200,\n  "description": "Webhook for payout notifications",\n  "enabled_events": [\n    "payout.paid",\n    "payout.failed",\n    "payout.created"\n  ],\n  "livemode": true,\n  "metadata": {},\n  "status": "enabled",\n  "url": "https://example.com/new_endpoint",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a webhook endpoint',
    description: 'Retrieves the webhook endpoint with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/webhook_endpoints/:webhook_endpoint' },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Note: ',
            text: 'The <code>secret</code> is only returned once, when the webhook endpoint is created. Every later response leaves it out.',
            html: true,
          },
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
            text: 'Returns a webhook endpoint if a valid webhook endpoint ID was provided. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/webhook_endpoints/:webhook_endpoint',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/webhook_endpoints/we_z_1Mr5jULkdIwHu7ix \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst webhookEndpoint = await zoneless.webhookEndpoints.retrieve(\n  'we_z_1Mr5jULkdIwHu7ix'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nwebhook_endpoint = client.v1.webhook_endpoints.retrieve("we_z_1Mr5jULkdIwHu7ix")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$webhookEndpoint = $zoneless->webhookEndpoints->retrieve(\n  'we_z_1Mr5jULkdIwHu7ix'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "we_z_1Mr5jULkdIwHu7ix",\n  "object": "webhook_endpoint",\n  "api_version": null,\n  "application": null,\n  "created": 1704067200,\n  "description": "Webhook for payout notifications",\n  "enabled_events": [\n    "payout.paid",\n    "payout.failed"\n  ],\n  "livemode": true,\n  "metadata": {},\n  "status": "enabled",\n  "url": "https://example.com/my/webhook/endpoint",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all webhook endpoints',
    description: 'Returns a list of your webhook endpoints.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/list',
    endpoints: [{ method: 'GET', path: '/v1/webhook_endpoints' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [],
            moreAttributes: [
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
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> webhook endpoints, starting after webhook endpoint <code>starting_after</code>. Each entry in the array is a separate <code>Webhook Endpoint</code> object. If no more webhook endpoints are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/webhook_endpoints' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/webhook_endpoints?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst webhookEndpoints = await zoneless.webhookEndpoints.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nwebhook_endpoints = client.v1.webhook_endpoints.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$webhookEndpoints = $zoneless->webhookEndpoints->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/webhook_endpoints",\n  "has_more": false,\n  "data": [\n    {\n      "id": "we_z_1Mr5jULkdIwHu7ix",\n      "object": "webhook_endpoint",\n      "api_version": null,\n      "application": null,\n      "created": 1704067200,\n      "description": "Webhook for payout notifications",\n      "enabled_events": [\n        "payout.paid",\n        "payout.failed"\n      ],\n      "livemode": true,\n      "metadata": {},\n      "status": "enabled",\n      "url": "https://example.com/my/webhook/endpoint",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a webhook endpoint',
    description:
      'Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/delete',
    endpoints: [
      { method: 'DELETE', path: '/v1/webhook_endpoints/:webhook_endpoint' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: "An object with the deleted webhook endpoint's ID. Otherwise, this call raises an error, such as if the webhook endpoint has already been deleted.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/webhook_endpoints/:webhook_endpoint',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/webhook_endpoints/we_z_1Mr5jULkdIwHu7ix \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.webhookEndpoints.del('we_z_1Mr5jULkdIwHu7ix');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.webhook_endpoints.delete("we_z_1Mr5jULkdIwHu7ix")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->webhookEndpoints->delete('we_z_1Mr5jULkdIwHu7ix');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "we_z_1Mr5jULkdIwHu7ix",\n  "object": "webhook_endpoint",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
