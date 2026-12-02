import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSpec, OperationId } from './BuildSpec';

describe('OperationId', () => {
  it('names operations the way Stripe does', () => {
    expect(OperationId('post', '/v1/customers')).toBe('PostCustomers');
    expect(OperationId('delete', '/v1/customers/{customer}')).toBe(
      'DeleteCustomersCustomer'
    );
    expect(
      OperationId('get', '/v1/checkout/sessions/{session}/line_items')
    ).toBe('GetCheckoutSessionsSessionLineItems');
  });
});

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

  it('describes every customer endpoint', () => {
    expect(Object.keys(customers)).toEqual(['post', 'get']);
    expect(Object.keys(customer)).toEqual(['post', 'get', 'delete']);
    expect(customer.get?.operationId).toBe('GetCustomersCustomer');
  });

  it('builds the request body from the Zod schema', () => {
    const body = customers.post?.requestBody;
    const schema = body?.content['application/json'].schema;

    expect(body?.required).toBe(false);
    expect(schema?.properties?.['email']).toEqual({
      description: expect.stringContaining("Customer's email address."),
      type: 'string',
      maxLength: 512,
      format: 'email',
    });
    expect(schema?.properties?.['balance']).toEqual({
      description: expect.any(String),
      type: 'integer',
    });
    expect(schema?.properties?.['shipping'].required).toEqual([
      'address',
      'name',
    ]);
  });

  it('turns a GET schema into query parameters', () => {
    const parameters = customers.get?.parameters ?? [];
    const created = parameters.find((p) => p.name === 'created');
    const limit = parameters.find((p) => p.name === 'limit');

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
      schema: { type: 'integer', minimum: 1, maximum: 100 },
    });
  });

  it('adds a path parameter for each placeholder', () => {
    expect(customer.delete?.parameters).toEqual([
      {
        name: 'customer',
        in: 'path',
        required: true,
        schema: { type: 'string' },
      },
    ]);
  });

  it('references the shared response types', () => {
    const Schema = (operation: typeof customers.post, status: string) =>
      operation?.responses[status].content?.['application/json'].schema;

    expect(Schema(customers.post, '201')).toEqual({
      $ref: '#/components/schemas/Customer',
    });
    expect(Schema(customer.delete, '200')).toEqual({
      $ref: '#/components/schemas/CustomerDeleted',
    });
    expect(Schema(customers.get, '200')?.properties?.['data']).toEqual({
      type: 'array',
      items: { $ref: '#/components/schemas/Customer' },
    });
    expect(
      spec.components.schemas['Customer'].properties?.['platform_account']
    ).toMatchObject({ 'x-zoneless-extension': true });
  });
});
