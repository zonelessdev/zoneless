// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const BALANCE_TRANSACTIONS_SUBSECTION: DocSubSection = {
  id: 'balance-transactions',
  title: 'Balance Transactions',
  children: [
    { id: 'object', title: 'The Balance Transaction object' },
    { id: 'retrieve', title: 'Retrieve a balance transaction' },
    { id: 'list', title: 'List all balance transactions' },
  ],
};

export const BALANCE_TRANSACTIONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Balance Transaction object',
    description:
      'Balance transactions represent funds moving through your Zoneless account. Zoneless creates them for every type of transaction that enters or leaves your Zoneless account balance.',
    stripeDocsUrl: 'https://docs.stripe.com/api/balance_transactions',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/balance_transactions/:id',
        pageId: 'retrieve',
        title: 'Retrieve a balance transaction',
      },
      {
        method: 'GET',
        path: '/v1/balance_transactions',
        pageId: 'list',
        title: 'List all balance transactions',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Balance transactions provide an audit trail of all funds movement. Every transfer, payout, and topup creates a corresponding balance transaction, making it easy to reconcile your USDC balances.',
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
                  'Unique identifier for the object. Zoneless balance transaction IDs are prefixed with <code>txn_z_</code>.',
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
                  'Gross amount of this transaction (in cents). A positive value represents funds received, and a negative value represents funds sent to another party.',
              },
              {
                name: 'available_on',
                type: 'timestamp',
                description:
                  "The date that the transaction's net funds become available in the Zoneless balance.",
              },
              {
                name: 'balance_type',
                type: 'enum',
                description:
                  'The balance that this transaction impacts. For most Zoneless transactions, this is <code>payments</code>.',
                enumValues: [
                  'issuing',
                  {
                    value: 'payments',
                    description:
                      'Balance Transactions that affect your Payments balance.',
                  },
                  'refund_and_dispute_prefunding',
                ],
                enumNote:
                  "<strong>Difference from Stripe:</strong> Zoneless only uses the <code>payments</code> balance type. Stripe's <code>issuing</code> and <code>refund_and_dispute_prefunding</code> types are not applicable.",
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
                  'Currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Always <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'fee',
                type: 'integer',
                description:
                  'Fees (in cents) paid for this transaction. Represented as a positive integer when assessed.',
              },
              {
                name: 'fee_details',
                type: 'array of objects',
                description:
                  'Detailed breakdown of fees (in cents) paid for this transaction.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description: 'Amount of the fee, in cents.',
                  },
                  {
                    name: 'application',
                    type: 'string',
                    description:
                      'ID of the platform application that earned the fee.',
                    nullable: true,
                  },
                  {
                    name: 'currency',
                    type: 'string',
                    description:
                      'Currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the object. Often useful for displaying to users.',
                    nullable: true,
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'Type of the fee: <code>application_fee</code>, <code>payment_method_passthrough_fee</code>, <code>platform_fee</code>, or <code>tax</code>.',
                    enumValues: [
                      'application_fee',
                      'payment_method_passthrough_fee',
                      'stripe_fee',
                      'tax',
                    ],
                  },
                ],
              },
              {
                name: 'net',
                type: 'integer',
                description:
                  'Net impact to your Zoneless balance (in cents). A positive value represents incrementing a balance, and a negative value decrementing a balance. You can calculate the net impact of a transaction on a balance by <code>amount</code> - <code>fee</code>.',
              },
              {
                name: 'reporting_category',
                type: 'string',
                description:
                  'A category that helps you understand balance transactions from an accounting perspective. Common values include <code>transfer</code>, <code>transfer_reversal</code>, <code>payout</code>, and <code>topup</code>.',
              },
              {
                name: 'source',
                type: 'string',
                description:
                  'The ID of the object that this transaction relates to (e.g., a Charge, Transfer, Payout, Refund, or TopUp).',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  "The transaction's net funds status in the Zoneless balance.",
                enumValues: [
                  {
                    value: 'available',
                    description: 'Funds are available for use.',
                  },
                  {
                    value: 'pending',
                    description: 'Funds are not yet available.',
                  },
                ],
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'Transaction type. The most common types for Zoneless are <code>transfer</code>, <code>payout</code>, and <code>topup</code>.',
                enumValues: [
                  {
                    value: 'adjustment',
                    description: 'Manual balance adjustment.',
                  },
                  'advance',
                  'advance_funding',
                  'anticipation_repayment',
                  {
                    value: 'application_fee',
                    description: 'Platform fee collected.',
                  },
                  {
                    value: 'application_fee_refund',
                    description: 'Platform fee refunded.',
                  },
                  'charge',
                  'connect_collection_transfer',
                  'contribution',
                  'payment',
                  'payment_failure_refund',
                  {
                    value: 'payment_refund',
                    description:
                      'A payment was refunded to the wallet that paid.',
                  },
                  'payment_reversal',
                  {
                    value: 'payout',
                    description: 'Funds paid out to an external wallet.',
                  },
                  {
                    value: 'payout_cancel',
                    description: 'A payout was canceled.',
                  },
                  { value: 'payout_failure', description: 'A payout failed.' },
                  'refund',
                  {
                    value: 'refund_failure',
                    description:
                      'A refund failed or was canceled, and its amount was put back.',
                  },
                  'reserve_transaction',
                  'reserved_funds',
                  'stripe_fee',
                  'stripe_fx_fee',
                  'tax_fee',
                  {
                    value: 'topup',
                    description: 'Funds added to the balance.',
                  },
                  {
                    value: 'topup_reversal',
                    description: 'A topup was reversed.',
                  },
                  {
                    value: 'transfer',
                    description: 'Funds transferred to an account.',
                  },
                  {
                    value: 'transfer_cancel',
                    description: 'A transfer was canceled.',
                  },
                  {
                    value: 'transfer_failure',
                    description: 'A transfer failed.',
                  },
                  {
                    value: 'transfer_refund',
                    description:
                      'A transfer was reversed, in whole or in part.',
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The account ID this balance transaction belongs to.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Metadata key-value pairs.',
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
            title: 'THE BALANCE TRANSACTION OBJECT',
            code: '{\n  "id": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "object": "balance_transaction",\n  "account": "acct_z_Platform123abc",\n  "amount": -40000,\n  "available_on": 1678043844,\n  "balance_type": "payments",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "fee": 0,\n  "fee_details": [],\n  "net": -40000,\n  "platform_account": "acct_z_Platform123abc",\n  "reporting_category": "transfer",\n  "source": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "status": "available",\n  "type": "transfer"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a balance transaction',
    description: 'Retrieves the balance transaction with the given ID.',
    endpoints: [{ method: 'GET', path: '/v1/balance_transactions/:id' }],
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
            text: 'Returns a balance transaction if a valid balance transaction ID was provided. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance_transactions/:id' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/balance_transactions/txn_z_1MiN3gLkdIwHu7ixxapQrznl \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balanceTransaction = await zoneless.balanceTransactions.retrieve(\n  'txn_z_1MiN3gLkdIwHu7ixxapQrznl'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance_transaction = client.v1.balance_transactions.retrieve(\n  "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balanceTransaction = $zoneless->balanceTransactions->retrieve(\n  'txn_z_1MiN3gLkdIwHu7ixxapQrznl'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n  "object": "balance_transaction",\n  "account": "acct_z_Platform123abc",\n  "amount": -40000,\n  "available_on": 1678043844,\n  "balance_type": "payments",\n  "created": 1678043844,\n  "currency": "usdc",\n  "description": null,\n  "fee": 0,\n  "fee_details": [],\n  "net": -40000,\n  "platform_account": "acct_z_Platform123abc",\n  "reporting_category": "transfer",\n  "source": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n  "status": "available",\n  "type": "transfer"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all balance transactions',
    description:
      'Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/balance_transactions' }],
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
                  'Only return transactions that were created during the given date interval.',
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
                name: 'currency',
                type: 'string',
                description:
                  'Only return transactions in a certain currency. Use <code>usdc</code>.',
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
                name: 'payout',
                type: 'string',
                description:
                  'Only return transactions that were paid out on the specified payout ID.',
              },
              {
                name: 'source',
                type: 'string',
                description:
                  'Only return transactions associated with the given source object, such as a Transfer or Payout ID.',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'type',
                type: 'enum',
                description: 'Only return transactions of the given type.',
                enumValues: [
                  'adjustment',
                  'advance',
                  'advance_funding',
                  'anticipation_repayment',
                  'application_fee',
                  'application_fee_refund',
                  'charge',
                  'connect_collection_transfer',
                  'contribution',
                  'payment',
                  'payment_failure_refund',
                  'payment_refund',
                  'payment_reversal',
                  'payout',
                  'payout_cancel',
                  'payout_failure',
                  'refund',
                  'refund_failure',
                  'reserve_transaction',
                  'reserved_funds',
                  'stripe_fee',
                  'stripe_fx_fee',
                  'tax_fee',
                  'topup',
                  'topup_reversal',
                  'transfer',
                  'transfer_cancel',
                  'transfer_failure',
                  'transfer_refund',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> transactions, starting after transaction <code>starting_after</code>. Each entry in the array is a separate balance transaction object. If no more transactions are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance_transactions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/balance_transactions?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balanceTransactions = await zoneless.balanceTransactions.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance_transactions = client.v1.balance_transactions.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balanceTransactions = $zoneless->balanceTransactions->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/balance_transactions",\n  "has_more": false,\n  "data": [\n    {\n      "id": "txn_z_1MiN3gLkdIwHu7ixxapQrznl",\n      "object": "balance_transaction",\n      "account": "acct_z_Platform123abc",\n      "amount": -40000,\n      "available_on": 1678043844,\n      "balance_type": "payments",\n      "created": 1678043844,\n      "currency": "usdc",\n      "description": null,\n      "fee": 0,\n      "fee_details": [],\n      "net": -40000,\n      "platform_account": "acct_z_Platform123abc",\n      "reporting_category": "transfer",\n      "source": "tr_z_1MiN3gLkdIwHu7ixNCZvFdgA",\n      "status": "available",\n      "type": "transfer"\n    }\n  ]\n}',
          },
        ],
      },
      {
        left: [
          { type: 'heading', level: 3, text: 'Filtering by type' },
          {
            type: 'paragraph',
            text: 'You can filter balance transactions by type to see only specific kinds of transactions, such as all transfers or all payouts.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance_transactions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/balance_transactions?type=transfer&limit=10" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balanceTransactions = await zoneless.balanceTransactions.list({\n  type: 'transfer',\n  limit: 10,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance_transactions = client.v1.balance_transactions.list({\n  "type": "transfer",\n  "limit": 10,\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balanceTransactions = $zoneless->balanceTransactions->all([\n  'type' => 'transfer',\n  'limit' => 10,\n]);",
              },
            ],
          },
        ],
      },
      {
        left: [
          { type: 'heading', level: 3, text: 'Filtering by date range' },
          {
            type: 'paragraph',
            text: 'Use the <code>created</code> parameter to filter transactions by their creation date. This is useful for generating reports or reconciling balances for a specific time period.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/balance_transactions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/balance_transactions?created[gte]=1704067200&created[lt]=1706745600" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balanceTransactions = await zoneless.balanceTransactions.list({\n  created: {\n    gte: 1704067200,\n    lt: 1706745600,\n  },\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance_transactions = client.v1.balance_transactions.list({\n  "created": {"gte": 1704067200, "lt": 1706745600},\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balanceTransactions = $zoneless->balanceTransactions->all([\n  'created' => [\n    'gte' => 1704067200,\n    'lt' => 1706745600,\n  ],\n]);",
              },
            ],
          },
        ],
      },
    ],
  },
];
