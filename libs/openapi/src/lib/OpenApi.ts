import type { ZodObject } from 'zod';
import type { SdkErrorRules } from './SdkErrors';

export type HttpMethod = 'get' | 'post' | 'delete';

export const HTTP_METHODS: HttpMethod[] = ['get', 'post', 'delete'];

/** A response body: a named type from `@zoneless/shared-types`, or a list of one. */
export type OperationResponse = { type: string } | { list: string };

/** A callout the docs show with an operation or a resource. */
export interface ApiNote {
  variant: 'info' | 'warning';
  /** The words in bold that open the callout, such as `Important:`. */
  title: string;
  text: string;
}

/**
 * One request to an operation. The docs show it as cURL and in each SDK, so
 * it is written once, as data.
 */
export interface ApiExample {
  /** A value for each `{placeholder}` of the path. */
  path?: Record<string, string>;
  /** The query or body parameters to send. */
  params?: Record<string, unknown>;
  /** The connected account to act as, sent in the `Zoneless-Account` header. */
  account?: string;
}

/** A further example of an operation, shown under a heading of its own. */
export interface ApiTitledExample extends ApiExample {
  title: string;
  description: string;
}

/**
 * What the docs say about a resource as a whole. There is one for each tag
 * whose reference pages are generated from the spec.
 */
export interface ApiResource {
  tag: string;
  /** The object's name in a sentence: `Login Link`. */
  name: string;
  /** The type in `@zoneless/shared-types` the example is one of. */
  type: string;
  /** Paragraphs separated by a blank line. The first introduces the object. */
  description: string;
  notes?: ApiNote[];
  /** A sample object. Declare it with its type, so the compiler checks it. */
  example: object;
  /** The page of Stripe's API reference for the same object. */
  stripeDocsUrl?: string;
}

/**
 * One public API endpoint. The spec is generated from these, so a route that
 * is not declared here does not exist as far as SDKs and docs are concerned.
 */
export interface ApiOperation {
  method: HttpMethod;
  /** Full path with `{param}` placeholders, named the way Stripe names them. */
  path: string;
  tag: string;
  summary: string;
  description: string;
  query?: ZodObject;
  /** Array query parameters sent as `name[]=a&name[]=b` rather than comma-separated. */
  bracketArrays?: string[];
  body?: ZodObject;
  response: OperationResponse;
  /** True for an endpoint Stripe does not have. */
  extension?: boolean;
  /**
   * The path of the endpoint the SDKs call for this, where Stripe keeps an
   * older one beside it and its SDKs have no method for that.
   */
  alternativeTo?: string;
  /** False for a POST route that is mounted outside the idempotency middleware. */
  idempotent?: boolean;
  /** Whether the `Zoneless-Account` header is accepted, and if so whether it is required. */
  connectedAccount?: 'required' | 'optional';
  notes?: ApiNote[];
  example?: ApiExample;
  moreExamples?: ApiTitledExample[];
  /** What a successful call returns, in a sentence or two. */
  returns?: string;
  /** A sample response, for an operation that does not return a resource. */
  responseExample?: object;
  /** The page of Stripe's API reference for the same endpoint. */
  stripeDocsUrl?: string;
}

export interface JsonSchema {
  $ref?: string;
  title?: string;
  type?: string | string[];
  description?: string;
  enum?: unknown[];
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  anyOf?: JsonSchema[];
  allOf?: JsonSchema[];
  additionalProperties?: boolean | JsonSchema;
  /** OpenAPI 3.0 only; 3.1 uses a `null` type instead. */
  nullable?: boolean;
  [keyword: string]: unknown;
}

export interface OpenApiParameter {
  name: string;
  in: 'path' | 'query' | 'header';
  required: boolean;
  description?: string;
  schema: JsonSchema;
  style?: string;
  explode?: boolean;
  example?: unknown;
}

type OpenApiContent = Record<string, { schema: JsonSchema; example?: unknown }>;

export interface OpenApiTag {
  name: string;
  description: string;
  externalDocs?: { description: string; url: string };
  /** The object's name in a sentence: `Login Link`. */
  'x-zoneless-object-name': string;
  'x-zoneless-notes'?: ApiNote[];
}

export interface OpenApiOperation {
  operationId: string;
  summary: string;
  description: string;
  tags?: string[];
  'x-zoneless-extension'?: boolean;
  /** For a path Stripe also serves an endpoint at: the path the SDKs call. */
  'x-zoneless-alternative-to'?: string;
  'x-zoneless-notes'?: ApiNote[];
  'x-zoneless-examples'?: ApiTitledExample[];
  /** The operation's page in the docs. */
  'x-zoneless-docs-url'?: string;
  externalDocs?: { description: string; url: string };
  parameters?: (OpenApiParameter | { $ref: string })[];
  requestBody?: { required?: boolean; content: OpenApiContent };
  responses: Record<string, { description: string; content?: OpenApiContent }>;
}

export interface OpenApiDocument {
  openapi: string;
  info: { title: string; version: string; description?: string };
  /** The resources whose reference pages are generated from the spec. */
  tags?: OpenApiTag[];
  /** Which error an SDK raises for a response. */
  'x-zoneless-errors'?: SdkErrorRules;
  paths: Record<string, Partial<Record<HttpMethod, OpenApiOperation>>>;
  /** Requests the API sends to a webhook endpoint, keyed by event type. */
  webhooks?: Record<string, { post: OpenApiOperation }>;
  components: {
    schemas: Record<string, JsonSchema>;
    parameters?: Record<string, OpenApiParameter>;
    securitySchemes?: Record<string, Record<string, string>>;
  };
  security?: Record<string, string[]>[];
}
