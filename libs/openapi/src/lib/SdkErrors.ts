/**
 * Which error an SDK raises for a response. Every SDK and the docs read it
 * from here, by way of the spec, so that the same response is the same error
 * in each.
 *
 * An error is named for what Stripe's SDKs call theirs: `InvalidRequest` is
 * `StripeInvalidRequestError` there.
 */
export type SdkError =
  | 'API'
  | 'Authentication'
  | 'Idempotency'
  | 'InvalidRequest'
  | 'Permission'
  | 'RateLimit';

/** A response with this status, or an error of this type, is this error. */
export interface SdkErrorRule {
  status?: number;
  /** The `type` of the `error` object in the response. */
  type?: string;
  error: SdkError;
}

export interface SdkErrorRules {
  /** The first rule that matches a response says which error it is. */
  rules: SdkErrorRule[];
  /** The error for a response that no rule matches. */
  fallback: SdkError;
}

/** What each error means, for the docs and the comments of the SDKs. */
export const SDK_ERROR_DESCRIPTIONS: Record<SdkError, string> = {
  API: "Something went wrong on the API's side.",
  Authentication: 'The API key is missing or not valid.',
  Idempotency:
    'An idempotency key was used again with other parameters, or while its first request was still running.',
  InvalidRequest:
    'The request had a parameter that is missing or not valid, or named something that does not exist.',
  Permission: 'The API key is not allowed to make the request.',
  RateLimit: 'Too many requests reached the API too quickly.',
};

export const SDK_ERROR_RULES: SdkErrorRules = {
  rules: [
    { status: 401, error: 'Authentication' },
    { status: 403, error: 'Permission' },
    { status: 429, error: 'RateLimit' },
    { type: 'invalid_request_error', error: 'InvalidRequest' },
    { type: 'validation_error', error: 'InvalidRequest' },
    { type: 'idempotency_error', error: 'Idempotency' },
    { status: 400, error: 'InvalidRequest' },
    { status: 404, error: 'InvalidRequest' },
  ],
  fallback: 'API',
};

/** The error a response is, by the rules. */
export function SdkErrorFor(
  { rules, fallback }: SdkErrorRules,
  response: { status?: number; type?: string }
): SdkError {
  const rule = rules.find(
    ({ status, type }) =>
      (status === undefined || status === response.status) &&
      (type === undefined || type === response.type)
  );
  return rule?.error ?? fallback;
}

/** `ZonelessInvalidRequestError`. */
export function NodeError(error: SdkError): string {
  return `Zoneless${error}Error`;
}

/** `InvalidRequestError`. */
export function PythonError(error: SdkError): string {
  return `${error}Error`;
}

/** `InvalidRequestException`. An error of the API itself is an unknown one, as in Stripe's SDK. */
export function PhpError(error: SdkError): string {
  return error === 'API' ? 'UnknownApiErrorException' : `${error}Exception`;
}
