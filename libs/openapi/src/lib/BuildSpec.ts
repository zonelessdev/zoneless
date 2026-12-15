import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { z, type ZodObject } from 'zod';
import { ALTERNATIVE_PATHS, API_ERROR_TYPES } from '@zoneless/shared-types';
import {
  HTTP_METHODS,
  type ApiOperation,
  type ApiResource,
  type JsonSchema,
  type OpenApiDocument,
  type OpenApiOperation,
  type OpenApiParameter,
  type OpenApiTag,
} from './OpenApi';
import { DocsUrl } from './DocsPages';
import { OPERATIONS } from './operations';
import { RESOURCES } from './resources';
import { SDK_ERROR_RULES } from './SdkErrors';
import { BuildSdkServices } from './SdkServices';
import { TypeSchemas } from './TypeSchemas';
import { WEBHOOK_EVENTS, type WebhookEvent } from './Webhooks';

const ROOT_PACKAGE = join(__dirname, '../../../../package.json');
const JSON_CONTENT = 'application/json';
const ERROR_REF = '#/components/schemas/Error';

const ERROR_SCHEMA: JsonSchema = {
  description: 'An error response from the Zoneless API.',
  type: 'object',
  properties: {
    error: {
      description: 'Details of the error.',
      type: 'object',
      properties: {
        message: {
          description: 'A human-readable message describing the error.',
          type: 'string',
        },
        type: {
          description: 'The kind of error. What went wrong is named in `code`.',
          type: 'string',
          enum: [...API_ERROR_TYPES],
        },
        code: {
          description:
            'A short name for what went wrong, such as `resource_missing`. Not every error has one.',
          type: 'string',
        },
        param: {
          description:
            'The parameter that named an object that does not exist, such as `customer` or `items[0][price]`.',
          type: 'string',
        },
        request_id: {
          description: 'ID of the request, for tracing.',
          type: 'string',
        },
      },
      required: ['message', 'type'],
    },
  },
  required: ['error'],
};

const IDEMPOTENCY_KEY_REF = '#/components/parameters/IdempotencyKey';

const CONNECTED_ACCOUNT_HEADER = 'Zoneless-Account';

const IDEMPOTENCY_KEY: OpenApiParameter = {
  name: 'Idempotency-Key',
  in: 'header',
  required: false,
  description:
    'A unique key, such as a V4 UUID, that lets you safely retry the request. Repeating a request with the same key returns the result of the first one.',
  schema: { type: 'string' },
};

const STRIPE_ACCOUNT_REF = '#/components/parameters/StripeAccount';

const STRIPE_ACCOUNT: OpenApiParameter = {
  name: 'Stripe-Account',
  in: 'header',
  required: false,
  description: `Another name for \`${CONNECTED_ACCOUNT_HEADER}\`, the one Stripe's clients send. It is read when a request has no \`${CONNECTED_ACCOUNT_HEADER}\` header.`,
  schema: { type: 'string' },
};

function ConnectedAccountHeader(
  required: boolean,
  example?: string
): OpenApiParameter {
  return {
    name: CONNECTED_ACCOUNT_HEADER,
    in: 'header',
    required,
    description:
      'The ID of a connected account. The request is made on behalf of that account.',
    schema: { type: 'string' },
    ...(example && { example }),
  };
}

/** `PostCustomersCustomer` for `POST /v1/customers/{customer}`, as Stripe names them. */
export function OperationId(method: string, path: string): string {
  return [method, ...path.replace(/^\/v1\//, '').split(/[/_.-]/)]
    .map((part) => part.replace(/[{}]/g, ''))
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

/** Zod's JSON Schema output, minus the noise that only matters to Zod. */
function CleanSchema(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(CleanSchema);
  }
  if (typeof value !== 'object' || value === null) {
    return value;
  }
  const schema = value as JsonSchema;
  const cleaned: JsonSchema = {};
  for (const [key, child] of Object.entries(schema)) {
    const isSafeIntegerBound =
      (key === 'minimum' && child === Number.MIN_SAFE_INTEGER) ||
      (key === 'maximum' && child === Number.MAX_SAFE_INTEGER);
    const isFormatPattern = key === 'pattern' && schema['format'] === 'email';
    // Object keys are always strings.
    const isKeyType = key === 'propertyNames';
    if (
      key === '$schema' ||
      isSafeIntegerBound ||
      isFormatPattern ||
      isKeyType
    ) {
      continue;
    }
    cleaned[key] =
      key === 'properties' ? SortKeys(CleanSchema(child)) : CleanSchema(child);
  }
  return cleaned;
}

function SortKeys(value: unknown): unknown {
  const entries = Object.entries(value as Record<string, unknown>);
  return Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b)));
}

function RequestSchema(schema: ZodObject): JsonSchema {
  return CleanSchema(z.toJSONSchema(schema, { io: 'input' })) as JsonSchema;
}

