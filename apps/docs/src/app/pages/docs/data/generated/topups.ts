// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const TOPUPS_SUBSECTION: DocSubSection = {
  id: 'topups',
  title: 'Top-ups',
  children: [
    { id: 'object', title: 'The Top-up object' },
    { id: 'create', title: 'Create a top-up' },
    { id: 'update', title: 'Update a top-up' },
    { id: 'retrieve', title: 'Retrieve a top-up' },
    { id: 'list', title: 'List all top-ups' },
    { id: 'cancel', title: 'Cancel a top-up' },
    { id: 'check-deposits', title: 'Check for deposits' },
  ],
};

export const TOPUPS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Top-up object',
    description:
      "To top up your Zoneless balance in live mode, send USDC to your platform's Solana wallet. Once the funds are detected, a top-up object is created and your balance is increased. In test mode, add simulated USDC from the dashboard instead. You can retrieve individual top-ups, as well as list all top-ups. Top-ups are identified by a unique, random ID.",
    stripeDocsUrl: 'https://docs.stripe.com/api/topups',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/topups',
        pageId: 'create',
        title: 'Create a top-up',
      },
      {
        method: 'POST',
        path: '/v1/topups/:topup',
        pageId: 'update',
        title: 'Update a top-up',
      },
      {
        method: 'GET',
        path: '/v1/topups/:topup',
        pageId: 'retrieve',
        title: 'Retrieve a top-up',
      },
      {
        method: 'GET',
        path: '/v1/topups',
        pageId: 'list',
        title: 'List all top-ups',
      },
      {
        method: 'POST',
        path: '/v1/topups/:topup/cancel',
        pageId: 'cancel',
        title: 'Cancel a top-up',
      },
      {
        method: 'POST',
        path: '/v1/topups/check-deposits',
        pageId: 'check-deposits',
        title: 'Check for deposits',
      },
    ],
    events: [
      {
        name: 'topup.created',
        type: 'event',
        description:
          "Occurs whenever a top-up is created. Top-ups add USDC to your platform balance by sending USDC to your platform's Solana wallet.",
      },
      {
        name: 'topup.canceled',
        type: 'event',
        description: 'Occurs whenever a top-up is canceled.',
      },
      {
        name: 'topup.failed',
        type: 'event',
        description: 'Occurs whenever a top-up fails.',
      },
      {
        name: 'topup.reversed',
        type: 'event',
        description: 'Occurs whenever a top-up is reversed.',
      },
      {
        name: 'topup.succeeded',
        type: 'event',
        description:
          'Occurs whenever a top-up succeeds and the USDC is available in your platform balance.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'How top-ups work: ',
            text: 'In live mode, send USDC to the platform\'s Solana wallet, then call the <a href="/topups/check-deposits">check-deposits endpoint</a> to detect the transfer. In test mode, add simulated USDC from the dashboard (<strong>Add test USDC</strong>) or with <code>POST /v1/test_helpers/treasury/topups</code>.',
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
                  'Unique identifier for the object. Zoneless top-up IDs are prefixed with <code>tu_z_</code>.',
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
                description:
                  'Amount transferred in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).',
              },
              {
                name: 'balance_transaction',
                type: 'string',
                description:
                  'ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.',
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
                description:
                  'Three-letter currency code, in lowercase. For Zoneless, this is typically <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Uses <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'expected_availability_date',
                type: 'timestamp',
                description:
                  'Date the funds are expected to arrive in your Zoneless account. May not be specified depending on status of top-up.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> USDC deposits on Solana are typically available immediately after blockchain confirmation, unlike traditional bank transfers.',
              },
              {
                name: 'failure_code',
                type: 'string',
                description:
                  'Error code explaining reason for top-up failure if available.',
                nullable: true,
              },
              {
                name: 'failure_message',
                type: 'string',
                description:
                  'Message to user further explaining reason for top-up failure if available.',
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
                  'Set of key-value pairs that you can attach to an object. For blockchain deposits, this automatically includes <code>blockchain_tx</code>, <code>network</code>, and <code>sender_address</code>.',
              },
              {
                name: 'source',
                type: 'object',
                description:
                  'Information about the funding source for this top-up.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless uses a simplified source object with type <code>crypto_deposit</code> for blockchain deposits.',
                children: [
                  {
                    name: 'id',
                    type: 'string',
                    description: 'Unique identifier for the source.',
                  },
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Always <code>source</code>.",
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of source. For Zoneless, this is <code>crypto_deposit</code>.',
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description: 'Additional metadata about the source.',
                  },
                ],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Extra information about a top-up. Limited to 15 ASCII characters.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the top-up.',
                enumValues: [
                  {
                    value: 'canceled',
                    description:
                      'The top-up was canceled before funds arrived.',
                  },
                  {
                    value: 'failed',
                    description: 'The top-up failed to process.',
                  },
                  {
                    value: 'pending',
                    description: 'The top-up is waiting for funds to arrive.',
                  },
                  {
                    value: 'reversed',
                    description: 'The top-up was reversed.',
                  },
                  {
                    value: 'succeeded',
                    description: 'Funds have arrived and are available.',
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this top-up as part of a group.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account this top-up belongs to.',
              },
              {
                name: 'arrival_date',
                type: 'timestamp',
                description:
                  '<strong>Zoneless extension:</strong> Unix timestamp in seconds when funds actually arrived. <code>null</code> if the top-up is still pending.',
                nullable: true,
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
            title: 'THE TOP-UP OBJECT',
            code: '{\n  "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  "object": "topup",\n  "amount": 200000,\n  "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Deposit from 8xK2Nv3F...",\n  "expected_availability_date": 1704067200,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": false,\n  "metadata": {\n    "blockchain_tx": "5xK9...abc123",\n    "network": "solana",\n    "sender_address": "8xK2Nv3F..."\n  },\n  "platform_account": "acct_z_Platform123abc",\n  "source": {\n    "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n    "object": "source",\n    "type": "crypto_deposit",\n    "metadata": {}\n  },\n  "statement_descriptor": null,\n  "status": "succeeded",\n  "transfer_group": null,\n  "account": "acct_z_Platform123abc",\n  "arrival_date": 1704067200\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a top-up',
    description:
      'Creates a new top-up in <code>pending</code> status. Most top-ups are created automatically when the check-deposits endpoint detects incoming USDC transfers to your platform wallet.',
    endpoints: [{ method: 'POST', path: '/v1/topups' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Typical flow: ',
            text: 'While you can create top-ups manually via this endpoint, most platforms use the <a href="/topups/check-deposits">check-deposits</a> endpoint which automatically creates top-ups when USDC deposits are detected on the blockchain.',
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
                  'A positive integer representing how much to transfer in the smallest currency unit. For USDC this is cents (100 = 1 USDC).',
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
                name: 'source',
                type: 'string',
                description: 'The ID of a source to transfer funds from.',
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Extra information about a top-up. Limited to 15 ASCII characters.',
                enumNote:
                  'This field is retained for API compatibility but is not displayed on blockchain transactions.',
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this top-up as part of a group.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Top-up</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/topups' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/topups \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 200000,\n    "currency": "usdc",\n    "description": "Platform balance top-up"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst topUp = await zoneless.topups.create({\n  amount: 200000,\n  currency: 'usdc',\n  description: 'Platform balance top-up',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntop_up = client.v1.topups.create({\n  "amount": 200000,\n  "currency": "usdc",\n  "description": "Platform balance top-up",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$topUp = $zoneless->topups->create([\n  'amount' => 200000,\n  'currency' => 'usdc',\n  'description' => 'Platform balance top-up',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  "object": "topup",\n  "amount": 200000,\n  "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Deposit from 8xK2Nv3F...",\n  "expected_availability_date": 1704067200,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": false,\n  "metadata": {\n    "blockchain_tx": "5xK9...abc123",\n    "network": "solana",\n    "sender_address": "8xK2Nv3F..."\n  },\n  "platform_account": "acct_z_Platform123abc",\n  "source": {\n    "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n    "object": "source",\n    "type": "crypto_deposit",\n    "metadata": {}\n  },\n  "statement_descriptor": null,\n  "status": "succeeded",\n  "transfer_group": null,\n  "account": "acct_z_Platform123abc",\n  "arrival_date": 1704067200\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a top-up',
    description:
      'Updates the description and metadata of a top-up. Other top-up details are not editable by design.',
    endpoints: [{ method: 'POST', path: '/v1/topups/:topup' }],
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
            text: 'Returns the updated <code>Top-up</code> object if the call succeeds. If the top-up ID does not exist, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/topups/:topup' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/topups/tu_z_1NG6yj2eZvKYlo2C1FOBiHya \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "description": "Q1 2024 operating funds",\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst topUp = await zoneless.topups.update(\n  'tu_z_1NG6yj2eZvKYlo2C1FOBiHya',\n  {\n    description: 'Q1 2024 operating funds',\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntop_up = client.v1.topups.update(\n  "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  {"description": "Q1 2024 operating funds", "metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$topUp = $zoneless->topups->update(\n  'tu_z_1NG6yj2eZvKYlo2C1FOBiHya',\n  [\n    'description' => 'Q1 2024 operating funds',\n    'metadata' => ['order_id' => '6735'],\n  ]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  "object": "topup",\n  "amount": 200000,\n  "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Deposit from 8xK2Nv3F...",\n  "expected_availability_date": 1704067200,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": false,\n  "metadata": {\n    "blockchain_tx": "5xK9...abc123",\n    "network": "solana",\n    "sender_address": "8xK2Nv3F..."\n  },\n  "platform_account": "acct_z_Platform123abc",\n  "source": {\n    "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n    "object": "source",\n    "type": "crypto_deposit",\n    "metadata": {}\n  },\n  "statement_descriptor": null,\n  "status": "succeeded",\n  "transfer_group": null,\n  "account": "acct_z_Platform123abc",\n  "arrival_date": 1704067200\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a top-up',
    description:
      'Retrieves the details of a top-up that has previously been created.',
    endpoints: [{ method: 'GET', path: '/v1/topups/:topup' }],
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
            text: 'Returns a <code>Top-up</code> object if a valid identifier was provided, and raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/topups/:topup' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/topups/tu_z_1NG6yj2eZvKYlo2C1FOBiHya \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst topUp = await zoneless.topups.retrieve('tu_z_1NG6yj2eZvKYlo2C1FOBiHya');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntop_up = client.v1.topups.retrieve("tu_z_1NG6yj2eZvKYlo2C1FOBiHya")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$topUp = $zoneless->topups->retrieve('tu_z_1NG6yj2eZvKYlo2C1FOBiHya');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  "object": "topup",\n  "amount": 200000,\n  "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Deposit from 8xK2Nv3F...",\n  "expected_availability_date": 1704067200,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": false,\n  "metadata": {\n    "blockchain_tx": "5xK9...abc123",\n    "network": "solana",\n    "sender_address": "8xK2Nv3F..."\n  },\n  "platform_account": "acct_z_Platform123abc",\n  "source": {\n    "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n    "object": "source",\n    "type": "crypto_deposit",\n    "metadata": {}\n  },\n  "statement_descriptor": null,\n  "status": "succeeded",\n  "transfer_group": null,\n  "account": "acct_z_Platform123abc",\n  "arrival_date": 1704067200\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all top-ups',
    description:
      'Returns a list of top-ups. The top-ups are returned in sorted order, with the most recently created top-ups appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/topups' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'status',
                type: 'enum',
                description: 'Only return top-ups that have the given status.',
                enumValues: [
                  'canceled',
                  'failed',
                  'pending',
                  {
                    value: 'reversed',
                    description: '<strong>Zoneless extension:</strong>',
                  },
                  'succeeded',
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'amount',
                type: 'integer | object',
                description:
                  'Only return top-ups whose <code>amount</code> falls in the given range.',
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
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return top-ups that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> top-ups. If no more top-ups are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/topups' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/topups?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst topUps = await zoneless.topups.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntop_ups = client.v1.topups.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$topUps = $zoneless->topups->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/topups",\n  "has_more": false,\n  "data": [\n    {\n      "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n      "object": "topup",\n      "amount": 200000,\n      "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Deposit from 8xK2Nv3F...",\n      "expected_availability_date": 1704067200,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": false,\n      "metadata": {\n        "blockchain_tx": "5xK9...abc123",\n        "network": "solana",\n        "sender_address": "8xK2Nv3F..."\n      },\n      "platform_account": "acct_z_Platform123abc",\n      "source": {\n        "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n        "object": "source",\n        "type": "crypto_deposit",\n        "metadata": {}\n      },\n      "statement_descriptor": null,\n      "status": "succeeded",\n      "transfer_group": null,\n      "account": "acct_z_Platform123abc",\n      "arrival_date": 1704067200\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a top-up',
    description: 'Cancels a top-up. Only pending top-ups can be canceled.',
    endpoints: [{ method: 'POST', path: '/v1/topups/:topup/cancel' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Note: ',
            text: 'Only top-ups with status <code>pending</code> can be canceled. Once a top-up has succeeded (funds have arrived), it cannot be canceled.',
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
            text: "Returns the canceled <code>Top-up</code> object. If the top-up is already canceled or can't be canceled, an error is returned.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/topups/:topup/cancel' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/topups/tu_z_1NG6yj2eZvKYlo2C1FOBiHya/cancel \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst topUp = await zoneless.topups.cancel('tu_z_1NG6yj2eZvKYlo2C1FOBiHya');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntop_up = client.v1.topups.cancel("tu_z_1NG6yj2eZvKYlo2C1FOBiHya")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$topUp = $zoneless->topups->cancel('tu_z_1NG6yj2eZvKYlo2C1FOBiHya');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n  "object": "topup",\n  "amount": 200000,\n  "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Deposit from 8xK2Nv3F...",\n  "expected_availability_date": 1704067200,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": false,\n  "metadata": {\n    "blockchain_tx": "5xK9...abc123",\n    "network": "solana",\n    "sender_address": "8xK2Nv3F..."\n  },\n  "platform_account": "acct_z_Platform123abc",\n  "source": {\n    "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n    "object": "source",\n    "type": "crypto_deposit",\n    "metadata": {}\n  },\n  "statement_descriptor": null,\n  "status": "succeeded",\n  "transfer_group": null,\n  "account": "acct_z_Platform123abc",\n  "arrival_date": 1704067200\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'check-deposits',
    title: 'Check for deposits',
    description:
      'Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.',
    endpoints: [{ method: 'POST', path: '/v1/topups/check-deposits' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: "This endpoint is specific to Zoneless and is not available in Stripe's API. It enables automatic detection of USDC deposits to your platform wallet.",
            html: true,
          },
          {
            type: 'paragraph',
            text: 'This is the recommended way to detect live deposits after a user sends funds. The top-ups it creates have status <code>succeeded</code>. Simulated test mode does not watch the blockchain; use <strong>Add test USDC</strong> on the dashboard, or <code>POST /v1/test_helpers/treasury/topups</code>, instead.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a result object containing the number of deposits processed, any errors encountered, and an array of newly created <code>Top-up</code> objects.',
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
                  "String representing the object's type. Always <code>check_deposits_result</code>.",
              },
              {
                name: 'processed',
                type: 'integer',
                description: 'Number of new deposits successfully processed.',
              },
              {
                name: 'errors',
                type: 'integer',
                description: 'Number of errors encountered during processing.',
              },
              {
                name: 'topups',
                type: 'array of objects',
                description:
                  'Array of newly created <code>Top-up</code> objects for the detected deposits.',
                enumNote: 'See the <a href="/topups/object">Top-up object</a>.',
              },
              {
                name: 'message',
                type: 'string',
                description: 'A human-readable message describing the result.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/topups/check-deposits' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/topups/check-deposits \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.topups.checkDeposits();",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.topups.check_deposits()',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->topups->checkDeposits();",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "check_deposits_result",\n  "processed": 1,\n  "errors": 0,\n  "topups": [\n    {\n      "id": "tu_z_1NG6yj2eZvKYlo2C1FOBiHya",\n      "object": "topup",\n      "amount": 200000,\n      "balance_transaction": "txn_z_1NG6yjLkdIwHu7ixNCZvFdgB",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Deposit from 8xK2Nv3F...",\n      "expected_availability_date": 1704067200,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": false,\n      "metadata": {\n        "blockchain_tx": "5xK9...abc123",\n        "network": "solana",\n        "sender_address": "8xK2Nv3F..."\n      },\n      "platform_account": "acct_z_Platform123abc",\n      "source": {\n        "id": "src_z_1NG6yjLkdIwHu7ixNCZvFdgC",\n        "object": "source",\n        "type": "crypto_deposit",\n        "metadata": {}\n      },\n      "statement_descriptor": null,\n      "status": "succeeded",\n      "transfer_group": null,\n      "account": "acct_z_Platform123abc",\n      "arrival_date": 1704067200\n    }\n  ],\n  "message": "Found and processed 1 new deposit(s)"\n}',
          },
        ],
      },
    ],
  },
];
