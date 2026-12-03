import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSdkServices, NodeCall, type SdkMethod } from '@zoneless/openapi';
import { Zoneless } from '../index';

/**
 * Calls the SDK method of every operation in the OpenAPI spec and compares
 * the request it sends with the one the spec describes.
 */

interface Schema {
  $ref?: string;
  type?: string | string[];
  enum?: unknown[];
  anyOf?: Schema[];
  items?: Schema;
  properties?: Record<string, Schema>;
}

interface Parameter {
  name: string;
  in: string;
  schema: Schema;
}

interface Operation {
  tags?: string[];
  parameters?: (Parameter | { $ref: string })[];
  requestBody?: { content: Record<string, { schema: Schema }> };
  responses: Record<string, { content?: Record<string, { schema: Schema }> }>;
}

interface SentRequest {
  method: string;
  url: URL;
  body: Record<string, unknown>;
  headers: Record<string, string>;
}

const OPTIONS = { idempotencyKey: 'key_1', zonelessAccount: 'acct_z_123' };

const spec = JSON.parse(
  readFileSync(join(__dirname, '../../../../libs/openapi/openapi.json'), 'utf8')
);
const schemas: Record<string, Schema> = spec.components.schemas;

function Resolve(schema: Schema): Schema {
  return schemas[schema.$ref?.split('/').pop() ?? ''] ?? schema;
}

/** A value the schema accepts, to send for the parameter. */
function ValueFor(schema: Schema): unknown {
  const resolved = Resolve(schema);
  const [option] = (resolved.anyOf ?? []).filter(({ type }) => type !== 'null');
  if (option) {
    return ValueFor(option);
  }
  if (resolved.enum) {
    return resolved.enum.find((value) => value !== null);
  }
  const [type] = [resolved.type ?? 'object']
    .flat()
    .filter((each) => each !== 'null');
  if (type === 'array') {
    return [ValueFor(resolved.items ?? { type: 'string' })];
  }
  if (type === 'object') {
    const [first] = Object.entries(resolved.properties ?? {});
    return first ? { [first[0]]: ValueFor(first[1]) } : {};
  }
  return { string: 'value', boolean: true }[type] ?? 1;
}

function QueryParameters(operation: Operation): Parameter[] {
  return (operation.parameters ?? []).filter(
    (parameter): parameter is Parameter =>
      'in' in parameter && parameter.in === 'query'
  );
}

function BodyParameters(operation: Operation): Record<string, Schema> {
  const body = operation.requestBody?.content['application/json'].schema;
  return body ? Resolve(body).properties ?? {} : {};
}

/** The parameters to call the method with: one value for each the spec has. */
function ParametersOf(operation: Operation): Record<string, unknown> {
  return Object.fromEntries([
    ...QueryParameters(operation).map(({ name, schema }) => [
      name,
      ValueFor(schema),
    ]),
    ...Object.entries(BodyParameters(operation)).map(([name, schema]) => [
      name,
      ValueFor(schema),
    ]),
  ]);
}

/** The names a query string carries: `created` for `created[gte]=1`. */
function QueryNames(url: URL): string[] {
  return [...url.searchParams.keys()].map((key) => key.replace(/\[.*$/, ''));
}

describe('The Node SDK and the OpenAPI spec', () => {
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com');
  const operations = BuildSdkServices<Operation>(spec).all.flatMap((service) =>
    service.methods.map(
      (method) => [NodeCall(service, method), method] as const
    )
  );
  let sent: SentRequest | undefined;

  async function Call(
    call: string,
    method: SdkMethod<Operation>
  ): Promise<SentRequest | undefined> {
    const names = call.split('.');
    const owner = names
      .slice(0, -1)
      .reduce<unknown>(
        (target, name) => (target as Record<string, unknown>)[name],
        zoneless
      ) as Record<string, (...args: unknown[]) => Promise<unknown>>;
    const parameters = ParametersOf(method.operation);
    const ids = method.pathParams.map((name) => `id_${name}`);

    sent = undefined;
    await owner[names[names.length - 1]](
      ...ids,
      ...(Object.keys(parameters).length > 0 ? [parameters] : []),
      OPTIONS
    );
    return sent;
  }

  beforeEach(() => {
    jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      sent = {
        method: String(init?.method),
        url: new URL(String(url)),
        body: JSON.parse(String(init?.body ?? '{}')),
        headers: init?.headers as Record<string, string>,
      };
      return new Response(JSON.stringify({ object: 'list', data: [] }));
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(operations)('%s requests its operation', async (call, method) => {
    const request = await Call(call, method);
    const path = method.pathParams.reduce(
      (filled, name) => filled.replace(`{${name}}`, `id_${name}`),
      method.path
    );

    expect(`${request?.method} ${request?.url.pathname}`).toBe(
      `${method.httpMethod.toUpperCase()} ${path}`
    );
  });

  it.each(operations)('%s sends every parameter', async (call, method) => {
    const request = await Call(call, method);
    const query = QueryParameters(method.operation).map(({ name }) => name);
    const body = Object.keys(BodyParameters(method.operation));

    expect(QueryNames(request?.url ?? new URL('https://none'))).toEqual(
      expect.arrayContaining(query)
    );
    expect(Object.keys(request?.body ?? {})).toEqual(
      expect.arrayContaining(body)
    );
  });

  it.each(operations)(
    '%s takes the options of a request',
    async (call, method) => {
      const request = await Call(call, method);

      expect(request?.headers['zoneless-account']).toBe(
        OPTIONS.zonelessAccount
      );
      expect(request?.headers['idempotency-key']).toBe(
        method.httpMethod === 'post' ? OPTIONS.idempotencyKey : undefined
      );
    }
  );
});
