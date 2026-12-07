// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const EXTERNAL_WALLETS_SUBSECTION: DocSubSection = {
  id: 'external-wallets',
  title: 'External Accounts',
  children: [
    { id: 'object', title: 'The External Wallet object' },
    { id: 'create', title: 'Create an external wallet' },
    { id: 'update', title: 'Update an external wallet' },
    { id: 'retrieve', title: 'Retrieve an external wallet' },
    { id: 'list', title: 'List all external wallets' },
    { id: 'delete', title: 'Delete an external wallet' },
  ],
};

export const EXTERNAL_WALLETS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The External Wallet object',
    description:
      'External wallets are Solana wallet addresses associated with a connected account for receiving USDC payouts. They are the crypto equivalent of bank accounts in traditional payment systems.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/accounts/:account/external_accounts',
        pageId: 'create',
        title: 'Create an external wallet',
      },
      {
        method: 'POST',
        path: '/v1/accounts/:account/external_accounts/:id',
        pageId: 'update',
        title: 'Update an external wallet',
      },
      {
        method: 'GET',
        path: '/v1/accounts/:account/external_accounts/:id',
        pageId: 'retrieve',
        title: 'Retrieve an external wallet',
      },
      {
        method: 'GET',
        path: '/v1/accounts/:account/external_accounts',
        pageId: 'list',
        title: 'List all external wallets',
      },
      {
        method: 'DELETE',
        path: '/v1/accounts/:account/external_accounts/:id',
        pageId: 'delete',
        title: 'Delete an external wallet',
      },
    ],
    events: [
      {
        name: 'external_account.created',
        type: 'event',
        description:
          'Occurs whenever an external wallet is created (a Solana wallet address added to receive USDC payouts).',
      },
      {
        name: 'external_account.updated',
        type: 'event',
        description: 'Occurs whenever an external wallet is updated.',
      },
      {
        name: 'external_account.deleted',
        type: 'event',
        description: 'Occurs whenever an external wallet is deleted.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'An external wallet takes the place of a bank account. Instead of routing numbers and account numbers, you provide a Solana wallet address to receive USDC payouts.',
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
                  'Unique identifier for the object. Zoneless external wallet IDs are prefixed with <code>wa_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value. Always <code>wallet</code>.",
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe returns <code>bank_account</code>. Zoneless returns <code>wallet</code> for Solana wallets.',
              },
              {
                name: 'account',
                type: 'string',
                description: 'The Zoneless account this wallet belongs to.',
                nullable: true,
              },
              {
                name: 'account_holder_name',
                type: 'string',
                description:
                  'The name of the person or business that owns the wallet.',
                nullable: true,
              },
              {
                name: 'account_holder_type',
                type: 'enum',
                description: 'The type of entity that holds the wallet.',
                nullable: true,
                enumValues: [
                  {
                    value: 'individual',
                    description: 'A person who owns the wallet.',
                  },
                  {
                    value: 'company',
                    description: 'A business entity that owns the wallet.',
                  },
                ],
              },
              {
                name: 'available_payout_methods',
                type: 'array of enums',
                description:
                  'A set of available payout methods for this wallet. Only values from this set should be passed as the <code>method</code> when creating a payout.',
                nullable: true,
                enumValues: [
                  {
                    value: 'instant',
                    description:
                      'Immediate transfer to the wallet. Default for Solana.',
                  },
                  {
                    value: 'standard',
                    description: 'Standard transfer timing.',
                  },
                ],
                enumNote:
                  '<strong>Difference from Stripe:</strong> Solana transactions are inherently fast, so <code>instant</code> is always available.',
              },
              {
                name: 'country',
                type: 'string',
                description:
                  'Two-letter ISO code representing the country of the wallet holder.',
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
                  'Three-letter currency code representing the currency for payouts. For Zoneless, this is typically <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe uses ISO currency codes like <code>usd</code>. Zoneless uses <code>usdc</code> for USDC stablecoin.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the customer that the wallet is associated with, if applicable.',
                nullable: true,
              },
              {
                name: 'default_for_currency',
                type: 'boolean',
                description:
                  'Whether this wallet is the default external account for its currency. When creating a payout without specifying a destination, the default wallet is used.',
                nullable: true,
              },
              {
                name: 'fingerprint',
                type: 'string',
                description:
                  'Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same.',
                nullable: true,
              },
              {
                name: 'future_requirements',
                type: 'object',
                description:
                  'Information about upcoming new requirements for the wallet.',
                nullable: true,
                children: [
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      'Fields that need to be resolved to keep the wallet enabled.',
                    nullable: true,
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation and verification failures.',
                    nullable: true,
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description: 'The error code.',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'A human-readable description of the error.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description: 'The field that needs to be fixed.',
                      },
                    ],
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by the deadline.",
                    nullable: true,
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description: 'Fields that are being reviewed.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'last4',
                type: 'string',
                description: 'The last four characters of the wallet address.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe shows last 4 digits of bank account. Zoneless shows last 4 characters of the Solana wallet address.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
              },
              {
                name: 'network',
                type: 'string',
                description:
                  'The blockchain network this wallet is on. Currently always <code>solana</code>.',
              },
              {
                name: 'requirements',
                type: 'object',
                description:
                  'Information about the requirements for the wallet, including what information needs to be collected.',
                nullable: true,
                children: [
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      'Fields that need to be resolved to keep the wallet enabled.',
                    nullable: true,
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation and verification failures.',
                    nullable: true,
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description: 'The error code.',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'A human-readable description of the error.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description: 'The field that needs to be fixed.',
                      },
                    ],
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by the deadline.",
                    nullable: true,
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description: 'Fields that are being reviewed.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the wallet.',
                enumValues: [
                  {
                    value: 'new',
                    description:
                      'The wallet has been added but no payouts have been sent yet.',
                  },
                  {
                    value: 'validated',
                    description:
                      'The wallet address has been validated as a valid Solana address.',
                  },
                  {
                    value: 'verified',
                    description: 'The wallet has been fully verified.',
                  },
                  {
                    value: 'verification_failed',
                    description:
                      'Verification failed. Check <code>requirements.errors</code> for details.',
                  },
                  {
                    value: 'errored',
                    description:
                      'A payout to this wallet failed. Check recent payouts for details.',
                  },
                  {
                    value: 'archived',
                    description:
                      'The wallet has been archived and is no longer eligible for payouts.',
                  },
                ],
                enumNote:
                  "<strong>Difference from Stripe:</strong> Stripe has additional statuses like <code>tokenized_account_number_deactivated</code> which don't apply to crypto wallets.",
              },
              {
                name: 'wallet_address',
                type: 'string',
                description:
                  'The full Solana wallet address where USDC payouts are sent.',
                enumNote:
                  "The address takes the place of a bank account's <code>account_number</code> and <code>routing_number</code>. Solana addresses are typically 32 to 44 characters.",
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
            title: 'THE EXTERNAL WALLET OBJECT',
            code: '{\n  "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "object": "wallet",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "account_holder_name": "Tom Jones",\n  "account_holder_type": "individual",\n  "available_payout_methods": [\n    "standard",\n    "instant"\n  ],\n  "country": "US",\n  "created": 1704067200,\n  "currency": "usdc",\n  "customer": null,\n  "default_for_currency": true,\n  "fingerprint": null,\n  "future_requirements": null,\n  "last4": "gAsD",\n  "metadata": {},\n  "network": "solana",\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": null,\n  "status": "new",\n  "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create an external wallet',
    description:
      "Creates a new external wallet for a connected account. The wallet address is screened against sanctions lists before being added. The wallet becomes the default for USDC payouts if it's the first one added.",
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/create',
    endpoints: [
      { method: 'POST', path: '/v1/accounts/:account/external_accounts' },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Quick start: ',
            text: "Only <code>wallet_address</code> is required. The wallet becomes the default for USDC payouts if it's the first one added.",
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'wallet_address',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The Solana wallet address where USDC payouts will be sent. Must be a valid base58 Solana address of 32 to 44 characters.',
                required: true,
              },
              {
                name: 'account_holder_name',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The name of the person or business that owns the wallet.',
                nullable: true,
              },
              {
                name: 'account_holder_type',
                type: 'enum',
                description:
                  '<strong>Zoneless extension:</strong> The type of entity that holds the wallet: <code>individual</code> or <code>company</code>.',
                nullable: true,
                enumValues: ['individual', 'company'],
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Currency code. Defaults to <code>usdc</code>.',
              },
              {
                name: 'default_for_currency',
                type: 'boolean',
                description:
                  'When set to <code>true</code>, or if this is the first external account added in this currency, this wallet becomes the default for that currency.',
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
              {
                name: 'network',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The blockchain network. Defaults to <code>solana</code>.',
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
            text: 'Returns the <code>External Wallet</code> object if the wallet was created successfully. Returns an error if the wallet address is invalid, already in use, or on a sanctions list.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/accounts/:account/external_accounts',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst externalWallet = await zoneless.accounts.createExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  {\n    wallet_address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nexternal_wallet = client.v1.accounts.external_accounts.create(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  {"wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$externalWallet = $zoneless->accounts->createExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  ['wallet_address' => '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "object": "wallet",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "account_holder_name": "Tom Jones",\n  "account_holder_type": "individual",\n  "available_payout_methods": [\n    "standard",\n    "instant"\n  ],\n  "country": "US",\n  "created": 1704067200,\n  "currency": "usdc",\n  "customer": null,\n  "default_for_currency": true,\n  "fingerprint": null,\n  "future_requirements": null,\n  "last4": "gAsD",\n  "metadata": {},\n  "network": "solana",\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": null,\n  "status": "new",\n  "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update an external wallet',
    description:
      'Updates the metadata, account holder name, account holder type, and default status of an external wallet. The wallet address cannot be changed; delete the wallet and create a new one instead.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/update',
    endpoints: [
      { method: 'POST', path: '/v1/accounts/:account/external_accounts/:id' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'account_holder_name',
                type: 'string',
                description:
                  'The name of the person or business that owns the wallet.',
                nullable: true,
              },
              {
                name: 'account_holder_type',
                type: 'enum',
                description:
                  'The type of entity that holds the wallet: <code>individual</code> or <code>company</code>.',
                nullable: true,
                enumValues: ['individual', 'company'],
              },
              {
                name: 'default_for_currency',
                type: 'boolean',
                description:
                  'When set to <code>true</code>, or if this is the first external account added in this currency, this wallet becomes the default for that currency.',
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
            text: 'Returns the updated <code>External Wallet</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/accounts/:account/external_accounts/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts/wa_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "account_holder_name": "Tom Jones",\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst externalWallet = await zoneless.accounts.updateExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK',\n  {\n    account_holder_name: 'Tom Jones',\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nexternal_wallet = client.v1.accounts.external_accounts.update(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  "wa_z_1Nv0FGQ9RKHgCVdK",\n  {"account_holder_name": "Tom Jones", "metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$externalWallet = $zoneless->accounts->updateExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK',\n  [\n    'account_holder_name' => 'Tom Jones',\n    'metadata' => ['order_id' => '6735'],\n  ]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "object": "wallet",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "account_holder_name": "Tom Jones",\n  "account_holder_type": "individual",\n  "available_payout_methods": [\n    "standard",\n    "instant"\n  ],\n  "country": "US",\n  "created": 1704067200,\n  "currency": "usdc",\n  "customer": null,\n  "default_for_currency": true,\n  "fingerprint": null,\n  "future_requirements": null,\n  "last4": "gAsD",\n  "metadata": {},\n  "network": "solana",\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": null,\n  "status": "new",\n  "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve an external wallet',
    description: 'Retrieves the details of an existing external wallet.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/accounts/:account/external_accounts/:id' },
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
            text: "Returns the <code>External Wallet</code> object if a valid identifier was provided. Raises an error if the wallet doesn't exist or doesn't belong to the specified account.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/accounts/:account/external_accounts/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts/wa_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst externalWallet = await zoneless.accounts.retrieveExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nexternal_wallet = client.v1.accounts.external_accounts.retrieve(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  "wa_z_1Nv0FGQ9RKHgCVdK",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$externalWallet = $zoneless->accounts->retrieveExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "object": "wallet",\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "account_holder_name": "Tom Jones",\n  "account_holder_type": "individual",\n  "available_payout_methods": [\n    "standard",\n    "instant"\n  ],\n  "country": "US",\n  "created": 1704067200,\n  "currency": "usdc",\n  "customer": null,\n  "default_for_currency": true,\n  "fingerprint": null,\n  "future_requirements": null,\n  "last4": "gAsD",\n  "metadata": {},\n  "network": "solana",\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": null,\n  "status": "new",\n  "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all external wallets',
    description:
      'Returns a list of external wallets for a given connected account. The wallets are returned in sorted order, with the most recently created wallets appearing first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/list',
    endpoints: [
      { method: 'GET', path: '/v1/accounts/:account/external_accounts' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  '<strong>Zoneless extension:</strong> Only return external accounts that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> external wallets. If no wallets are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/accounts/:account/external_accounts',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst externalAccounts = await zoneless.accounts.listExternalAccounts(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  {\n    limit: 3,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nexternal_accounts = client.v1.accounts.external_accounts.list(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  {"limit": 3},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$externalAccounts = $zoneless->accounts->allExternalAccounts(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  ['limit' => 3]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/accounts/{account}/external_accounts",\n  "has_more": false,\n  "data": [\n    {\n      "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n      "object": "wallet",\n      "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "account_holder_name": "Tom Jones",\n      "account_holder_type": "individual",\n      "available_payout_methods": [\n        "standard",\n        "instant"\n      ],\n      "country": "US",\n      "created": 1704067200,\n      "currency": "usdc",\n      "customer": null,\n      "default_for_currency": true,\n      "fingerprint": null,\n      "future_requirements": null,\n      "last4": "gAsD",\n      "metadata": {},\n      "network": "solana",\n      "platform_account": "acct_z_Platform123abc",\n      "requirements": null,\n      "status": "new",\n      "wallet_address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete an external wallet',
    description:
      'Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/delete',
    endpoints: [
      { method: 'DELETE', path: '/v1/accounts/:account/external_accounts/:id' },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Default wallet restrictions: ',
            text: "You cannot delete a wallet if it's the default for its currency and it's the only wallet for that currency. Add another wallet and set it as default first.",
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: "Returns an object with a <code>deleted</code> parameter if the deletion succeeds. Returns an error if the wallet doesn't exist or cannot be deleted.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/accounts/:account/external_accounts/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts/wa_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.accounts.deleteExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.accounts.external_accounts.delete(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  "wa_z_1Nv0FGQ9RKHgCVdK",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->accounts->deleteExternalAccount(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  'wa_z_1Nv0FGQ9RKHgCVdK'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "wa_z_1Nv0FGQ9RKHgCVdK",\n  "object": "wallet",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
