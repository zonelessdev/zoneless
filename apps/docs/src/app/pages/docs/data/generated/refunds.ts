// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const REFUNDS_SUBSECTION: DocSubSection = {
  id: 'refunds',
  title: 'Refunds',
  children: [
    { id: 'object', title: 'The Refund object' },
    { id: 'create', title: 'Create a refund' },
    { id: 'update', title: 'Update a refund' },
    { id: 'retrieve', title: 'Retrieve a refund' },
    { id: 'list', title: 'List all refunds' },
    { id: 'cancel', title: 'Cancel a refund' },
    { id: 'build', title: 'Build a refund batch' },
    { id: 'broadcast', title: 'Broadcast a refund batch' },
  ],
};

export const REFUNDS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Refund object',
    description:
      'A Refund object sends all or part of a payment back to the wallet that paid it. You can refund a payment in parts, until its whole amount has been refunded.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/refunds',
        pageId: 'create',
        title: 'Create a refund',
      },
      {
        method: 'POST',
        path: '/v1/refunds/:refund',
        pageId: 'update',
        title: 'Update a refund',
      },
      {
        method: 'GET',
        path: '/v1/refunds/:refund',
        pageId: 'retrieve',
        title: 'Retrieve a refund',
      },
      {
        method: 'GET',
        path: '/v1/refunds',
        pageId: 'list',
        title: 'List all refunds',
      },
      {
        method: 'POST',
        path: '/v1/refunds/:refund/cancel',
        pageId: 'cancel',
        title: 'Cancel a refund',
      },
      {
        method: 'POST',
        path: '/v1/refunds/build',
        pageId: 'build',
        title: 'Build a refund batch',
      },
      {
        method: 'POST',
        path: '/v1/refunds/broadcast',
        pageId: 'broadcast',
        title: 'Broadcast a refund batch',
      },
    ],
    events: [
      {
        name: 'charge.refund.updated',
        type: 'event',
        description:
          'Occurs whenever a refund of a charge is updated, which includes when it succeeds, fails or is canceled.',
      },
      {
        name: 'refund.created',
        type: 'event',
        description: 'Occurs whenever a refund is created.',
      },
      {
        name: 'refund.failed',
        type: 'event',
        description:
          'Occurs whenever the transaction of a refund does not go through. The amount is back on your available balance.',
      },
      {
        name: 'refund.updated',
        type: 'event',
        description:
          'Occurs whenever a refund is updated, which includes when it is sent, succeeds or is canceled.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Signing refunds: ',
            text: 'Creating a refund does not send it. The refund has the status <code>requires_action</code> until your platform wallet signs its transaction, with the <a href="/refunds/build">build</a> and <a href="/refunds/broadcast">broadcast</a> endpoints or with the SDK helpers that wrap them. You can cancel it until then. The Refund button on the page of a payment in the Platform Dashboard creates a refund and sends it.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Your balance: ',
            text: 'The amount leaves your available balance when you create the refund, and comes back if the refund fails or you cancel it. Your wallet pays the network fee in SOL, which is not taken from the amount.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Connected accounts: ',
            text: 'A refund is paid from the balance of your platform. It does not take back what you transferred to a connected account.',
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
                  'Unique identifier for the object. Zoneless refund IDs are prefixed with <code>re_z_</code>.',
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
                description: 'The amount of the refund, in cents.',
              },
              {
                name: 'balance_transaction',
                type: 'string',
                description:
                  'The balance transaction that took the amount of the refund off your balance.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'charge',
                type: 'string',
                description: 'The ID of the charge that is refunded.',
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
                  'Currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the customer whose payment is refunded, if the charge has one.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'destination_details',
                type: 'object',
                description:
                  'Where the refund is sent, and the transaction that sends it.',
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of destination. For Zoneless, this is <code>crypto</code>.',
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description: 'The details of a refund sent to a wallet.',
                    children: [
                      {
                        name: 'reference',
                        type: 'string',
                        description:
                          'The signature of the Solana transaction that sends the refund. It is <code>null</code> until you broadcast the transaction.',
                        nullable: true,
                      },
                      {
                        name: 'wallet_address',
                        type: 'string',
                        description:
                          '<strong>Zoneless extension:</strong> The address of the wallet the refund is sent to, which is the wallet that paid.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'failure_balance_transaction',
                type: 'string',
                description:
                  'The balance transaction that put the amount back on your balance, after the refund failed or was canceled.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'failure_reason',
                type: 'enum',
                description:
                  'Why the refund did not reach the customer, if it failed or was canceled.',
                nullable: true,
                enumValues: [
                  {
                    value: 'declined',
                    description:
                      'The transaction of the refund was not accepted on chain.',
                  },
                  {
                    value: 'merchant_request',
                    description: 'You canceled the refund.',
                  },
                ],
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'next_action',
                type: 'object',
                description:
                  'What you have to do for the refund to be sent, while its status is <code>requires_action</code>.',
                nullable: true,
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of action. For Zoneless, this is <code>sign_transaction</code>.',
                  },
                ],
              },
              {
                name: 'payment_intent',
                type: 'string',
                description:
                  'The ID of the PaymentIntent that is refunded, if the charge has one.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  'The ID of the payment method that paid the charge, if it has one.',
                nullable: true,
              },
              {
                name: 'pending_reason',
                type: 'enum',
                description: 'Why the refund is <code>pending</code>.',
                nullable: true,
              },
              {
                name: 'reason',
                type: 'enum',
                description:
                  'Why the payment was refunded, if you gave a reason.',
                nullable: true,
                enumValues: [
                  {
                    value: 'duplicate',
                    description: 'The customer was charged twice.',
                  },
                  {
                    value: 'fraudulent',
                    description: 'The payment was fraudulent.',
                  },
                  {
                    value: 'requested_by_customer',
                    description: 'The customer asked for the refund.',
                  },
                ],
              },
              {
                name: 'receipt_number',
                type: 'string',
                description:
                  'The number of the refund on the receipts that are emailed for it.',
                nullable: true,
              },
              {
                name: 'source_transfer_reversal',
                type: 'string',
                description:
                  'The transfer reversal that goes with the refund, if the charge came from another account.',
                nullable: true,
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the refund.',
                enumValues: [
                  {
                    value: 'canceled',
                    description:
                      'You canceled the refund before you signed it.',
                  },
                  {
                    value: 'failed',
                    description:
                      'The transaction did not go through, and the amount is back on your balance.',
                  },
                  {
                    value: 'pending',
                    description:
                      'The transaction was sent and has not been confirmed yet.',
                  },
                  {
                    value: 'requires_action',
                    description:
                      'The refund waits for you to sign its transaction.',
                  },
                  {
                    value: 'succeeded',
                    description: 'The wallet that paid has the money back.',
                  },
                ],
              },
              {
                name: 'transfer_reversal',
                type: 'string',
                description:
                  'The transfer reversal that goes with the refund, if it took a transfer back.',
                nullable: true,
              },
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
            title: 'THE REFUND OBJECT',
            code: '{\n  "id": "re_z_4Tq8NcVw2RyKjLmX",\n  "object": "refund",\n  "amount": 1800,\n  "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "created": 1716321048,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "destination_details": {\n    "type": "crypto",\n    "crypto": {\n      "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n      "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n    }\n  },\n  "failure_balance_transaction": null,\n  "failure_reason": null,\n  "metadata": {},\n  "next_action": null,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "pending_reason": null,\n  "reason": "requested_by_customer",\n  "receipt_number": null,\n  "source_transfer_reversal": null,\n  "status": "succeeded",\n  "transfer_reversal": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a refund',
    description:
      'Refunds a payment that has succeeded, named by its charge or its PaymentIntent. Give an <code>amount</code> to refund part of it. You can do so more than once, until the whole payment has been refunded.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/create',
    endpoints: [{ method: 'POST', path: '/v1/refunds' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Platform requirements: ',
            text: "Your platform's available balance must cover the refund. To send it, your platform's wallet needs the USDC, and SOL for the network fee.",
            html: true,
          },
          {
            type: 'paragraph',
            text: 'The refund goes to the wallet that paid.',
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
                  'A positive integer in cents representing how much of the payment to refund. It cannot be more than what is left to refund. Defaults to all that is left.',
              },
              {
                name: 'charge',
                type: 'string',
                description: 'The ID of the charge to refund.',
                required: true,
                requiredText: 'Required unless `payment_intent` is provided',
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
              {
                name: 'payment_intent',
                type: 'string',
                description: 'The ID of the PaymentIntent to refund.',
                required: true,
                requiredText: 'Required unless `charge` is provided',
              },
              {
                name: 'reason',
                type: 'enum',
                description: 'Why you refund the payment.',
                enumValues: [
                  {
                    value: 'duplicate',
                    description: 'The customer was charged twice.',
                  },
                  {
                    value: 'fraudulent',
                    description: 'The payment was fraudulent.',
                  },
                  {
                    value: 'requested_by_customer',
                    description: 'The customer asked for the refund.',
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Refund</code> object, with the status <code>requires_action</code>. Send it with the <a href="/refunds/build">build</a> and <a href="/refunds/broadcast">broadcast</a> endpoints, or with the SDK helpers that call both.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Raises an error if the payment has already been refunded in full, if the amount is more than what is left of it, or if your available balance does not cover it.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/refunds' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/refunds \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n    "amount": 1800\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refund = await zoneless.refunds.create({\n  charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n  amount: 1800,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefund = client.v1.refunds.create({\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "amount": 1800,\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refund = $zoneless->refunds->create([\n  'charge' => 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n  'amount' => 1800,\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "re_z_4Tq8NcVw2RyKjLmX",\n  "object": "refund",\n  "amount": 1800,\n  "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "created": 1716321048,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "destination_details": {\n    "type": "crypto",\n    "crypto": {\n      "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n      "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n    }\n  },\n  "failure_balance_transaction": null,\n  "failure_reason": null,\n  "metadata": {},\n  "next_action": null,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "pending_reason": null,\n  "reason": "requested_by_customer",\n  "receipt_number": null,\n  "source_transfer_reversal": null,\n  "status": "succeeded",\n  "transfer_reversal": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a refund',
    description:
      'Updates the <code>metadata</code> of a refund. Nothing else of a refund can be changed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/update',
    endpoints: [{ method: 'POST', path: '/v1/refunds/:refund' }],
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
            text: 'Returns the <code>Refund</code> object if the update succeeds. Raises an error if a parameter is not valid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/refunds/:refund' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/refunds/re_z_4Tq8NcVw2RyKjLmX \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "ticket": "7714"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refund = await zoneless.refunds.update(\n  're_z_4Tq8NcVw2RyKjLmX',\n  {\n    metadata: {\n      ticket: '7714',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefund = client.v1.refunds.update(\n  "re_z_4Tq8NcVw2RyKjLmX",\n  {"metadata": {"ticket": "7714"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refund = $zoneless->refunds->update(\n  're_z_4Tq8NcVw2RyKjLmX',\n  ['metadata' => ['ticket' => '7714']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "re_z_4Tq8NcVw2RyKjLmX",\n  "object": "refund",\n  "amount": 1800,\n  "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "created": 1716321048,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "destination_details": {\n    "type": "crypto",\n    "crypto": {\n      "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n      "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n    }\n  },\n  "failure_balance_transaction": null,\n  "failure_reason": null,\n  "metadata": {},\n  "next_action": null,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "pending_reason": null,\n  "reason": "requested_by_customer",\n  "receipt_number": null,\n  "source_transfer_reversal": null,\n  "status": "succeeded",\n  "transfer_reversal": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a refund',
    description: 'Retrieves the details of an existing refund.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/refunds/:refund' }],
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
            text: 'Returns the <code>Refund</code> object if you give a valid ID. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/refunds/:refund' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/refunds/re_z_4Tq8NcVw2RyKjLmX \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refund = await zoneless.refunds.retrieve('re_z_4Tq8NcVw2RyKjLmX');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefund = client.v1.refunds.retrieve("re_z_4Tq8NcVw2RyKjLmX")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refund = $zoneless->refunds->retrieve('re_z_4Tq8NcVw2RyKjLmX');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "re_z_4Tq8NcVw2RyKjLmX",\n  "object": "refund",\n  "amount": 1800,\n  "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "created": 1716321048,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "destination_details": {\n    "type": "crypto",\n    "crypto": {\n      "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n      "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n    }\n  },\n  "failure_balance_transaction": null,\n  "failure_reason": null,\n  "metadata": {},\n  "next_action": null,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "pending_reason": null,\n  "reason": "requested_by_customer",\n  "receipt_number": null,\n  "source_transfer_reversal": null,\n  "status": "succeeded",\n  "transfer_reversal": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all refunds',
    description:
      'Returns a list of your refunds, the newest first. A charge also holds its 10 newest refunds in its <code>refunds</code> property.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/list',
    endpoints: [{ method: 'GET', path: '/v1/refunds' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'charge',
                type: 'string',
                description: 'Only return refunds of the charge with this ID.',
              },
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return refunds that were created during the given date interval.',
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
                name: 'payment_intent',
                type: 'string',
                description:
                  'Only return refunds of the PaymentIntent with this ID.',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  '<strong>Zoneless extension:</strong> Only return refunds that have the given status.',
                enumValues: [
                  'canceled',
                  'failed',
                  'pending',
                  'requires_action',
                  'succeeded',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that holds up to <code>limit</code> refunds, starting after the refund <code>starting_after</code>. If there are no more refunds, the array is empty. Raises an error if you give a charge or a PaymentIntent that does not exist.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/refunds' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/refunds?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refunds = await zoneless.refunds.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefunds = client.v1.refunds.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refunds = $zoneless->refunds->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/refunds",\n  "has_more": false,\n  "data": [\n    {\n      "id": "re_z_4Tq8NcVw2RyKjLmX",\n      "object": "refund",\n      "amount": 1800,\n      "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n      "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n      "created": 1716321048,\n      "currency": "usdc",\n      "customer": "cus_z_NffrFeUfNV2Hib",\n      "destination_details": {\n        "type": "crypto",\n        "crypto": {\n          "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n          "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n        }\n      },\n      "failure_balance_transaction": null,\n      "failure_reason": null,\n      "metadata": {},\n      "next_action": null,\n      "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "pending_reason": null,\n      "reason": "requested_by_customer",\n      "receipt_number": null,\n      "source_transfer_reversal": null,\n      "status": "succeeded",\n      "transfer_reversal": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a refund',
    description:
      'Cancels a refund that has the status <code>requires_action</code>, and puts its amount back on your available balance. A refund that has been sent cannot be canceled.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/cancel',
    endpoints: [{ method: 'POST', path: '/v1/refunds/:refund/cancel' }],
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
            text: 'Returns the <code>Refund</code> object with the status <code>canceled</code>. Raises an error if the refund no longer waits to be signed.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/refunds/:refund/cancel' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/refunds/re_z_4Tq8NcVw2RyKjLmX/cancel \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refund = await zoneless.refunds.cancel('re_z_4Tq8NcVw2RyKjLmX');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefund = client.v1.refunds.cancel("re_z_4Tq8NcVw2RyKjLmX")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refund = $zoneless->refunds->cancel('re_z_4Tq8NcVw2RyKjLmX');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "re_z_4Tq8NcVw2RyKjLmX",\n  "object": "refund",\n  "amount": 1800,\n  "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n  "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "created": 1716321048,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "destination_details": {\n    "type": "crypto",\n    "crypto": {\n      "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n      "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n    }\n  },\n  "failure_balance_transaction": null,\n  "failure_reason": null,\n  "metadata": {},\n  "next_action": null,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "pending_reason": null,\n  "reason": "requested_by_customer",\n  "receipt_number": null,\n  "source_transfer_reversal": null,\n  "status": "succeeded",\n  "transfer_reversal": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'build',
    title: 'Build a refund batch',
    description:
      'Builds the unsigned transaction that sends up to 10 refunds from your platform wallet to the wallets that paid. Each refund must have the status <code>requires_action</code>.',
    endpoints: [{ method: 'POST', path: '/v1/refunds/build' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign refunds with its own wallet, so its secret key never leaves your servers.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Self-custodial signing: ',
            text: 'Sign the transaction with your platform\'s secret key on your own server, then send it with the <a href="/refunds/broadcast">broadcast endpoint</a>. Do so within about a minute, after which Solana no longer accepts it. You can build another for the same refunds.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'refunds',
                type: 'array of strings',
                description:
                  'The IDs of the refunds to send in one transaction, each with the status <code>requires_action</code>. Maximum 10 refunds per batch.',
                required: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>refund_batch_build</code> object with the unsigned transaction, its estimated network fee, and the refunds it sends. Raises an error, and leaves the refunds as they are, if your platform wallet lacks the USDC for them or the SOL for the fee.',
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
                description:
                  'The unsigned Solana transaction, as a base64-encoded string.',
              },
              {
                name: 'estimated_fee_lamports',
                type: 'integer',
                description:
                  'The network fee of the transaction, as estimated, in lamports. Your wallet pays it.',
              },
              {
                name: 'blockhash',
                type: 'string',
                description: 'The blockhash the transaction was built with.',
              },
              {
                name: 'last_valid_block_height',
                type: 'integer',
                description:
                  'The block height after which the transaction can no longer be sent.',
              },
              {
                name: 'refunds',
                type: 'array of objects',
                description: 'The refunds the transaction sends.',
                enumNote:
                  'See the <a href="/refunds/object">Refund object</a>.',
              },
              {
                name: 'total_amount',
                type: 'integer',
                description: 'The total of the refunds, in cents.',
              },
              {
                name: 'recipients_count',
                type: 'integer',
                description: 'The number of transfers in the transaction.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/refunds/build' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/refunds/build \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "refunds": [\n      "re_z_4Tq8NcVw2RyKjLmX",\n      "re_z_4Tq9FhZs5UbGdWqE"\n    ]\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.refunds.build({\n  refunds: ['re_z_4Tq8NcVw2RyKjLmX', 're_z_4Tq9FhZs5UbGdWqE'],\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.refunds.build({\n  "refunds": ["re_z_4Tq8NcVw2RyKjLmX", "re_z_4Tq9FhZs5UbGdWqE"],\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->refunds->build([\n  'refunds' => [\n    're_z_4Tq8NcVw2RyKjLmX',\n    're_z_4Tq9FhZs5UbGdWqE',\n  ],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "refund_batch_build",\n  "unsigned_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...",\n  "estimated_fee_lamports": 5000,\n  "blockhash": "9fLw4XzQmT7sVbR2cYhKpN6gJdEuA8iW3tFoCxB5yMqP",\n  "last_valid_block_height": 271904418,\n  "refunds": [\n    {\n      "id": "re_z_4Tq8NcVw2RyKjLmX",\n      "object": "refund",\n      "amount": 1800,\n      "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n      "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n      "created": 1716321048,\n      "currency": "usdc",\n      "customer": "cus_z_NffrFeUfNV2Hib",\n      "destination_details": {\n        "type": "crypto",\n        "crypto": {\n          "reference": null,\n          "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n        }\n      },\n      "failure_balance_transaction": null,\n      "failure_reason": null,\n      "metadata": {},\n      "next_action": {\n        "type": "sign_transaction"\n      },\n      "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "pending_reason": null,\n      "reason": "requested_by_customer",\n      "receipt_number": null,\n      "source_transfer_reversal": null,\n      "status": "requires_action",\n      "transfer_reversal": null,\n      "platform_account": "acct_z_Platform123abc"\n    },\n    {\n      "id": "re_z_4Tq9FhZs5UbGdWqE",\n      "object": "refund",\n      "amount": 4200,\n      "balance_transaction": "txn_z_4Tq9FhZs5UbGnC3v",\n      "charge": "ch_z_3Np1VbTkdIwHu7ix6cW9sE5j",\n      "created": 1716321048,\n      "currency": "usdc",\n      "customer": null,\n      "destination_details": {\n        "type": "crypto",\n        "crypto": {\n          "reference": null,\n          "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n        }\n      },\n      "failure_balance_transaction": null,\n      "failure_reason": null,\n      "metadata": {},\n      "next_action": {\n        "type": "sign_transaction"\n      },\n      "payment_intent": "pi_z_3Np1VbTkdIwHu7ix4dX2rF8k",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "pending_reason": null,\n      "reason": null,\n      "receipt_number": null,\n      "source_transfer_reversal": null,\n      "status": "requires_action",\n      "transfer_reversal": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ],\n  "total_amount": 6000,\n  "recipients_count": 2\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'broadcast',
    title: 'Broadcast a refund batch',
    description:
      'Sends the signed transaction of a batch of refunds to the Solana network, and waits for it to be confirmed. The transaction must make the transfers it was built with. Otherwise the request is refused, and the refunds still wait to be signed.',
    endpoints: [{ method: 'POST', path: '/v1/refunds/broadcast' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign refunds with its own wallet, so its secret key never leaves your servers.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'A refund that stays pending: ',
            text: 'If the network does not answer in time, the <code>status</code> is <code>pending</code>, and so is that of each refund. The transaction may still go through, so do not create another refund. Broadcast the same signed transaction again, with the same refunds, to find out what became of it.',
            html: true,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Test mode: ',
            text: 'Simulated test mode takes the <code>unsigned_transaction</code> from the <a href="/refunds/build">build endpoint</a> as it is. Send <code>sim_tx_fail</code> in its place to test a refund that fails.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'refunds',
                type: 'array of strings',
                description:
                  'The IDs of the refunds the transaction sends. Must match the refunds used in the build request.',
                required: true,
              },
              {
                name: 'signed_transaction',
                type: 'string',
                description:
                  "The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint with your platform's wallet.",
                required: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>refund_batch_broadcast</code> object with the signature of the transaction, its status, and the refunds. Each refund has the status <code>succeeded</code> once the transaction is confirmed. If the transaction failed, each has the status <code>failed</code> and its amount is back on your balance.',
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
                description: 'The signature of the transaction on Solana.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'What became of the transaction.',
                enumValues: [
                  {
                    value: 'succeeded',
                    description:
                      'The transaction was confirmed, and the refunds have succeeded.',
                  },
                  {
                    value: 'failed',
                    description:
                      'The transaction did not go through, and the refunds have failed.',
                  },
                  {
                    value: 'pending',
                    description:
                      'The network has not answered yet. Broadcast the same signed transaction again to find out.',
                  },
                ],
              },
              {
                name: 'viewer_url',
                type: 'string',
                description: 'The URL of the transaction in Solana Explorer.',
              },
              {
                name: 'refunds',
                type: 'array of objects',
                description: 'The refunds, as they are after the broadcast.',
                enumNote:
                  'See the <a href="/refunds/object">Refund object</a>.',
              },
              {
                name: 'failure_message',
                type: 'string',
                description: 'Why the transaction failed, if it did.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/refunds/broadcast' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/refunds/broadcast \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "signed_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...",\n    "refunds": [\n      "re_z_4Tq8NcVw2RyKjLmX",\n      "re_z_4Tq9FhZs5UbGdWqE"\n    ]\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.refunds.broadcast({\n  signed_transaction: 'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...',\n  refunds: ['re_z_4Tq8NcVw2RyKjLmX', 're_z_4Tq9FhZs5UbGdWqE'],\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.refunds.broadcast({\n  "signed_transaction": "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...",\n  "refunds": ["re_z_4Tq8NcVw2RyKjLmX", "re_z_4Tq9FhZs5UbGdWqE"],\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->refunds->broadcast([\n  'signed_transaction' => 'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...',\n  'refunds' => [\n    're_z_4Tq8NcVw2RyKjLmX',\n    're_z_4Tq9FhZs5UbGdWqE',\n  ],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "refund_batch_broadcast",\n  "signature": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n  "status": "succeeded",\n  "viewer_url": "https://explorer.solana.com/tx/3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n  "refunds": [\n    {\n      "id": "re_z_4Tq8NcVw2RyKjLmX",\n      "object": "refund",\n      "amount": 1800,\n      "balance_transaction": "txn_z_4Tq8NcVw2RyKpB6s",\n      "charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n      "created": 1716321048,\n      "currency": "usdc",\n      "customer": "cus_z_NffrFeUfNV2Hib",\n      "destination_details": {\n        "type": "crypto",\n        "crypto": {\n          "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n          "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n        }\n      },\n      "failure_balance_transaction": null,\n      "failure_reason": null,\n      "metadata": {},\n      "next_action": null,\n      "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "pending_reason": null,\n      "reason": "requested_by_customer",\n      "receipt_number": null,\n      "source_transfer_reversal": null,\n      "status": "succeeded",\n      "transfer_reversal": null,\n      "platform_account": "acct_z_Platform123abc"\n    },\n    {\n      "id": "re_z_4Tq9FhZs5UbGdWqE",\n      "object": "refund",\n      "amount": 4200,\n      "balance_transaction": "txn_z_4Tq9FhZs5UbGnC3v",\n      "charge": "ch_z_3Np1VbTkdIwHu7ix6cW9sE5j",\n      "created": 1716321048,\n      "currency": "usdc",\n      "customer": null,\n      "destination_details": {\n        "type": "crypto",\n        "crypto": {\n          "reference": "3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4",\n          "wallet_address": "Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1"\n        }\n      },\n      "failure_balance_transaction": null,\n      "failure_reason": null,\n      "metadata": {},\n      "next_action": null,\n      "payment_intent": "pi_z_3Np1VbTkdIwHu7ix4dX2rF8k",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "pending_reason": null,\n      "reason": null,\n      "receipt_number": null,\n      "source_transfer_reversal": null,\n      "status": "succeeded",\n      "transfer_reversal": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
      {
        left: [
          { type: 'heading', level: 2, text: 'Using SDK helper functions' },
          {
            type: 'paragraph',
            text: 'Every SDK has two helpers that find the refunds with the status <code>requires_action</code>, build the transaction, sign it on your server and broadcast it. For most platforms they are the simplest way to send refunds.',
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
            text: 'Sends one batch of up to 10. The result has a <code>has_more</code> flag that says whether more refunds remain. In Python it is <code>process_batch()</code>.',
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
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst results = await zoneless.refunds.processAll(\n  process.env.SOLANA_SECRET_KEY\n);\n\nfor (const result of results) {\n  console.log(result.status, result.refunds.length);\n}",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'import os\nfrom zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresults = client.v1.refunds.process_all(os.environ["SOLANA_SECRET_KEY"])\n\nfor result in results:\n    print(result.status, len(result.refunds))',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$results = $zoneless->refunds->processAll(getenv('SOLANA_SECRET_KEY'));\n\nforeach ($results as $result) {\n  echo $result->status, ' ', count($result->refunds), PHP_EOL;\n}",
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
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst result = await zoneless.refunds.processBatch(\n  process.env.SOLANA_SECRET_KEY\n);\n\nconsole.log(result.status, result.has_more);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'import os\nfrom zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nresult = client.v1.refunds.process_batch(os.environ["SOLANA_SECRET_KEY"])\n\nprint(result.status, result.has_more)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$result = $zoneless->refunds->processBatch(getenv('SOLANA_SECRET_KEY'));\n\necho $result->status;",
              },
            ],
          },
        ],
      },
      {
        left: [
          { type: 'heading', level: 3, text: 'Sending a refund right away' },
          {
            type: 'paragraph',
            text: 'Give <code>processBatch()</code> the IDs of up to 10 refunds to send those and no others, such as the one you have just created.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'If the status of a result is <code>pending</code>, the network has not answered yet. Keep the <code>signed_transaction</code> of the result, and broadcast it again to find out what became of it.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            title: 'CREATE A REFUND AND SEND IT',
            tabs: [
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst refund = await zoneless.refunds.create({\n  charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n});\n\nconst result = await zoneless.refunds.processBatch(\n  process.env.SOLANA_SECRET_KEY,\n  { refunds: [refund.id] }\n);\n\nconsole.log(result.status);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'import os\nfrom zoneless import ZonelessClient\n\nclient = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nrefund = client.v1.refunds.create(\n    {"charge": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a"}\n)\n\nresult = client.v1.refunds.process_batch(\n    os.environ["SOLANA_SECRET_KEY"],\n    {"refunds": [refund.id]},\n)\n\nprint(result.status)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$refund = $zoneless->refunds->create([\n  'charge' => 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n]);\n\n$result = $zoneless->refunds->processBatch(\n  getenv('SOLANA_SECRET_KEY'),\n  ['refunds' => [$refund->id]]\n);\n\necho $result->status;",
              },
            ],
          },
        ],
      },
    ],
  },
];
