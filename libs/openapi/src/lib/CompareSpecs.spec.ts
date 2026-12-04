import { CompareSpecs, FormatReport } from './CompareSpecs';
import type { JsonSchema, OpenApiDocument } from './OpenApi';

function Spec(
  paths: OpenApiDocument['paths'],
  schemas: Record<string, JsonSchema>
): OpenApiDocument {
  return {
    openapi: '3.1.0',
    info: { title: 'Test', version: '2026-01-01' },
    paths,
    components: { schemas },
  };
}

function Responds(status: string, schema: JsonSchema) {
  return {
    [status]: {
      description: 'Successful response.',
      content: { 'application/json': { schema } },
    },
  };
}

const Resource = (name: string, properties: Record<string, JsonSchema>) => ({
  type: 'object',
  properties: {
    id: { type: 'string' },
    object: { type: 'string', enum: [name] },
    ...properties,
  },
  required: ['id', 'object', ...Object.keys(properties)],
});

// Written the way Stripe writes its spec: OpenAPI 3.0, form-encoded bodies,
// `nullable`, and an empty string to unset a value.
const stripe = Spec(
  {
    '/v1/wallets': {
      post: {
        operationId: 'PostWallets',
        summary: '',
        description: '',
        requestBody: {
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                properties: {
                  address: { type: 'string' },
                  label: {
                    anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
                  },
                  network: { type: 'string', enum: ['mainnet', 'devnet'] },
                  card: { type: 'string' },
                  memo: { type: 'string' },
                },
                required: ['address'],
              },
            },
          },
        },
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
    '/v1/wallets/{wallet}': {
      get: {
        operationId: 'GetWalletsWallet',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
    '/v1/wallets/{wallet}/verify': {
      post: {
        operationId: 'PostWalletsWalletVerify',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
    '/v1/wallets/{wallet}/cards': {
      get: {
        operationId: 'GetWalletsWalletCards',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
    '/v1/disputes': {
      get: {
        operationId: 'GetDisputes',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
    '/v1/webhook_endpoints': {
      post: {
        operationId: 'PostWebhookEndpoints',
        summary: '',
        description: '',
        requestBody: {
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                properties: {
                  enabled_events: {
                    type: 'array',
                    items: {
                      type: 'string',
                      enum: [
                        '*',
                        'wallet.created',
                        'wallet.frozen',
                        'dispute.created',
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        responses: Responds('200', { $ref: '#/components/schemas/wallet' }),
      },
    },
  },
  {
    wallet: Resource('wallet', {
      balance: { type: 'integer' },
      label: { type: 'string', nullable: true },
      owner: {
        anyOf: [{ type: 'string' }, { $ref: '#/components/schemas/owner' }],
      },
      limits: {
        anyOf: [{ $ref: '#/components/schemas/limits' }],
        nullable: true,
      },
      status: { type: 'string', enum: ['new', 'verified', 'errored'] },
    }),
    owner: Resource('owner', { name: { type: 'string' } }),
    limits: {
      type: 'object',
      properties: { daily: { type: 'integer' }, monthly: { type: 'integer' } },
    },
  }
);

const zoneless = Spec(
  {
    '/v1/wallets': {
      post: {
        operationId: 'PostWallets',
        summary: '',
        description: '',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  address: { type: 'string' },
                  label: { type: 'string' },
                  network: { type: 'string', enum: ['mainnet'] },
                },
                required: ['address', 'label'],
              },
            },
          },
        },
        responses: Responds('201', { $ref: '#/components/schemas/Wallet' }),
      },
    },
    '/v1/wallets/{id}': {
      get: {
        operationId: 'GetWalletsWallet',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/Wallet' }),
      },
      delete: {
        operationId: 'DeleteWalletsWallet',
        summary: '',
        description: '',
        responses: Responds('200', { $ref: '#/components/schemas/Wallet' }),
      },
    },
    '/v1/wallets/sync': {
      post: {
        operationId: 'PostWalletsSync',
        summary: '',
        description: '',
        'x-zoneless-extension': true,
        responses: Responds('200', { $ref: '#/components/schemas/Wallet' }),
      },
    },
  },
  {
    Wallet: Resource('wallet', {
      balance: { type: 'number' },
      label: { type: ['string', 'null'] },
      owner: {
        anyOf: [{ type: 'string' }, { $ref: '#/components/schemas/Owner' }],
      },
      limits: {
        anyOf: [{ $ref: '#/components/schemas/Limits' }, { type: 'null' }],
      },
      status: {
        type: ['string', 'null'],
        enum: ['new', 'verified', 'archived', null],
        'x-zoneless-extension-values': ['archived'],
      },
      chain: { type: 'string', 'x-zoneless-extension': true },
      nickname: { type: 'string' },
    }),
    Owner: Resource('owner', { email: { type: 'string' } }),
    Limits: { type: 'object', properties: { daily: { type: 'number' } } },
  }
);

const Sent = (operationId: string) => ({
  post: { operationId, summary: '', description: '', responses: {} },
});
zoneless.webhooks = {
  'wallet.created': Sent('WebhookWalletCreated'),
  'wallet.synced': Sent('WebhookWalletSynced'),
  'wallet.drained': {
    post: {
      ...Sent('WebhookWalletDrained').post,
      'x-zoneless-extension': true,
    },
  },
};

describe('CompareSpecs', () => {
  const report = CompareSpecs(zoneless, stripe, '/v1/wallets');
  const create = report.operations.find((o) => o.method === 'post');

  it('matches endpoints whatever the path parameter is called', () => {
    expect(report.operations.map((o) => `${o.method} ${o.path}`)).toEqual([
      'post /v1/wallets',
      'get /v1/wallets/{id}',
    ]);
    expect(report.stripeOnly).toEqual(['POST /v1/wallets/{wallet}/verify']);
    expect(report.zonelessOnly).toEqual(['DELETE /v1/wallets/{id}']);
  });

  it('separates card endpoints, absent resources and declared extensions', () => {
    expect(report.notApplicable).toEqual(['GET /v1/wallets/{wallet}/cards']);
    expect(CompareSpecs(zoneless, stripe, '/v1').missingResources).toEqual([
      { resource: 'disputes', endpoints: 1 },
      { resource: 'webhook_endpoints', endpoints: 1 },
    ]);
    expect(report.extensions).toEqual(['POST /v1/wallets/sync']);
  });

  it('compares event types for the resources Zoneless emits events about', () => {
    expect(report.events).toEqual({
      stripeOnly: ['wallet.frozen'],
      zonelessOnly: ['wallet.synced'],
      extensions: ['wallet.drained'],
    });
  });

  it('ignores endpoints outside the prefix', () => {
    expect(CompareSpecs(zoneless, stripe, '/v1/wall').operations).toEqual([]);
  });

  it('reports status code and encoding differences', () => {
    expect(create?.status).toEqual({ stripe: ['200'], zoneless: ['201'] });
    expect(report.encoding).toEqual({
      stripe: ['application/x-www-form-urlencoded'],
      zoneless: ['application/json'],
    });
  });

  it('diffs request parameters', () => {
    expect(create?.parameters).toEqual({
      stripeOnly: ['memo'],
      notApplicable: 1,
      zonelessOnly: [],
      extensions: [],
      changed: [
        { path: 'label', differences: ['required, but optional in Stripe'] },
        { path: 'network', differences: ['missing enum values: devnet'] },
      ],
    });
  });

  it('diffs each returned object once, without following other resources', () => {
    expect(report.objects).toEqual([
      {
        name: 'wallet',
        fields: {
          stripeOnly: ['limits.monthly'],
          notApplicable: 0,
          zonelessOnly: ['nickname'],
          // A value flagged as an extension is declared, and is not a difference.
          extensions: ['status: archived', 'chain'],
          changed: [
            {
              path: 'status',
              differences: [
                'missing enum values: errored',
                'nullable, but never null in Stripe',
              ],
            },
          ],
        },
      },
    ]);
  });

  it('formats the report as Markdown', () => {
    const markdown = FormatReport(report);

    expect(markdown).toContain('# Stripe parity: /v1/wallets');
    expect(markdown).toContain('- `POST /v1/wallets/{wallet}/verify`');
    expect(markdown).toContain('Returns status 201; Stripe returns 200.');
    expect(markdown).toContain('- `network`: missing enum values: devnet');
    expect(markdown).toContain('**Declared Zoneless extensions (1)**');
  });
});
