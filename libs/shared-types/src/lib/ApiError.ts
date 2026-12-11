/**
 * The kinds of error the API answers with, which are Stripe's. What went
 * wrong is named in the `code` of the error, not in its `type`.
 */
export const API_ERROR_TYPES = [
  'api_error',
  'card_error',
  'idempotency_error',
  'invalid_request_error',
] as const;

export type ApiErrorType = (typeof API_ERROR_TYPES)[number];