function PathParameters(
  path: string,
  example: Record<string, string> = {}
): OpenApiParameter[] {
  return [...path.matchAll(/\{(\w+)\}/g)].map(([, name]) => ({
    name,
    in: 'path',
    required: true,
    schema: { type: 'string' },
    ...(name in example && { example: example[name] }),
  }));
}

function QueryParameters(
  query: ZodObject,
  bracketArrays: string[] = [],
  example: Record<string, unknown> = {}
): OpenApiParameter[] {
  const { properties = {}, required = [] } = RequestSchema(query);
  return Object.entries(properties).map(([name, property]) => {
    const { description, ...schema } = property;
    // A filter that is one value or a range of them is still sent in brackets.
    const isObject = [schema, ...(schema.anyOf ?? [])].some(
      (option) => option.type === 'object'
    );
    return {
      name,
      in: 'query',
      required: required.includes(name),
      ...(description && { description }),
      schema,
      // `created[gte]=1` and `types[]=charge.succeeded`
      ...((isObject || bracketArrays.includes(name)) && {
        style: 'deepObject',
        explode: true,
      }),
      // `ids=prod_1,prod_2`
      ...(schema.type === 'array' &&
        !bracketArrays.includes(name) && { style: 'form', explode: false }),
      ...(name in example && { example: example[name] }),
    };
  });
}

function ListSchema(item: JsonSchema): JsonSchema {
  return {
    type: 'object',
    properties: {
      object: {
        description:
          "String representing the object's type. Always has the value `list`.",
        type: 'string',
        enum: ['list'],
      },
      data: {
        description: 'Details about each object.',
        type: 'array',
        items: item,
      },
      has_more: {
        description:
          'True if this list has another page of items after this one that can be fetched.',
        type: 'boolean',
      },
      url: {
        description: 'The URL where this list can be accessed.',
        type: 'string',
      },
    },
    required: ['object', 'data', 'has_more', 'url'],
  };
}

function BuildOperation(
  operation: ApiOperation,
  types: TypeSchemas
): OpenApiOperation {
  const { method, path, query, body, response, example } = operation;
  const parameters = [
    ...PathParameters(path, example?.path),
    ...(query
      ? QueryParameters(query, operation.bracketArrays, example?.params)
      : []),
    ...(operation.connectedAccount
      ? [
          ConnectedAccountHeader(
            operation.connectedAccount === 'required',
            example?.account
          ),
          { $ref: STRIPE_ACCOUNT_REF },
        ]
      : []),
    ...(method === 'post' && operation.idempotent !== false
      ? [{ $ref: IDEMPOTENCY_KEY_REF }]
      : []),
  ];
  const bodySchema = body && RequestSchema(body);
  const responseSchema =
    'list' in response
      ? ListSchema(types.Ref(response.list))
      : types.Ref(response.type);

  return {
    operationId: OperationId(method, path),
    summary: operation.summary,
    description: operation.description,
    tags: [operation.tag],
    ...(operation.extension && { 'x-zoneless-extension': true }),
    ...(operation.alternativeTo && {
      'x-zoneless-alternative-to': operation.alternativeTo,
    }),
    ...(operation.notes && { 'x-zoneless-notes': operation.notes }),
    ...(operation.moreExamples && {
      'x-zoneless-examples': operation.moreExamples,
    }),
    ...(operation.stripeDocsUrl && {
      externalDocs: {
        description: "The same endpoint in Stripe's API reference.",
        url: operation.stripeDocsUrl,
      },
    }),
    ...(parameters.length > 0 && { parameters }),
    ...(bodySchema && {
      requestBody: {
        required: (bodySchema.required ?? []).length > 0,
        content: {
          [JSON_CONTENT]: {
            schema: bodySchema,
            ...(example?.params && { example: example.params }),
          },
        },
      },
    }),
    responses: {
      200: {
        description: operation.returns ?? 'Successful response.',
        content: {
          [JSON_CONTENT]: {
            schema: responseSchema,
            ...(operation.responseExample && {
              example: operation.responseExample,
            }),
          },
        },
      },
      default: {
        description: 'Error response.',
        content: { [JSON_CONTENT]: { schema: { $ref: ERROR_REF } } },
      },
    },
  };
}

const SIGNATURE_HEADER_REF = '#/components/parameters/ZonelessSignature';

const SIGNATURE_HEADER: OpenApiParameter = {
  name: 'Zoneless-Signature',
  in: 'header',
  required: false,
  description:
    'Signature of the payload, in the format `t={timestamp},v1={signature}`. Sent when the endpoint has a secret; verify it with that secret before trusting the event.',
  schema: { type: 'string' },
};

