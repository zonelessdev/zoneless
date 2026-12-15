// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PAYOUTS_SUBSECTION: DocSubSection = {
  id: 'payouts',
  title: 'Payouts',
  children: [
    { id: 'object', title: 'The Payout object' },
    { id: 'create', title: 'Create a payout' },
    { id: 'update', title: 'Update a payout' },
    { id: 'retrieve', title: 'Retrieve a payout' },
    { id: 'list', title: 'List all payouts' },
    { id: 'cancel', title: 'Cancel a payout' },
    { id: 'build', title: 'Build a payout batch' },
    { id: 'broadcast', title: 'Broadcast a payout batch' },
  ],
};

export const PAYOUTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Payout object',
    description:
      "A Payout object is created when you send funds from a connected account's Zoneless balance to their external Solana wallet. A payout stays <code>pending</code> until you process it, and then typically completes within seconds.",
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/payouts',
        pageId: 'create',
        title: 'Create a payout',
      },
      {
        method: 'POST',
        path: '/v1/payouts/:payout',
        pageId: 'update',
        title: 'Update a payout',
      },
      {
        method: 'GET',
        path: '/v1/payouts/:payout',
        pageId: 'retrieve',
        title: 'Retrieve a payout',
      },
      {
        method: 'GET',
        path: '/v1/payouts',
        pageId: 'list',
        title: 'List all payouts',
      },
      {
        method: 'POST',
        path: '/v1/payouts/:payout/cancel',
        pageId: 'cancel',
        title: 'Cancel a payout',
      },
      {
        method: 'POST',
        path: '/v1/payouts/build',
        pageId: 'build',
        title: 'Build a payout batch',
      },
      {
        method: 'POST',
        path: '/v1/payouts/broadcast',
        pageId: 'broadcast',
        title: 'Broadcast a payout batch',
      },
    ],
    events: [
      {
        name: 'payout.created',
        type: 'event',
        description: 'Occurs whenever a payout is created.',
      },
      {
        name: 'payout.updated',
        type: 'event',
        description: 'Occurs whenever a payout is updated.',
      },
      {
        name: 'payout.paid',
        type: 'event',
        description:
          "Occurs whenever a payout is expected to be available in the destination wallet. The USDC has been sent on-chain to the connected account's Solana wallet.",
      },
      {
        name: 'payout.failed',
        type: 'event',
        description:
          "Occurs whenever a payout attempt fails. This can happen if the destination wallet is invalid or if there's an on-chain error.",
      },
      {
        name: 'payout.canceled',
        type: 'event',
        description: 'Occurs whenever a payout is canceled.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: "Payouts track sending USDC from a connected account's balance to their Solana wallet. In live mode, processing a payout signs and broadcasts a Solana transaction from the platform wallet, which needs enough USDC to cover it and SOL for network fees.",
            html: true,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Processing payouts: ',
            text: 'Creating a payout does not send it. Process pending payouts with the <a href="/payouts/build">build</a> and <a href="/payouts/broadcast">broadcast</a> endpoints, or with the SDK helpers that wrap them. Live mode needs your platform wallet to sign the transaction. Simulated test mode uses the same endpoints without a real signature: pass the unsigned transaction through to broadcast.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Important: ',
            text: 'Unlike bank transfers, blockchain transactions cannot be reversed. There is no <code>/reverse</code> endpoint. Ensure payouts are correct before creating them.',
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
                  'Unique identifier for the object. Zoneless payout IDs are prefixed with <code>po_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The connected account ID this payout belongs to.',
              },
              {
                name: 'amount',
                type: 'integer',
                description:
                  "The amount (in cents) that transfers to the connected account's wallet.",
              },
              {
                name: 'arrival_date',
                type: 'timestamp',
                description:
                  'Date when the payout arrived at the destination wallet. Until the payout is paid, this is the time it was created.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe payouts can take days to arrive at a bank account. Zoneless payouts on Solana typically complete within seconds.',
              },
              {
                name: 'automatic',
                type: 'boolean',
                description:
                  "Returns <code>true</code> if the payout is created by an automated payout schedule and <code>false</code> if it's requested manually via the API.",
              },
              {
                name: 'balance_transaction',
                type: 'string',
                description:
                  "ID of the balance transaction that describes the impact of this payout on the connected account's balance.",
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
                  '<strong>Difference from Stripe:</strong> Stripe uses ISO currency codes like <code>usd</code>. Zoneless uses <code>usdc</code> for USDC stablecoin payouts.',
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
                description: 'ID of the external wallet the payout is sent to.',
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
                enumNote:
                  "<strong>Difference from Stripe:</strong> Stripe's destination is a bank account or card ID. Zoneless uses an external wallet ID (<code>wa_z_</code> prefix) representing a Solana wallet address.",
              },
              {
                name: 'failure_balance_transaction',
                type: 'string',
                description:
                  'ID of the balance transaction that returns the amount of this payout to the balance, if the payout failed or was canceled.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'failure_code',
                type: 'enum',
                description:
                  'Error code that provides a reason for a payout failure, if available.',
                nullable: true,
                enumValues: [
                  'account_closed',
                  'account_frozen',
                  {
                    value: 'could_not_process',
                    description: 'The payout could not be processed.',
                  },
                  {
                    value: 'declined',
                    description: 'The payout was declined.',
                  },
                  {
                    value: 'insufficient_funds',
                    description:
                      'The connected account has insufficient funds in their balance.',
                  },
                  'invalid_account_number',
                  {
                    value: 'invalid_currency',
                    description: 'The currency is not supported.',
                  },
                  {
                    value: 'wallet_not_found',
                    description:
                      'The destination wallet could not be found or is invalid.',
                  },
                  {
                    value: 'sanctioned_address',
                    description:
                      'The destination wallet is on a sanctions list.',
                  },
                  {
                    value: 'blockchain_error',
                    description:
                      'The Solana blockchain returned an error during transfer.',
                  },
                ],
              },
              {
                name: 'failure_message',
                type: 'string',
                description:
                  'Message that provides the reason for a payout failure, if available.',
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
                enumNote:
                  'After a successful payout, this object also holds the details of the blockchain transaction: <code>network</code>, <code>blockchain_tx</code>, <code>viewer_url</code>, <code>gas_fee</code> and <code>gas_fee_currency</code>.',
                children: [
                  {
                    name: 'blockchain_tx',
                    type: 'string',
                    description:
                      '<strong>Zoneless extension:</strong> Signature of the on-chain transaction that paid the payout.',
                  },
                  {
                    name: 'network',
                    type: 'string',
                    description:
                      '<strong>Zoneless extension:</strong> The blockchain network the payout was sent on.',
                  },
                  {
                    name: 'viewer_url',
                    type: 'string',
                    description:
                      '<strong>Zoneless extension:</strong> URL of the transaction in a block explorer.',
                  },
                  {
                    name: 'gas_fee',
                    type: 'float',
                    description:
                      '<strong>Zoneless extension:</strong> The network fee paid for the transaction.',
                  },
                  {
                    name: 'gas_fee_currency',
                    type: 'string',
                    description:
                      '<strong>Zoneless extension:</strong> The currency the network fee was paid in.',
                  },
                ],
              },
              {
                name: 'method',
                type: 'enum',
                description: 'The method used to send this payout.',
                enumValues: [
                  {
                    value: 'standard',
                    description: 'Standard transfer timing.',
                  },
                  {
                    value: 'instant',
                    description:
                      'Immediate transfer to the destination wallet. Default for Zoneless.',
                  },
                ],
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless defaults to <code>instant</code> since Solana transactions settle in seconds. Stripe defaults to <code>standard</code> for bank transfers.',
              },
              {
                name: 'source_type',
                type: 'string',
                description:
                  'The source balance this payout came from. Always <code>wallet</code> for Zoneless.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe uses <code>card</code>, <code>bank_account</code>, or <code>fpx</code>. Zoneless uses <code>wallet</code> representing the USDC balance.',
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Extra information about the payout for internal reference. This is stored for record-keeping but does not appear on blockchain transactions.',
                nullable: true,
                enumNote:
                  "<strong>Difference from Stripe:</strong> Bank statement descriptors don't apply to blockchain transactions. This field is retained for API compatibility.",
              },
              {
                name: 'status',
                type: 'enum',
                description: 'Current status of the payout.',
                enumValues: [
                  {
                    value: 'pending',
                    description:
                      'The payout has been created and is waiting to be sent.',
                  },
                  {
                    value: 'processing',
                    description:
                      'The payout is being prepared for blockchain submission.',
                  },
                  {
                    value: 'in_transit',
                    description:
                      'The payout has been submitted to the Solana blockchain and is awaiting confirmation.',
                  },
                  {
                    value: 'paid',
                    description:
                      'The payout has been confirmed on the blockchain.',
                  },
                  {
                    value: 'failed',
                    description:
                      'The payout failed. Check <code>failure_code</code> and <code>failure_message</code> for details.',
                  },
                  {
                    value: 'canceled',
                    description: 'The payout was canceled before it was sent.',
                  },
                ],
              },
              {
                name: 'type',
                type: 'string',
                description:
                  'The destination type. Always <code>wallet</code> for Zoneless USDC payouts.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe uses <code>bank_account</code> or <code>card</code>. Zoneless uses <code>wallet</code> for Solana wallets.',
              },
            ],
            moreAttributes: [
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
            title: 'THE PAYOUT OBJECT',
            code: '{\n  "id": "po_z_1Nv0FGQ9RKHgCVdK",\n  "object": "payout",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "amount": 110000,\n  "arrival_date": 1704067200,\n  "automatic": false,\n  "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Weekly seller payout",\n  "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": true,\n  "metadata": {\n    "network": "solana-mainnet",\n    "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "gas_fee": 0,\n    "gas_fee_currency": "sol"\n  },\n  "method": "instant",\n  "source_type": "wallet",\n  "statement_descriptor": null,\n  "status": "paid",\n  "type": "wallet",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a payout',
    description:
      'Sends funds from a connected account\'s balance to their Solana wallet. The connected account\'s balance must cover the payout amount, or you receive an "Insufficient Funds" error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/create',
    endpoints: [{ method: 'POST', path: '/v1/payouts' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Platform requirements: ',
            text: "Your platform's wallet must have sufficient USDC to cover the payout amount, plus SOL for network fees. Zoneless transfers USDC from the platform wallet to the connected account's wallet.",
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
                  'A positive integer in cents representing how much to payout.',
                required: true,
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Defaults to <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless uses <code>usdc</code> for USDC stablecoin payouts.',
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
                  "The ID of an external wallet to send the payout to. If not provided, the account's default external wallet is used.",
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe uses bank account or card IDs. Zoneless uses external wallet IDs (<code>wa_z_</code> prefix).',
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
                name: 'method',
                type: 'enum',
                description:
                  'The method used to send this payout. Defaults to <code>instant</code>.',
                enumValues: [
                  {
                    value: 'standard',
                    description: 'Standard transfer timing.',
                  },
                  {
                    value: 'instant',
                    description:
                      'Immediate transfer to the destination wallet.',
                  },
                ],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'A string for internal reference, up to 22 characters. It is stored for record-keeping but does not appear on blockchain transactions.',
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
            text: 'Returns a <code>Payout</code> object if the call succeeds. The payout is created in <code>pending</code> status in both test and live mode. Process it with the <a href="/payouts/build">build</a> and <a href="/payouts/broadcast">broadcast</a> endpoints, or with the SDK helpers that wrap them. Simulated test mode still requires this step; broadcast the unsigned transaction instead of a signed one.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payouts' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payouts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Zoneless-Account: acct_z_1Nv0FGQ9RKHgCVdK" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 110000,\n    "currency": "usdc"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst payout = await zoneless.payouts.create(\n  {\n    amount: 110000,\n    currency: 'usdc',\n  },\n  {\n    zonelessAccount: 'acct_z_1Nv0FGQ9RKHgCVdK',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayout = client.v1.payouts.create(\n  {"amount": 110000, "currency": "usdc"},\n  {"zoneless_account": "acct_z_1Nv0FGQ9RKHgCVdK"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$payout = $zoneless->payouts->create(\n  [\n    'amount' => 110000,\n    'currency' => 'usdc',\n  ],\n  ['zoneless_account' => 'acct_z_1Nv0FGQ9RKHgCVdK']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "po_z_1Nv0FGQ9RKHgCVdK",\n  "object": "payout",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "amount": 110000,\n  "arrival_date": 1704067200,\n  "automatic": false,\n  "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Weekly seller payout",\n  "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": true,\n  "metadata": {\n    "network": "solana-mainnet",\n    "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "gas_fee": 0,\n    "gas_fee_currency": "sol"\n  },\n  "method": "instant",\n  "source_type": "wallet",\n  "statement_descriptor": null,\n  "status": "paid",\n  "type": "wallet",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a payout',
    description:
      'Updates the specified payout. This request only accepts <code>metadata</code>.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/update',
    endpoints: [{ method: 'POST', path: '/v1/payouts/:payout' }],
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
            text: 'Returns the <code>Payout</code> object if the update succeeds. This call raises an error if update parameters are invalid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payouts/:payout' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payouts/po_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst payout = await zoneless.payouts.update(\n  'po_z_1Nv0FGQ9RKHgCVdK',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayout = client.v1.payouts.update(\n  "po_z_1Nv0FGQ9RKHgCVdK",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$payout = $zoneless->payouts->update(\n  'po_z_1Nv0FGQ9RKHgCVdK',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "po_z_1Nv0FGQ9RKHgCVdK",\n  "object": "payout",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "amount": 110000,\n  "arrival_date": 1704067200,\n  "automatic": false,\n  "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Weekly seller payout",\n  "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": true,\n  "metadata": {\n    "network": "solana-mainnet",\n    "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "gas_fee": 0,\n    "gas_fee_currency": "sol"\n  },\n  "method": "instant",\n  "source_type": "wallet",\n  "statement_descriptor": null,\n  "status": "paid",\n  "type": "wallet",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a payout',
    description:
      'Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/payouts/:payout' }],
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
            text: 'Returns a <code>Payout</code> object if you provide a valid identifier. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/payouts/:payout' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payouts/po_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst payout = await zoneless.payouts.retrieve('po_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayout = client.v1.payouts.retrieve("po_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$payout = $zoneless->payouts->retrieve('po_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "po_z_1Nv0FGQ9RKHgCVdK",\n  "object": "payout",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "amount": 110000,\n  "arrival_date": 1704067200,\n  "automatic": false,\n  "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Weekly seller payout",\n  "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": true,\n  "metadata": {\n    "network": "solana-mainnet",\n    "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "gas_fee": 0,\n    "gas_fee_currency": "sol"\n  },\n  "method": "instant",\n  "source_type": "wallet",\n  "statement_descriptor": null,\n  "status": "paid",\n  "type": "wallet",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all payouts',
    description:
      'Returns a list of existing payouts sent to connected account wallets. The payouts are returned in sorted order, with the most recently created payouts appearing first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/list',
    endpoints: [{ method: 'GET', path: '/v1/payouts' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'arrival_date',
                type: 'integer | object',
                description:
                  'Only return payouts that arrived during the given date interval.',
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
                name: 'destination',
                type: 'string',
                description:
                  'The ID of an external wallet. Only return payouts sent to this wallet.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'Only return payouts that have the given status.',
                enumValues: [
                  'pending',
                  'in_transit',
                  'paid',
                  'failed',
                  'canceled',
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return payouts that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> payouts, starting after payout <code>starting_after</code>. Each entry in the array is a separate <code>Payout</code> object. If no other payouts are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/payouts' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/payouts?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst payouts = await zoneless.payouts.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayouts = client.v1.payouts.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$payouts = $zoneless->payouts->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/payouts",\n  "has_more": false,\n  "data": [\n    {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a payout',
    description:
      "Cancels a previously created payout if its status is <code>pending</code>, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.",
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/cancel',
    endpoints: [{ method: 'POST', path: '/v1/payouts/:payout/cancel' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Important: ',
            text: 'Payouts can only be canceled while in <code>pending</code> status. Once a payout transitions to <code>in_transit</code> or <code>paid</code>, it cannot be canceled or reversed. Blockchain transactions are final.',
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
            text: 'Returns the <code>Payout</code> object with <code>status</code> set to <code>canceled</code> if the cancellation succeeds. Returns an error if the payout has already been sent or is not in <code>pending</code> status.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payouts/:payout/cancel' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/payouts/po_z_1Nv0FGQ9RKHgCVdK/cancel \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst payout = await zoneless.payouts.cancel('po_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayout = client.v1.payouts.cancel("po_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$payout = $zoneless->payouts->cancel('po_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "po_z_1Nv0FGQ9RKHgCVdK",\n  "object": "payout",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "amount": 110000,\n  "arrival_date": 1704067200,\n  "automatic": false,\n  "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n  "created": 1704067200,\n  "currency": "usdc",\n  "description": "Weekly seller payout",\n  "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "livemode": true,\n  "metadata": {\n    "network": "solana-mainnet",\n    "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n    "gas_fee": 0,\n    "gas_fee_currency": "sol"\n  },\n  "method": "instant",\n  "source_type": "wallet",\n  "statement_descriptor": null,\n  "status": "paid",\n  "type": "wallet",\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'build',
    title: 'Build a payout batch',
    description:
      "Builds an unsigned batch payout transaction for multiple pending payouts. This enables self-custodial payouts: sign the returned Solana transaction locally with your platform's wallet, then submit it with the broadcast endpoint.",
    endpoints: [{ method: 'POST', path: '/v1/payouts/build' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign payout transactions with its own wallet, so its secret key never leaves your servers.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Self-custodial signing: ',
            text: 'This endpoint returns an unsigned Solana transaction. Sign it locally with your platform\'s secret key, then use the <a href="/payouts/broadcast">broadcast endpoint</a> to submit it to the blockchain.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'payouts',
                type: 'array of strings',
                description:
                  'The IDs of the pending payouts to include in the batch transaction. Maximum 10 payouts per batch.',
                required: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>payout_batch_build</code> object containing the unsigned transaction (base64-encoded), the blockhash, estimated fees, and the payout objects included in the batch. In live mode, this call raises an error and leaves the payouts <code>pending</code> if the platform wallet lacks the USDC for the batch or the SOL for network fees, or if a destination is the platform wallet itself.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'Response attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'object',
                type: 'string',
                description: "String representing the object's type.",
              },
              {
                name: 'unsigned_transaction',
                type: 'string',
                description: 'Base64-encoded unsigned Solana transaction.',
              },
              {
                name: 'estimated_fee_lamports',
                type: 'integer',
                description: 'Estimated transaction fee in lamports.',
              },
              {
                name: 'blockhash',
                type: 'string',
                description: 'Blockhash used for the transaction.',
              },
              {
                name: 'last_valid_block_height',
                type: 'integer',
                description:
                  'Block height after which the transaction expires.',
              },
              {
                name: 'payouts',
                type: 'array of objects',
                description:
                  'Array of payout objects included in the transaction.',
                enumNote:
                  'See the <a href="/payouts/object">Payout object</a>.',
              },
              {
                name: 'total_amount',
                type: 'integer',
                description: 'Total amount in cents being paid out.',
              },
              {
                name: 'recipients_count',
                type: 'integer',
                description: 'Number of recipients in the transaction.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payouts/build' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payouts/build \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "payouts": [\n      "po_z_1Nv0FGQ9RKHgCVdK",\n      "po_z_2Xw1GHR0SKIiDWeL"\n    ]\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.payouts.build({\n  payouts: ['po_z_1Nv0FGQ9RKHgCVdK', 'po_z_2Xw1GHR0SKIiDWeL'],\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.payouts.build({\n  "payouts": ["po_z_1Nv0FGQ9RKHgCVdK", "po_z_2Xw1GHR0SKIiDWeL"],\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->payouts->build([\n  'payouts' => [\n    'po_z_1Nv0FGQ9RKHgCVdK',\n    'po_z_2Xw1GHR0SKIiDWeL',\n  ],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "payout_batch_build",\n  "unsigned_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...",\n  "estimated_fee_lamports": 5000,\n  "blockhash": "GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi",\n  "last_valid_block_height": 158436852,\n  "payouts": [\n    {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {},\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "pending",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    {\n      "id": "po_z_2Xw1GHR0SKIiDWeL",\n      "object": "payout",\n      "account": "acct_z_2Xw1GHR0SKIiDWeL",\n      "amount": 50000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_2Xw1GHR0SKIiDWeL",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": null,\n      "destination": "wa_z_2Xw1GHR0SKIiDWeL",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {},\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "pending",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ],\n  "total_amount": 160000,\n  "recipients_count": 2\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'broadcast',
    title: 'Broadcast a payout batch',
    description:
      'Broadcasts a signed batch payout transaction to the Solana network, once it is checked to pay each payout and nobody else, and updates all included payouts to <code>paid</code> or <code>failed</code>. The transaction must be the signed form of the one returned by the build endpoint.',
    endpoints: [{ method: 'POST', path: '/v1/payouts/broadcast' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign payout transactions with its own wallet, so its secret key never leaves your servers.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Important: ',
            text: 'The transaction must be signed before calling this endpoint. Use your Solana wallet to sign the <code>unsigned_transaction</code> returned by the <a href="/payouts/build">build endpoint</a>.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'blockhash',
                type: 'string',
                description:
                  'The blockhash used when building the transaction. Pass the <code>blockhash</code> value returned by the build endpoint to avoid a redundant lookup.',
              },
              {
                name: 'last_valid_block_height',
                type: 'integer',
                description:
                  'The last valid block height for the transaction. Pass the <code>last_valid_block_height</code> value returned by the build endpoint.',
              },
              {
                name: 'payouts',
                type: 'array of strings',
                description:
                  'The IDs of the payouts included in the transaction. Must match the payouts used in the build request.',
                required: true,
              },
              {
                name: 'signed_transaction',
                type: 'string',
                description:
                  "The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint using your platform's Solana wallet.",
                required: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>payout_batch_broadcast</code> object containing the transaction signature, status, viewer URL, and the updated payout objects. Every payout has its status set to <code>paid</code> on success, or <code>failed</code> if the transaction failed.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'If the network does not answer in time, the status is <code>in_transit</code>: the amounts stay off the balances, since the transaction may still land. Broadcast the same signed transaction again to find out, and do not create the payouts again.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Once the payouts are settled, Zoneless sends a <code>payout.paid</code> or <code>payout.failed</code> event for each payout in the batch. If the transaction does not pay the payouts as they were built, this call raises an error and leaves them <code>pending</code>.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'Response attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'object',
                type: 'string',
                description: "String representing the object's type.",
              },
              {
                name: 'signature',
                type: 'string',
                description: 'Transaction signature on Solana.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'What became of the transaction.',
                enumValues: [
                  {
                    value: 'paid',
                    description:
                      'The transaction was confirmed, and the payouts are paid.',
                  },
                  {
                    value: 'failed',
                    description:
                      'The transaction did not go through, and the payouts have failed.',
                  },
                  {
                    value: 'in_transit',
                    description:
                      'The network has not answered yet. Broadcast the same signed transaction again to find out.',
                  },
                ],
              },
              {
                name: 'viewer_url',
                type: 'string',
                description: 'URL to view the transaction on Solana Explorer.',
              },
              {
                name: 'payouts',
                type: 'array of objects',
                description: 'Array of updated payout objects.',
                enumNote:
                  'See the <a href="/payouts/object">Payout object</a>.',
              },
              {
                name: 'failure_message',
                type: 'string',
                description: 'Error message if the transaction failed.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payouts/broadcast' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payouts/broadcast \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "signed_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...",\n    "payouts": [\n      "po_z_1Nv0FGQ9RKHgCVdK",\n      "po_z_2Xw1GHR0SKIiDWeL"\n    ],\n    "blockhash": "GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi",\n    "last_valid_block_height": 158436852\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.payouts.broadcast({\n  signed_transaction: 'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...',\n  payouts: ['po_z_1Nv0FGQ9RKHgCVdK', 'po_z_2Xw1GHR0SKIiDWeL'],\n  blockhash: 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi',\n  last_valid_block_height: 158436852,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.payouts.broadcast({\n  "signed_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...",\n  "payouts": ["po_z_1Nv0FGQ9RKHgCVdK", "po_z_2Xw1GHR0SKIiDWeL"],\n  "blockhash": "GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi",\n  "last_valid_block_height": 158436852,\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->payouts->broadcast([\n  'signed_transaction' => 'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...',\n  'payouts' => [\n    'po_z_1Nv0FGQ9RKHgCVdK',\n    'po_z_2Xw1GHR0SKIiDWeL',\n  ],\n  'blockhash' => 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi',\n  'last_valid_block_height' => 158436852,\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "payout_batch_broadcast",\n  "signature": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n  "status": "paid",\n  "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n  "payouts": [\n    {\n      "id": "po_z_1Nv0FGQ9RKHgCVdK",\n      "object": "payout",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "amount": 110000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_1Nv0FGQ9RKHgCVdK",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": "Weekly seller payout",\n      "destination": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    },\n    {\n      "id": "po_z_2Xw1GHR0SKIiDWeL",\n      "object": "payout",\n      "account": "acct_z_2Xw1GHR0SKIiDWeL",\n      "amount": 50000,\n      "arrival_date": 1704067200,\n      "automatic": false,\n      "balance_transaction": "txn_z_2Xw1GHR0SKIiDWeL",\n      "created": 1704067200,\n      "currency": "usdc",\n      "description": null,\n      "destination": "wa_z_2Xw1GHR0SKIiDWeL",\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "livemode": true,\n      "metadata": {\n        "network": "solana-mainnet",\n        "blockchain_tx": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "viewer_url": "https://solscan.io/tx/5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",\n        "gas_fee": 0,\n        "gas_fee_currency": "sol"\n      },\n      "method": "instant",\n      "source_type": "wallet",\n      "statement_descriptor": null,\n      "status": "paid",\n      "type": "wallet",\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
      {
        left: [
          { type: 'heading', level: 2, text: 'Using SDK helper functions' },
          {
            type: 'paragraph',
            text: 'Every SDK has two helpers that find the payouts with the status <code>pending</code>, build the transaction, sign it on your server and broadcast it. For most platforms they are the simplest way to send payouts.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'processAll()' },
          {
            type: 'paragraph',
            text: 'Sends all of them, in batches of up to 10, until none remain. Returns an array of results, one per batch. In Python it is <code>process_all()</code>.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'processBatch()' },
          {
            type: 'paragraph',
            text: 'Sends one batch of up to 10. The result has a <code>has_more</code> flag that says whether more payouts remain. In Python it is <code>process_batch()</code>.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'If the status of a result is <code>in_transit</code>, the network has not answered yet. Keep the <code>signed_transaction</code> of the result, and broadcast it again to find out what became of it.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            title: 'SEND ALL OF THEM',
            tabs: [
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst results = await zoneless.payouts.processAll(\n  process.env.SOLANA_SECRET_KEY\n);\n\nfor (const result of results) {\n  console.log(result.status, result.payouts.length);\n}",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'import os\nfrom zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresults = client.v1.payouts.process_all(os.environ["SOLANA_SECRET_KEY"])\n\nfor result in results:\n    print(result.status, len(result.payouts))',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$results = $zoneless->payouts->processAll(getenv('SOLANA_SECRET_KEY'));\n\nforeach ($results as $result) {\n  echo $result->status, ' ', count($result->payouts), PHP_EOL;\n}",
              },
            ],
          },
          {
            type: 'code',
            title: 'SEND ONE BATCH',
            tabs: [
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.payouts.processBatch(\n  process.env.SOLANA_SECRET_KEY\n);\n\nconsole.log(result.status, result.has_more);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'import os\nfrom zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.payouts.process_batch(os.environ["SOLANA_SECRET_KEY"])\n\nprint(result.status, result.has_more)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->payouts->processBatch(getenv('SOLANA_SECRET_KEY'));\n\necho $result->status;",
              },
            ],
          },
        ],
      },
    ],
  },
];
