// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const TRANSFERS_SUBSECTION: DocSubSection = {
  id: 'transfers',
  title: 'Transfers',
  children: [
    { id: 'object', title: 'The Transfer object' },
    { id: 'create', title: 'Create a transfer' },
    { id: 'update', title: 'Update a transfer' },
    { id: 'retrieve', title: 'Retrieve a transfer' },
    { id: 'list', title: 'List all transfers' },
  ],
};

export const TRANSFERS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Transfer object',
    description:
      'A Transfer object is created when you move funds between Zoneless accounts as part of Connect. Transfers allow platforms to send funds to their connected accounts.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfers',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/transfers',
        pageId: 'create',
        title: 'Create a transfer',
      },
      {
        method: 'POST',
        path: '/v1/transfers/:transfer',
        pageId: 'update',
        title: 'Update a transfer',
      },
      {
        method: 'GET',
        path: '/v1/transfers/:transfer',
        pageId: 'retrieve',
        title: 'Retrieve a transfer',
      },
      {
        method: 'GET',
        path: '/v1/transfers',
        pageId: 'list',
        title: 'List all transfers',
      },
    ],
    events: [
      {
        name: 'transfer.created',
        type: 'event',
        description:
          "Occurs whenever a transfer is created. Transfers move funds from your platform balance to a connected account's balance.",
      },
      {
        name: 'transfer.updated',
        type: 'event',
        description:
          "Occurs whenever a transfer's description or metadata is updated.",
      },
      {
        name: 'transfer.reversed',
        type: 'event',
        description: 'Occurs whenever a transfer is reversed.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: "Transfers move USDC from your platform's balance to a connected account's balance. The connected account can then receive payouts to their Solana wallet.",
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
                  'Unique identifier for the object. Zoneless transfer IDs are prefixed with <code>tr_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'amount',
                type: 'integer',
                description: 'Amount in cents to be transferred.',
              },
              {
                name: 'amount_reversed',
                type: 'integer',
                description:
                  'Amount in cents reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).',
              },
              {
                name: 'balance_transaction',
                type: 'string',
                description:
                  'Balance transaction that describes the impact of this transfer on your account balance.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time that this record of the transfer was first created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Three-letter ISO currency code, in lowercase. For Zoneless, this is typically <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless uses <code>usdc</code> instead of fiat currencies like <code>usd</code>. The amount is still specified in cents (1/100 of a USDC).',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'destination',
                type: 'string',
                description:
                  'ID of the connected account the transfer was sent to.',
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'destination_payment',
                type: 'string',
                description:
                  'The ID of the payment that the destination account received for the transfer.',
                nullable: true,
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
                name: 'reversals',
                type: 'object',
                description:
                  'A list of reversals that have been applied to the transfer.',
                enumNote:
                  '<strong>Note:</strong> Transfer reversals are not currently implemented in Zoneless. This field is included for API compatibility.',
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Always has the value <code>list</code>.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each reversal.',
                    children: [
                      {
                        name: 'id',
                        type: 'string',
                        description: 'Unique identifier for the object.',
                      },
                      {
                        name: 'object',
                        type: 'string',
                        description: "String representing the object's type.",
                      },
                      {
                        name: 'amount',
                        type: 'integer',
                        description: 'Amount reversed, in cents.',
                      },
                      {
                        name: 'balance_transaction',
                        type: 'string',
                        description:
                          'Balance transaction that describes the impact on your account balance.',
                        nullable: true,
                      },
                      {
                        name: 'created',
                        type: 'timestamp',
                        description:
                          'Time at which the object was created. Measured in seconds since the Unix epoch.',
                      },
                      {
                        name: 'currency',
                        type: 'string',
                        description:
                          'Three-letter ISO currency code, in lowercase.',
                      },
                      {
                        name: 'destination_payment_refund',
                        type: 'string',
                        description:
                          'Linked payment refund for the transfer reversal.',
                        nullable: true,
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs for storing additional information.',
                      },
                      {
                        name: 'source_refund',
                        type: 'string',
                        description:
                          'ID of the refund responsible for the transfer reversal.',
                        nullable: true,
                      },
                      {
                        name: 'transfer',
                        type: 'string',
                        description: 'ID of the transfer that was reversed.',
                      },
                    ],
                  },
                  {
                    name: 'has_more',
                    type: 'boolean',
                    description:
                      'True if this list has another page of items after this one that can be fetched.',
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: 'The URL where this list can be accessed.',
                  },
                ],
              },
              {
                name: 'reversed',
                type: 'boolean',
                description:
                  'Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be <code>false</code>.',
              },
              {
                name: 'source_transaction',
                type: 'string',
                description:
                  'ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'source_type',
                type: 'enum',
                description: 'The source balance this transfer came from.',
                enumValues: [
                  'card',
                  'fpx',
                  'bank_account',
                  {
                    value: 'wallet',
                    description:
                      "Funds from the platform's USDC wallet balance. This is the only functional source type in Zoneless.",
                  },
                ],
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe supports <code>card</code>, <code>bank_account</code>, and <code>fpx</code> source types. Zoneless only uses <code>wallet</code> for USDC transfers. The other values are accepted by the API for migration compatibility but should not be used.',
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group. Useful for grouping transfers related to the same order or transaction.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The account ID that created/owns this transfer.',
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).",
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE TRANSFER OBJECT',
            code: '{\n  "id": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "object": "transfer",\n  "account": "acct_z_Platform123abc",\n  "amount": 40000,\n  "amount_reversed": 0,\n  "balance_transaction": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n  "destination_payment": "py_z_1MiN3gQ9PRzxEwkZWTPGNq9o",\n  "livemode": false,\n  "metadata": {},\n  "platform_account": "acct_z_Platform123abc",\n  "reversals": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals"\n  },\n  "reversed": false,\n  "source_transaction": null,\n  "source_type": "wallet",\n  "transfer_group": "ORDER_95"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a transfer',
    description:
      'Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error.',
    endpoints: [{ method: 'POST', path: '/v1/transfers' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Before you start: ',
            text: 'Ensure your platform has sufficient USDC balance. You can check your balance using the <a href="/balance/retrieve">Balance API</a>.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'amount',
                type: 'integer',
                description:
                  'A positive integer in cents representing how much to transfer.',
                required: true,
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Use <code>usdc</code>.',
                required: true,
              },
              {
                name: 'destination',
                type: 'string',
                description:
                  'The ID of a connected account. The destination account must belong to your platform.',
                required: true,
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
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
            moreAttributes: [
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'source_transaction',
                type: 'string',
                description:
                  'Transfers funds from a charge before they are added to your available balance. A pending balance transfers immediately, but the funds do not become available until the original charge becomes available.',
              },
              {
                name: 'source_type',
                type: 'enum',
                description:
                  "The source balance to use for this transfer. Defaults to <code>wallet</code>, the platform's USDC wallet balance.",
                enumValues: [
                  'bank_account',
                  'card',
                  'fpx',
                  {
                    value: 'wallet',
                    description: '<strong>Zoneless extension:</strong>',
                  },
                ],
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe supports <code>card</code>, <code>bank_account</code>, and <code>fpx</code>. Zoneless only uses <code>wallet</code>. The other values are accepted for migration compatibility but should not be used.',
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group. Useful for tracking transfers related to the same order.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Transfer</code> object if there were no initial errors with the transfer creation (e.g., insufficient funds).',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/transfers' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 40000,\n    "currency": "usdc",\n    "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n    "transfer_group": "ORDER_95"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transfer = await zoneless.transfers.create({\n  amount: 40000,\n  currency: 'usdc',\n  destination: 'acct_z_1MTfjCQ9PRzxEwkZ',\n  transfer_group: 'ORDER_95',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer = client.v1.transfers.create({\n  "amount": 40000,\n  "currency": "usdc",\n  "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n  "transfer_group": "ORDER_95",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transfer = $zoneless->transfers->create([\n  'amount' => 40000,\n  'currency' => 'usdc',\n  'destination' => 'acct_z_1MTfjCQ9PRzxEwkZ',\n  'transfer_group' => 'ORDER_95',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "object": "transfer",\n  "account": "acct_z_Platform123abc",\n  "amount": 40000,\n  "amount_reversed": 0,\n  "balance_transaction": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n  "destination_payment": "py_z_1MiN3gQ9PRzxEwkZWTPGNq9o",\n  "livemode": false,\n  "metadata": {},\n  "platform_account": "acct_z_Platform123abc",\n  "reversals": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals"\n  },\n  "reversed": false,\n  "source_transaction": null,\n  "source_type": "wallet",\n  "transfer_group": "ORDER_95"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a transfer',
    description:
      'Updates the specified transfer by setting the values of the parameters passed. Only <code>description</code> and <code>metadata</code> can be updated after a transfer is created.',
    endpoints: [{ method: 'POST', path: '/v1/transfers/:transfer' }],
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
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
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
            text: 'Returns the <code>Transfer</code> object if the update succeeded. This call raises an error if update parameters are invalid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/transfers/:transfer' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transfer = await zoneless.transfers.update(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer = client.v1.transfers.update(\n  "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transfer = $zoneless->transfers->update(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "object": "transfer",\n  "account": "acct_z_Platform123abc",\n  "amount": 40000,\n  "amount_reversed": 0,\n  "balance_transaction": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n  "destination_payment": "py_z_1MiN3gQ9PRzxEwkZWTPGNq9o",\n  "livemode": false,\n  "metadata": {},\n  "platform_account": "acct_z_Platform123abc",\n  "reversals": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals"\n  },\n  "reversed": false,\n  "source_transaction": null,\n  "source_type": "wallet",\n  "transfer_group": "ORDER_95"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a transfer',
    description:
      'Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list.',
    endpoints: [{ method: 'GET', path: '/v1/transfers/:transfer' }],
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
            text: 'Returns a <code>Transfer</code> object if a valid identifier was provided, and raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/transfers/:transfer' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transfer = await zoneless.transfers.retrieve(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer = client.v1.transfers.retrieve("tr_z_1MiN3gLkdIwHu7ixNCZvFdgA")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transfer = $zoneless->transfers->retrieve('tr_z_1MiN3gLkdIwHu7ixNCZvFdgA');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "object": "transfer",\n  "account": "acct_z_Platform123abc",\n  "amount": 40000,\n  "amount_reversed": 0,\n  "balance_transaction": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n  "destination_payment": "py_z_1MiN3gQ9PRzxEwkZWTPGNq9o",\n  "livemode": false,\n  "metadata": {},\n  "platform_account": "acct_z_Platform123abc",\n  "reversals": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals"\n  },\n  "reversed": false,\n  "source_transaction": null,\n  "source_type": "wallet",\n  "transfer_group": "ORDER_95"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all transfers',
    description:
      'Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/transfers' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'destination',
                type: 'string',
                description:
                  'Only return transfers for the destination specified by this account ID.',
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'Only return transfers with the specified transfer group.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return transfers that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> transfers, starting after transfer <code>starting_after</code>. Each entry in the array is a separate <a href="/transfers/object">Transfer</a> object. If no more transfers are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/transfers' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/transfers?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transfers = await zoneless.transfers.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfers = client.v1.transfers.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transfers = $zoneless->transfers->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/transfers",\n  "has_more": false,\n  "data": [\n    {\n      "id": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n      "object": "transfer",\n      "account": "acct_z_Platform123abc",\n      "amount": 40000,\n      "amount_reversed": 0,\n      "balance_transaction": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n      "created": 1678043844,\n      "currency": "usdc",\n      "description": null,\n      "destination": "acct_z_1MTfjCQ9PRzxEwkZ",\n      "destination_payment": "py_z_1MiN3gQ9PRzxEwkZWTPGNq9o",\n      "livemode": false,\n      "metadata": {},\n      "platform_account": "acct_z_Platform123abc",\n      "reversals": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "url": "/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals"\n      },\n      "reversed": false,\n      "source_transaction": null,\n      "source_type": "wallet",\n      "transfer_group": "ORDER_95"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
