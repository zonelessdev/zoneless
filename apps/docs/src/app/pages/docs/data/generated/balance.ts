// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const BALANCE_SUBSECTION: DocSubSection = {
  id: 'balance',
  title: 'Balance',
  children: [
    { id: 'object', title: 'The Balance object' },
    { id: 'retrieve', title: 'Retrieve balance' },
  ],
};

export const BALANCE_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Balance object',
    description:
      'This is an object representing your Zoneless balance. You can retrieve it to see the balance currently on your Zoneless account or a connected account.',
    stripeDocsUrl: 'https://docs.stripe.com/api/balance',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/balance',
        pageId: 'retrieve',
        title: 'Retrieve balance',
      },
    ],
    events: [
      {
        name: 'balance.available',
        type: 'event',
        description:
          'Occurs whenever funds are added to the available balance of your platform or of a connected account, such as when a payment is made, a transfer arrives or a payout is cancelled. It is not sent when funds leave a balance.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: "Zoneless balances are denominated in USDC. The <code>available</code> balance can be paid out to connected accounts' Solana wallets immediately, while <code>pending</code> funds are waiting for clearance.",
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
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'available',
                type: 'array of objects',
                description:
                  'Available funds that you can transfer or pay out. You can find the available balance for each currency in this array.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'Balance amount in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).',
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
                    name: 'source_types',
                    type: 'object',
                    description:
                      'Breakdown of balance by source types. For Zoneless, funds come from wallet-based USDC transfers.',
                    children: [
                      {
                        name: 'wallet',
                        type: 'integer',
                        description:
                          '<strong>Zoneless extension:</strong> Amount from wallet-based payments (USDC transfers).',
                        enumNote:
                          "<strong>Difference from Stripe:</strong> Zoneless uses <code>wallet</code> instead of Stripe's <code>card</code>, <code>bank_account</code>, and <code>fpx</code> source types.",
                      },
                    ],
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
                name: 'pending',
                type: 'array of objects',
                description:
                  "Funds that aren't available in the balance yet. You can find the pending balance for each currency in this array.",
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'Balance amount in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).',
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
                    name: 'source_types',
                    type: 'object',
                    description:
                      'Breakdown of balance by source types. For Zoneless, funds come from wallet-based USDC transfers.',
                    children: [
                      {
                        name: 'wallet',
                        type: 'integer',
                        description:
                          '<strong>Zoneless extension:</strong> Amount from wallet-based payments (USDC transfers).',
                        enumNote:
                          "<strong>Difference from Stripe:</strong> Zoneless uses <code>wallet</code> instead of Stripe's <code>card</code>, <code>bank_account</code>, and <code>fpx</code> source types.",
                      },
                    ],
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'id',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Unique identifier for the balance record.',
              },
              {
                name: 'account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The account ID this balance belongs to.',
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
            title: 'THE BALANCE OBJECT',
            code: '{\n  "id": "bal_z_1NG6yjLkdIwHu7ixqR4mTz8e",\n  "object": "balance",\n  "account": "acct_z_Platform123abc",\n  "available": [\n    {\n      "amount": 666670,\n      "currency": "usdc",\n      "source_types": {\n        "wallet": 666670\n      }\n    }\n  ],\n  "livemode": false,\n  "pending": [\n    {\n      "amount": 61414,\n      "currency": "usdc",\n      "source_types": {\n        "wallet": 61414\n      }\n    }\n  ],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve balance',
    description:
      'Retrieves the current account balance, based on the authentication that was used to make the request.',
    endpoints: [{ method: 'GET', path: '/v1/balance' }],
    sections: [
      {
        left: [
          {
            type: 'paragraph',
            text: 'For platforms, you can optionally pass the <code>Zoneless-Account</code> header to retrieve the balance of a connected account on their behalf.',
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
            text: 'Returns a <code>Balance</code> object for the account that was authenticated in the request, or for the connected account specified via the <code>Zoneless-Account</code> header.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/balance \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balance = await zoneless.balance.retrieve();",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance = client.v1.balance.retrieve()',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balance = $zoneless->balance->retrieve();",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "bal_z_1NG6yjLkdIwHu7ixqR4mTz8e",\n  "object": "balance",\n  "account": "acct_z_Platform123abc",\n  "available": [\n    {\n      "amount": 666670,\n      "currency": "usdc",\n      "source_types": {\n        "wallet": 666670\n      }\n    }\n  ],\n  "livemode": false,\n  "pending": [\n    {\n      "amount": 61414,\n      "currency": "usdc",\n      "source_types": {\n        "wallet": 61414\n      }\n    }\n  ],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
      {
        left: [
          {
            type: 'heading',
            level: 3,
            text: "Retrieving a connected account's balance",
          },
          {
            type: 'paragraph',
            text: 'As a platform, you can retrieve the balance of any connected account by passing the <code>Zoneless-Account</code> header with the connected account ID.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/balance \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Zoneless-Account: acct_z_1Nv0FGQ9RKHgCVdK"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balance = await zoneless.balance.retrieve({\n  zonelessAccount: 'acct_z_1Nv0FGQ9RKHgCVdK',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance = client.v1.balance.retrieve(\n  options={"zoneless_account": "acct_z_1Nv0FGQ9RKHgCVdK"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balance = $zoneless->balance->retrieve(\n  [],\n  ['zoneless_account' => 'acct_z_1Nv0FGQ9RKHgCVdK']\n);",
              },
            ],
          },
        ],
      },
    ],
  },
];
