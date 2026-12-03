import type { ZodObject } from 'zod';

export type HttpMethod = 'get' | 'post' | 'delete';

export const HTTP_METHODS: HttpMethod[] = ['get', 'post', 'delete'];

/** A response body: a named type from `@zoneless/shared-types`, or a list of one. */
export type OperationResponse = { type: string } | { list: string };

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
  /** Success status code. Defaults to 200. */
  status?: number;
  /** True for an endpoint Stripe does not have. */
  extension?: boolean;
  /** False for a POST route that is mounted outside the idempotency middleware. */
  idempotent?: boolean;
  /** Whether the `Zoneless-Account` header is accepted, and if so whether it is required. */
  connectedAccount?: 'required' | 'optional';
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
}

type OpenApiContent = Record<string, { schema: JsonSchema }>;

export interface OpenApiOperation {
  operationId: string;
  summary: string;
  description: string;
  tags?: string[];
  'x-zoneless-extension'?: boolean;
  parameters?: (OpenApiParameter | { $ref: string })[];
  requestBody?: { required?: boolean; content: OpenApiContent };
  responses: Record<string, { description: string; content?: OpenApiContent }>;
}

export interface OpenApiDocument {
  openapi: string;
  info: { title: string; version: string; description?: string };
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
