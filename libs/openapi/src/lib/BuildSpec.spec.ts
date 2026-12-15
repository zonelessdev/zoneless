import * as SwaggerParser from '@apidevtools/swagger-parser';
import { EVENT_TYPES } from '@zoneless/shared-types';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSpec, OperationId } from './BuildSpec';
import type { JsonSchema, OpenApiOperation, OpenApiParameter } from './OpenApi';
import { OPERATIONS } from './operations';

describe('OperationId', () => {
  it('names operations the way Stripe does', () => {
    expect(OperationId('post', '/v1/customers')).toBe('PostCustomers');
    expect(OperationId('delete', '/v1/customers/{customer}')).toBe(
      'DeleteCustomersCustomer'
    );
    expect(
      OperationId('get', '/v1/checkout/sessions/{session}/line_items')
    ).toBe('GetCheckoutSessionsSessionLineItems');
    expect(OperationId('post', '/v1/topups/check-deposits')).toBe(
      'PostTopupsCheckDeposits'
    );
  });
});

function Parameter(
  operation: OpenApiOperation | undefined,
  name: string
): OpenApiParameter | undefined {
  return operation?.parameters?.find(
    (parameter): parameter is OpenApiParameter =>
      'name' in parameter && parameter.name === name
  );
}

/** Paths of the fields under a request schema that have no description. */
function Undescribed(schema: JsonSchema, path: string): string[] {
  const { additionalProperties, items, properties = {} } = schema;
  return [
    ...(schema.anyOf ?? []).flatMap((variant) => Undescribed(variant, path)),
    ...(items ? Undescribed(items, `${path}[]`) : []),
    ...(typeof additionalProperties === 'object'
      ? Undescribed(additionalProperties, `${path}.*`)
      : []),
    ...Object.entries(properties).flatMap(([name, property]) => [
      ...(property.description ? [] : [`${path}.${name}`]),
      ...Undescribed(property, `${path}.${name}`),
    ]),
  ];
}