function BuildWebhook(
  eventType: string,
  event: WebhookEvent,
  types: TypeSchemas
): { post: OpenApiOperation } {
  // An Event whose `type` and `data.object` are narrowed to this event.
  const schema: JsonSchema = {
    allOf: [
      types.Ref('Event'),
      {
        type: 'object',
        properties: {
          type: { type: 'string', enum: [eventType] },
          data: {
            type: 'object',
            properties: { object: types.Ref(event.payload) },
          },
        },
      },
    ],
  };
  return {
    post: {
      operationId: OperationId('webhook', eventType),
      summary: eventType,
      description: event.description,
      ...(event.extension && { 'x-zoneless-extension': true }),
      tags: ['Webhooks'],
      parameters: [{ $ref: SIGNATURE_HEADER_REF }],
      requestBody: {
        required: true,
        content: { [JSON_CONTENT]: { schema } },
      },
      responses: {
        '200': {
          description: 'Return any 2xx status to acknowledge receipt.',
        },
      },
    },
  };
}

function BuildTag(resource: ApiResource): OpenApiTag {
  return {
    name: resource.tag,
    description: resource.description,
    ...(resource.stripeDocsUrl && {
      externalDocs: {
        description: "The same object in Stripe's API reference.",
        url: resource.stripeDocsUrl,
      },
    }),
    'x-zoneless-object-name': resource.name,
    ...(resource.notes && { 'x-zoneless-notes': resource.notes }),
  };
}

/**
 * Gives each operation the address of its page in the docs. An SDK prints it
 * beside the method, so it is worked out here once and not by each generator.
 */
function AddDocsUrls(document: OpenApiDocument): void {
  for (const service of BuildSdkServices(document).all) {
    for (const method of service.methods) {
      const [tag = ''] = method.operation.tags ?? [];
      method.operation['x-zoneless-docs-url'] = DocsUrl(tag, service, method);
    }
  }
  // A path Stripe also serves an endpoint at has the page of the endpoint.
  for (const operations of Object.values(document.paths)) {
    for (const method of HTTP_METHODS) {
      const operation = operations[method];
      const servedBy = operation?.['x-zoneless-alternative-to'];
      if (operation && servedBy) {
        operation['x-zoneless-docs-url'] =
          document.paths[servedBy][method]?.['x-zoneless-docs-url'];
      }
    }
  }
}

export function BuildSpec(
  operations: ApiOperation[] = OPERATIONS,
  resources: ApiResource[] = RESOURCES
): OpenApiDocument {
  const types = new TypeSchemas();
  const paths: OpenApiDocument['paths'] = {};
  for (const operation of operations) {
    paths[operation.path] = {
      ...paths[operation.path],
      [operation.method]: BuildOperation(operation, types),
    };
  }
  // A path Stripe also serves a resource at has the operations of the path
  // the API serves it at.
  for (const { path, servedBy } of ALTERNATIVE_PATHS) {
    const served = Object.keys(paths).filter(
      (each) => each === servedBy || each.startsWith(`${servedBy}/`)
    );
    for (const each of served) {
      const alternative = `${path}${each.slice(servedBy.length)}`;
      paths[alternative] = Object.fromEntries(
        Object.entries(paths[each]).map(([method, operation]) => [
          method,
          {
            ...operation,
            operationId: OperationId(method, alternative),
            'x-zoneless-alternative-to': each,
          },
        ])
      );
    }
  }

  const webhooks = Object.fromEntries(
    Object.entries(WEBHOOK_EVENTS).map(([eventType, event]) => [
      eventType,
      BuildWebhook(eventType, event, types),
    ])
  );

  // A resource's sample object is the example of its schema.
  const examples = Object.fromEntries(
    resources.map((resource) => {
      types.Ref(resource.type);
      return [resource.type, [resource.example]];
    })
  );
  const schemas: Record<string, JsonSchema> = {
    ...types.components,
    Error: ERROR_SCHEMA,
  };
  for (const [name, example] of Object.entries(examples)) {
    schemas[name] = { ...schemas[name], examples: example };
  }

  const { version } = JSON.parse(readFileSync(ROOT_PACKAGE, 'utf8'));
  const document: OpenApiDocument = {
    openapi: '3.1.0',
    info: {
      title: 'Zoneless API',
      version,
      description:
        'Stripe-compatible payments API that settles in USDC on Solana.',
    },
    tags: resources.map(BuildTag),
    'x-zoneless-errors': SDK_ERROR_RULES,
    paths,
    webhooks,
    components: {
      schemas: SortKeys(schemas) as Record<string, JsonSchema>,
      parameters: {
        IdempotencyKey: IDEMPOTENCY_KEY,
        StripeAccount: STRIPE_ACCOUNT,
        ZonelessSignature: SIGNATURE_HEADER,
      },
      securitySchemes: {
        apiKey: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
          description: 'Your secret API key.',
        },
        bearer: {
          type: 'http',
          scheme: 'bearer',
          description:
            'Your secret API key, as a bearer token: `Authorization: Bearer sk_live_z_...`.',
        },
      },
    },
    // Either one authenticates a request.
    security: [{ apiKey: [] }, { bearer: [] }],
  };
  AddDocsUrls(document);
  return document;
}
