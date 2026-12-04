// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

/** The errors a response from the API can be. */
export type ResponseError =
  | 'ZonelessAPIError'
  | 'ZonelessAuthenticationError'
  | 'ZonelessIdempotencyError'
  | 'ZonelessInvalidRequestError'
  | 'ZonelessPermissionError'
  | 'ZonelessRateLimitError';

/**
 * Which error a response is, by its status and the `type` of its error.
 * The first rule that matches a response says so.
 */
export const ERROR_RULES: {
  status?: number;
  type?: string;
  error: ResponseError;
}[] = [
  { status: 401, error: 'ZonelessAuthenticationError' },
  { status: 403, error: 'ZonelessPermissionError' },
  { status: 429, error: 'ZonelessRateLimitError' },
  { type: 'invalid_request_error', error: 'ZonelessInvalidRequestError' },
  { type: 'validation_error', error: 'ZonelessInvalidRequestError' },
  { type: 'idempotency_error', error: 'ZonelessIdempotencyError' },
  { status: 400, error: 'ZonelessInvalidRequestError' },
  { status: 404, error: 'ZonelessInvalidRequestError' },
];

/** The error for a response that no rule matches. */
export const FALLBACK_ERROR: ResponseError = 'ZonelessAPIError';