describe('BuildSpec', () => {
  const spec = BuildSpec();
  const customers = spec.paths['/v1/customers'];
  const customer = spec.paths['/v1/customers/{customer}'];

  it('matches the committed spec', () => {
    const committed = JSON.parse(
      readFileSync(join(__dirname, '../../openapi.json'), 'utf8')
    );
    // Run `npx nx run openapi:generate` if this fails.
    expect(JSON.parse(JSON.stringify(spec))).toEqual(committed);
  });

  it('describes a resource with a tag and a sample object', () => {
    const tag = spec.tags?.find(({ name }) => name === 'Account Links');
    const [example] = (spec.components.schemas['AccountLink']['examples'] ??
      []) as Record<string, unknown>[];

    expect(tag).toMatchObject({
      'x-zoneless-object-name': 'Account Link',
      externalDocs: { url: 'https://docs.stripe.com/api/account_links' },
    });
    expect(tag?.['x-zoneless-notes']?.[0].title).toBe('Key concept:');
    expect(example).toMatchObject({ object: 'account_link' });
  });

  it('gives every described resource a tag its operations use', () => {
    const used = new Set(
      Object.values(spec.paths).flatMap((methods) =>
        Object.values(methods).flatMap((operation) => operation.tags ?? [])
      )
    );

    expect((spec.tags ?? []).filter(({ name }) => !used.has(name))).toEqual([]);
  });

  it("carries an operation's notes and its example request", () => {
    const create = spec.paths['/v1/account_links'].post;
    const login = spec.paths['/v1/accounts/{account}/login_links'].post;

    expect(create?.['x-zoneless-notes']?.[0]).toMatchObject({
      variant: 'info',
      title: 'Tip:',
    });
    expect(
      create?.requestBody?.content['application/json'].example
    ).toMatchObject({ type: 'account_onboarding' });
    expect(Parameter(login, 'account')?.example).toBe(
      'acct_z_1Nv0FGQ9RKHgCVdK'
    );
  });

  it('carries the connected account an example request acts as', () => {
    const create = spec.paths['/v1/payouts'].post;

    expect(Parameter(create, 'Zoneless-Account')?.example).toBe(
      'acct_z_1Nv0FGQ9RKHgCVdK'
    );
  });

  it('carries further examples and a sample response', () => {
    const balance = spec.paths['/v1/balance'].get;
    const deposits = spec.paths['/v1/topups/check-deposits'].post;

    expect(balance?.['x-zoneless-examples']).toEqual([
      expect.objectContaining({
        title: "Retrieving a connected account's balance",
        account: 'acct_z_1Nv0FGQ9RKHgCVdK',
      }),
    ]);
    expect(
      deposits?.responses['200'].content?.['application/json'].example
    ).toMatchObject({ object: 'check_deposits_result' });
  });

  it('keeps the descriptions of enum values', () => {
    const body = spec.paths['/v1/account_links'].post?.requestBody;
    const type = body?.content['application/json'].schema.properties?.['type'];

    expect(Object.keys(type?.['x-enumDescriptions'] ?? {})).toEqual(type?.enum);
  });

  it('is a valid OpenAPI 3.1 document', async () => {
    // validate() resolves references in place, so it gets its own copy.
    const document = JSON.parse(JSON.stringify(spec));

    await expect(SwaggerParser.validate(document)).resolves.toMatchObject({
      openapi: '3.1.0',
    });
  });

  it('uses only JSON Schema types', () => {
    // The validator checks document structure but does not look inside schemas.
    const allowed = [
      'array',
      'boolean',
      'integer',
      'null',
      'number',
      'object',
      'string',
    ];
    const types = new Set<string>();
    JSON.stringify(spec, (key, value) => {
      // An example is data, and its fields can be called anything.
      if (['example', 'examples', 'x-zoneless-examples'].includes(key)) {
        return undefined;
      }
      // A security scheme has a `type` of another kind, and so has a rule
      // for which error a response is.
      if (['securitySchemes', 'x-zoneless-errors'].includes(key)) {
        return undefined;
      }
      if (
        key === 'type' &&
        (typeof value === 'string' || Array.isArray(value))
      ) {
        [value].flat().forEach((type) => types.add(type));
      }
      return value;
    });

    expect(allowed).toEqual(expect.arrayContaining([...types]));
  });

  it('declares both ways to send an API key', () => {
    expect(spec.security).toEqual([{ apiKey: [] }, { bearer: [] }]);
    expect(spec.components.securitySchemes).toMatchObject({
      apiKey: { type: 'apiKey', in: 'header', name: 'x-api-key' },
      bearer: { type: 'http', scheme: 'bearer' },
    });
  });

  it('gives every operation a unique operationId', () => {
    const operationIds = [
      ...Object.values(spec.paths).flatMap((methods) =>
        Object.values(methods).map((operation) => operation.operationId)
      ),
      ...Object.values(spec.webhooks ?? {}).map(({ post }) => post.operationId),
    ];

    expect(new Set(operationIds).size).toBe(operationIds.length);
  });

  it('describes every declared operation', () => {
    const described = Object.values(spec.paths).flatMap((methods) =>
      Object.values(methods)
        .filter((operation) => !operation['x-zoneless-alternative-to'])
        .map((operation) => operation.operationId)
    );

    expect(described.sort()).toEqual(
      OPERATIONS.filter(({ alternativeTo }) => !alternativeTo)
        .map(({ method, path }) => OperationId(method, path))
        .sort()
    );
    expect(Object.keys(customers)).toEqual(['post', 'get']);
    expect(Object.keys(customer)).toEqual(['post', 'get', 'delete']);
    expect(customer.get?.operationId).toBe('GetCustomersCustomer');
  });

  it('describes every request parameter and body field', () => {
    const undescribed = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods).flatMap(([method, operation]) => {
        const name = `${method.toUpperCase()} ${path}`;
        const body = operation.requestBody?.content['application/json'].schema;
        const query = (operation.parameters ?? []).filter(
          (parameter): parameter is OpenApiParameter =>
            'in' in parameter && parameter.in === 'query'
        );
        return [
          ...(body ? Undescribed(body, name) : []),
          ...query.flatMap((parameter) => [
            ...(parameter.description ? [] : [`${name} ?${parameter.name}`]),
            ...Undescribed(parameter.schema, `${name} ?${parameter.name}`),
          ]),
        ];
      })
    );

    expect(undescribed).toEqual([]);
  });

  it('describes every response field', () => {
    const inline = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods).flatMap(([method, operation]) =>
        Object.values(operation.responses).flatMap((response) => {
          const schema = response.content?.['application/json'].schema;
          return schema ? Undescribed(schema, `${method} ${path}`) : [];
        })
      )
    );
    const components = Object.entries(spec.components.schemas).flatMap(
      ([name, schema]) => Undescribed(schema, name)
    );

    expect([...inline, ...components]).toEqual([]);
  });

  it('ends every paragraph of a description with a full stop', () => {
    // A sample object has descriptions of its own, which are its data.
    const SAMPLES = ['example', 'examples', 'x-zoneless-examples'];
    const Unfinished = (node: unknown): string[] => {
      if (typeof node !== 'object' || node === null) {
        return [];
      }
      const { description } = node as { description?: unknown };
      const paragraphs =
        typeof description === 'string' ? description.split(/\n\s*\n/) : [];
      return [
        ...paragraphs.filter((paragraph) => !paragraph.trim().endsWith('.')),
        ...Object.entries(node)
          .filter(([key]) => !SAMPLES.includes(key))
          .flatMap(([, value]) => Unfinished(value)),
      ];
    };

    expect(Unfinished(spec)).toEqual([]);
  });

  it('describes the webhook sent for every event type', () => {
    const eventTypes = EVENT_TYPES.filter((eventType) => eventType !== '*');
    const invoicePaid = spec.webhooks?.['invoice.paid'].post;

    expect(Object.keys(spec.webhooks ?? {}).sort()).toEqual(
      [...eventTypes].sort()
    );
    expect(invoicePaid?.operationId).toBe('WebhookInvoicePaid');
    expect(invoicePaid?.description).toBe(
      'Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.'
    );
    expect(
      invoicePaid?.requestBody?.content['application/json'].schema
    ).toEqual({
      allOf: [
        { $ref: '#/components/schemas/Event' },
        {
          type: 'object',
          properties: {
            type: { type: 'string', enum: ['invoice.paid'] },
            data: {
              type: 'object',
              properties: { object: { $ref: '#/components/schemas/Invoice' } },
            },
          },
        },
      ],
    });
    expect(invoicePaid?.parameters).toEqual([
      { $ref: '#/components/parameters/ZonelessSignature' },
    ]);
    expect(spec.components.parameters?.['ZonelessSignature']).toMatchObject({
      name: 'Zoneless-Signature',
      in: 'header',
    });
  });

  it('builds the request body from the Zod schema', () => {
    const body = customers.post?.requestBody;
    const schema = body?.content['application/json'].schema;

    expect(body?.required).toBe(false);
    // A field that an empty value unsets may be null.
    expect(schema?.properties?.['email']).toEqual({
      description: expect.stringContaining("Customer's email address."),
      anyOf: [
        { type: 'string', maxLength: 512, format: 'email' },
        { type: 'null' },
      ],
    });
    expect(schema?.properties?.['balance']).toEqual({
      description: expect.any(String),
      type: 'integer',
    });
    expect(schema?.properties?.['shipping'].anyOf?.[0].required).toEqual([
      'address',
      'name',
    ]);
  });

  it('turns a GET schema into query parameters', () => {
    const created = Parameter(customers.get, 'created');
    const limit = Parameter(customers.get, 'limit');

    expect(created).toMatchObject({
      in: 'query',
      required: false,
      style: 'deepObject',
      explode: true,
    });
    expect(limit).toEqual({
      name: 'limit',
      in: 'query',
      required: false,
      description: expect.any(String),
      schema: { type: 'integer' },
      example: 3,
    });
  });

  it('sends array query parameters comma-separated', () => {
    expect(Parameter(spec.paths['/v1/products'].get, 'ids')).toMatchObject({
      schema: { type: 'array', items: { type: 'string' } },
      style: 'form',
      explode: false,
    });
  });

  it('sends bracketed array query parameters where a route expects them', () => {
    expect(Parameter(spec.paths['/v1/events'].get, 'types')).toMatchObject({
      schema: { type: 'array', maxItems: 20 },
      style: 'deepObject',
      explode: true,
    });
  });

  it('accepts an idempotency key on POST requests only', () => {
    const idempotencyKey = { $ref: '#/components/parameters/IdempotencyKey' };

    expect(customers.post?.parameters).toEqual([idempotencyKey]);
    expect(customer.post?.parameters).toContainEqual(idempotencyKey);
    expect(customers.get?.parameters).not.toContainEqual(idempotencyKey);
    expect(customer.delete?.parameters).not.toContainEqual(idempotencyKey);
    expect(
      spec.paths['/v1/billing/run_for_platform'].post?.parameters
    ).toBeUndefined();
    expect(spec.components.parameters?.['IdempotencyKey']).toMatchObject({
      name: 'Idempotency-Key',
      in: 'header',
      required: false,
    });
  });

  it('declares a path Stripe also serves a resource at, with the operations of the path it stands for', () => {
    const people = spec.paths['/v1/accounts/{account}/people/{person}'];
    const persons = spec.paths['/v1/accounts/{account}/persons/{person}'];
    const history = spec.paths['/v1/balance/history'].get;

    expect(Object.keys(people)).toEqual(Object.keys(persons));
    expect(people.post).toEqual({
      ...persons.post,
      operationId: 'PostAccountsAccountPeoplePerson',
      'x-zoneless-alternative-to': '/v1/accounts/{account}/persons/{person}',
    });
    expect(history?.['x-zoneless-alternative-to']).toBe(
      '/v1/balance_transactions'
    );
    expect(persons.post?.['x-zoneless-alternative-to']).toBeUndefined();
  });

  it('gives every operation the address of its page in the docs', () => {
    const Page = (method: 'get' | 'post', path: string) =>
      spec.paths[path][method]?.['x-zoneless-docs-url'];
    const without = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods)
        .filter(([, operation]) => !operation['x-zoneless-docs-url'])
        .map(([method]) => `${method} ${path}`)
    );

    expect(without).toEqual([]);
    expect(Page('post', '/v1/customers')).toBe(
      'https://docs.zoneless.com/customers/create'
    );
    expect(Page('get', '/v1/checkout/sessions/{session}/line_items')).toBe(
      'https://docs.zoneless.com/checkout-sessions/list-line-items'
    );
    expect(Page('get', '/v1/balance/history')).toBe(
      'https://docs.zoneless.com/balance-transactions/list'
    );
  });

  it('flags an event Stripe does not send', () => {
    const Flag = (event: string) =>
      spec.webhooks?.[event].post['x-zoneless-extension'];

    expect(Flag('api_key.created')).toBe(true);
    expect(Flag('invoice.paid')).toBeUndefined();
  });

  it('flags an endpoint Stripe does not have', () => {
    const me = spec.paths['/v1/accounts/me'].get;

    expect(me?.['x-zoneless-extension']).toBe(true);
    expect(customer.get?.['x-zoneless-extension']).toBeUndefined();
  });

  it('documents the connected-account header where a route reads it', () => {
    const Header = (operation: OpenApiOperation | undefined) =>
      Parameter(operation, 'Zoneless-Account');

    expect(Header(spec.paths['/v1/payouts'].post)).toMatchObject({
      in: 'header',
      required: true,
    });
    expect(Header(spec.paths['/v1/transfers'].post)).toMatchObject({
      in: 'header',
      required: false,
    });
    expect(Header(customers.post)).toBeUndefined();
  });

  it("documents Stripe's name for that header beside it", () => {
    const stripeAccount = { $ref: '#/components/parameters/StripeAccount' };

    expect(spec.paths['/v1/payouts'].post?.parameters).toContainEqual(
      stripeAccount
    );
    expect(spec.paths['/v1/balance'].get?.parameters).toContainEqual(
      stripeAccount
    );
    expect(customers.post?.parameters).not.toContainEqual(stripeAccount);
    expect(spec.components.parameters?.['StripeAccount']).toMatchObject({
      name: 'Stripe-Account',
      in: 'header',
      required: false,
    });
  });

  it('adds a path parameter for each placeholder', () => {
    expect(customer.delete?.parameters).toEqual([
      {
        name: 'customer',
        in: 'path',
        required: true,
        schema: { type: 'string' },
        example: 'cus_z_NffrFeUfNV2Hib',
      },
    ]);
  });

  it('answers every operation with 200, as Stripe does a create too', () => {
    const statuses = Object.values(spec.paths).flatMap((path) =>
      Object.values(path).flatMap((operation) =>
        Object.keys(operation.responses)
      )
    );

    expect([...new Set(statuses)]).toEqual(['200', 'default']);
  });

  it('takes `expand` on every request that reads or writes an object', () => {
    const Takes = (operation: OpenApiOperation) =>
      Boolean(Parameter(operation, 'expand')) ||
      'expand' in
        (operation.requestBody?.content['application/json'].schema
          ?.properties ?? {});
    const lacking = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods)
        .filter(
          ([method, operation]) =>
            method !== 'delete' &&
            !operation['x-zoneless-extension'] &&
            !Takes(operation)
        )
        .map(([method]) => `${method} ${path}`)
    );

    expect(lacking).toEqual([]);
  });

  it('references the shared response types', () => {
    const Schema = (operation: typeof customers.post, status: string) =>
      operation?.responses[status].content?.['application/json'].schema;

    expect(Schema(customers.post, '200')).toEqual({
      $ref: '#/components/schemas/Customer',
    });
    expect(Schema(customer.delete, '200')).toEqual({
      $ref: '#/components/schemas/CustomerDeleted',
    });
    expect(Schema(customers.get, '200')?.properties?.['data']).toEqual({
      description: 'Details about each object.',
      type: 'array',
      items: { $ref: '#/components/schemas/Customer' },
    });
    expect(
      spec.components.schemas['Customer'].properties?.['platform_account']
    ).toMatchObject({ 'x-zoneless-extension': true });
  });
});
