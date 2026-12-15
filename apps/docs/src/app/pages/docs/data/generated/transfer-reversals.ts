// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const TRANSFER_REVERSALS_SUBSECTION: DocSubSection = {
  id: 'transfer-reversals',
  title: 'Transfer Reversals',
  children: [
    { id: 'object', title: 'The Transfer Reversal object' },
    { id: 'create', title: 'Create a transfer reversal' },
    { id: 'update', title: 'Update a transfer reversal' },
    { id: 'retrieve', title: 'Retrieve a transfer reversal' },
    { id: 'list', title: 'List all reversals' },
  ],
};

export const TRANSFER_REVERSALS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Transfer Reversal object',
    description:
      'A transfer reversal takes back all or part of a <a href="/transfers">transfer</a> you made to a connected account. You can reverse a transfer in parts, until its whole amount has been reversed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/transfers/:id/reversals',
        pageId: 'create',
        title: 'Create a transfer reversal',
      },
      {
        method: 'POST',
        path: '/v1/transfers/:transfer/reversals/:id',
        pageId: 'update',
        title: 'Update a transfer reversal',
      },
      {
        method: 'GET',
        path: '/v1/transfers/:transfer/reversals/:id',
        pageId: 'retrieve',
        title: 'Retrieve a transfer reversal',
      },
      {
        method: 'GET',
        path: '/v1/transfers/:id/reversals',
        pageId: 'list',
        title: 'List all reversals',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Balances only: ',
            text: "The amount moves from the connected account's balance back to yours. No USDC moves on-chain, so there is no transaction to sign and no network fee.",
            html: true,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'What you can take back: ',
            text: "The connected account's available balance must cover the reversal. What it has been paid out to its wallet cannot be reversed.",
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Refunds: ',
            text: 'Refunding a customer does not reverse the transfers you made from the payment. Reverse each one yourself.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Platform Dashboard: ',
            text: 'Open a transfer on the Transactions page, or on the page of the connected account, to reverse it and to see what has been reversed.',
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
                  'Unique identifier for the object. Zoneless transfer reversal IDs are prefixed with <code>trr_z_</code>.',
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
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'currency',
                type: 'string',
                description: 'Three-letter ISO currency code, in lowercase.',
              },
              {
                name: 'destination_payment_refund',
                type: 'string',
                description: 'Linked payment refund for the transfer reversal.',
                nullable: true,
                enumNote:
                  '<strong>Note:</strong> A transfer does not create a payment on the connected account, so there is none to refund and this is always <code>null</code>.',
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
                enumNote:
                  '<strong>Note:</strong> A refund does not reverse a transfer, so this is always <code>null</code>.',
              },
              {
                name: 'transfer',
                type: 'string',
                description: 'ID of the transfer that was reversed.',
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE TRANSFER REVERSAL OBJECT',
            code: '{\n  "id": "trr_z_5Wd8KnYb3RfQxT7m",\n  "object": "transfer_reversal",\n  "amount": 1500,\n  "balance_transaction": "txn_z_5Wd8KnYb3RfQgH2c",\n  "created": 1779213306,\n  "currency": "usdc",\n  "destination_payment_refund": null,\n  "metadata": {},\n  "source_refund": null,\n  "transfer": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a transfer reversal',
    description:
      'Reverses a transfer. Give an <code>amount</code> to reverse part of it. You can do so more than once, until the whole transfer has been reversed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/create',
    endpoints: [{ method: 'POST', path: '/v1/transfers/:id/reversals' }],
    sections: [
      {
        left: [
          {
            type: 'paragraph',
            text: "The amount is added to your available balance and taken off the connected account's.",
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
                  'A positive integer in cents representing how much of the transfer to reverse. It cannot be more than what is left to reverse. Defaults to all that is left.',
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
            text: 'Returns the <code>Transfer Reversal</code> object if the reversal succeeded. Raises <a href="/errors">an error</a> if the transfer has already been reversed in full, if the amount is more than what is left of it, or if the connected account\'s available balance does not cover it.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/transfers/:id/reversals' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 1500\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transferReversal = await zoneless.transfers.createReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  {\n    amount: 1500,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer_reversal = client.v1.transfers.reversals.create(\n  "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  {"amount": 1500},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transferReversal = $zoneless->transfers->createReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  ['amount' => 1500]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "trr_z_5Wd8KnYb3RfQxT7m",\n  "object": "transfer_reversal",\n  "amount": 1500,\n  "balance_transaction": "txn_z_5Wd8KnYb3RfQgH2c",\n  "created": 1779213306,\n  "currency": "usdc",\n  "destination_payment_refund": null,\n  "metadata": {},\n  "source_refund": null,\n  "transfer": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a transfer reversal',
    description:
      'Updates the <code>metadata</code> of a reversal. Nothing else of a reversal can be changed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/update',
    endpoints: [
      { method: 'POST', path: '/v1/transfers/:transfer/reversals/:id' },
    ],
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
            text: 'Returns the <code>Transfer Reversal</code> object if the update succeeded. Raises <a href="/errors">an error</a> if a parameter is not valid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/transfers/:transfer/reversals/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals/trr_z_5Wd8KnYb3RfQxT7m \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "5512"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transferReversal = await zoneless.transfers.updateReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  'trr_z_5Wd8KnYb3RfQxT7m',\n  {\n    metadata: {\n      order_id: '5512',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer_reversal = client.v1.transfers.reversals.update(\n  "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "trr_z_5Wd8KnYb3RfQxT7m",\n  {"metadata": {"order_id": "5512"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transferReversal = $zoneless->transfers->updateReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  'trr_z_5Wd8KnYb3RfQxT7m',\n  ['metadata' => ['order_id' => '5512']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "trr_z_5Wd8KnYb3RfQxT7m",\n  "object": "transfer_reversal",\n  "amount": 1500,\n  "balance_transaction": "txn_z_5Wd8KnYb3RfQgH2c",\n  "created": 1779213306,\n  "currency": "usdc",\n  "destination_payment_refund": null,\n  "metadata": {},\n  "source_refund": null,\n  "transfer": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a transfer reversal',
    description:
      'Retrieves a reversal of a transfer. The transfer itself holds its 10 newest.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/transfers/:transfer/reversals/:id' },
    ],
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
            text: 'Returns the <code>Transfer Reversal</code> object if you give valid IDs. Raises <a href="/errors">an error</a> otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/transfers/:transfer/reversals/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals/trr_z_5Wd8KnYb3RfQxT7m \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transferReversal = await zoneless.transfers.retrieveReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  'trr_z_5Wd8KnYb3RfQxT7m'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer_reversal = client.v1.transfers.reversals.retrieve(\n  "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "trr_z_5Wd8KnYb3RfQxT7m",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transferReversal = $zoneless->transfers->retrieveReversal(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  'trr_z_5Wd8KnYb3RfQxT7m'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "trr_z_5Wd8KnYb3RfQxT7m",\n  "object": "transfer_reversal",\n  "amount": 1500,\n  "balance_transaction": "txn_z_5Wd8KnYb3RfQgH2c",\n  "created": 1779213306,\n  "currency": "usdc",\n  "destination_payment_refund": null,\n  "metadata": {},\n  "source_refund": null,\n  "transfer": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all reversals',
    description:
      'Returns a list of the reversals of a transfer, the newest first. The transfer holds the 10 newest in its <code>reversals</code> property. Use this endpoint to page through the rest.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/list',
    endpoints: [{ method: 'GET', path: '/v1/transfers/:id/reversals' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> reversals, starting after reversal <code>starting_after</code>. Each entry in the array is a separate <code>Transfer Reversal</code> object. If there are no more reversals, the array is empty. Raises <a href="/errors">an error</a> if the transfer does not exist.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/transfers/:id/reversals' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/transfers/tr_z_1MiN3gLkdIwHu7ixNCZvFdgA/reversals?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst transferReversals = await zoneless.transfers.listReversals(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  {\n    limit: 3,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntransfer_reversals = client.v1.transfers.reversals.list(\n  "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  {"limit": 3},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$transferReversals = $zoneless->transfers->allReversals(\n  'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',\n  ['limit' => 3]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/transfers/{id}/reversals",\n  "has_more": false,\n  "data": [\n    {\n      "id": "trr_z_5Wd8KnYb3RfQxT7m",\n      "object": "transfer_reversal",\n      "amount": 1500,\n      "balance_transaction": "txn_z_5Wd8KnYb3RfQgH2c",\n      "created": 1779213306,\n      "currency": "usdc",\n      "destination_payment_refund": null,\n      "metadata": {},\n      "source_refund": null,\n      "transfer": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
