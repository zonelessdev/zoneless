/**
 * The errors the SDK throws, with the classes Stripe's Node SDK has: a
 * `StripeInvalidRequestError` there is a `ZonelessInvalidRequestError` here.
 */

import {
  ERROR_RULES,
  FALLBACK_ERROR,
  type ResponseError,
} from './generated/ErrorRules';

/** What an error is built from: the `error` object of a response, and the response it came in. */
export interface ZonelessRawError {
  message?: string;
  /** The `type` the API gave the error, such as `invalid_request_error`. */
  type?: string;
  code?: string;
  param?: string;
  statusCode?: number;
  headers?: Record<string, string>;
  requestId?: string;
  /** The error that stopped the request, when it never reached the API. */
  detail?: unknown;
}

/** The error every other error of the SDK extends. */
export class ZonelessError extends Error {
  /** The name of the error's class, such as `ZonelessInvalidRequestError`. */
  readonly type: string;
  /** The `type` the API gave the error, such as `invalid_request_error`. */
  readonly rawType?: string;
  /** A short string that says which error this is, for the errors that have one. */
  readonly code?: string;
  /** The parameter the error is about, if it is about one. */
  readonly param?: string;
  /** The HTTP status of the response. */
  readonly statusCode?: number;
  /** The headers of the response. */
  readonly headers?: Record<string, string>;
  /** The ID of the request, from the `X-Request-Id` header of the response. */
  readonly requestId?: string;
  /** The error that stopped the request, when it never reached the API. */
  readonly detail?: unknown;
  readonly raw: ZonelessRawError;

  constructor(raw: ZonelessRawError = {}, type?: string) {
    super(raw.message ?? '');
    this.type = type ?? new.target.name;
    this.name = this.type;
    this.raw = raw;
    this.rawType = raw.type;
    this.code = raw.code;
    this.param = raw.param;
    this.statusCode = raw.statusCode;
    this.headers = raw.headers;
    this.requestId = raw.requestId;
    this.detail = raw.detail;
  }

  /**
   * The error for a response the API gave, chosen by its status and its type.
   * The rules come from the OpenAPI spec, as they do in every SDK.
   */
  static generate(raw: ZonelessRawError): ZonelessError {
    const rule = ERROR_RULES.find(
      ({ status, type }) =>
        (status === undefined || status === raw.statusCode) &&
        (type === undefined || type === raw.type)
    );
    return new RESPONSE_ERRORS[rule?.error ?? FALLBACK_ERROR](raw);
  }
}

/** Never thrown: Zoneless has no cards. Kept so that a check written for `StripeCardError` still compiles. */
export class ZonelessCardError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessCardError');
  }
}

/** The request had a parameter that is missing or not valid, or named something that does not exist. */
export class ZonelessInvalidRequestError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessInvalidRequestError');
  }
}

/** Something went wrong on the API's side, or its response could not be read. */
export class ZonelessAPIError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessAPIError');
  }
}

/** The API key is missing or not valid. */
export class ZonelessAuthenticationError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessAuthenticationError');
  }
}

/** The API key is not allowed to make the request. */
export class ZonelessPermissionError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessPermissionError');
  }
}

/** Too many requests reached the API too quickly. */
export class ZonelessRateLimitError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessRateLimitError');
  }
}

/** The request did not reach the API, or no response came back in time. */
export class ZonelessConnectionError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessConnectionError');
  }
}

/** The signature of a webhook does not match its payload. */
export class ZonelessSignatureVerificationError extends ZonelessError {
  readonly header: string | Uint8Array;
  readonly payload: string | Uint8Array;

  constructor(
    header: string | Uint8Array,
    payload: string | Uint8Array,
    raw: ZonelessRawError = {}
  ) {
    super(raw, 'ZonelessSignatureVerificationError');
    this.header = header;
    this.payload = payload;
  }
}

/** An idempotency key was used again with other parameters, or while its first request was still running. */
export class ZonelessIdempotencyError extends ZonelessError {
  constructor(raw: ZonelessRawError = {}) {
    super(raw, 'ZonelessIdempotencyError');
  }
}

/** The class of each error the rules name. */
const RESPONSE_ERRORS: Record<
  ResponseError,
  new (raw: ZonelessRawError) => ZonelessError
> = {
  ZonelessAPIError,
  ZonelessAuthenticationError,
  ZonelessIdempotencyError,
  ZonelessInvalidRequestError,
  ZonelessPermissionError,
  ZonelessRateLimitError,
};

/** The classes at `Zoneless.errors`, where Stripe's SDK has its own at `Stripe.errors`. */
export const errors = {
  ZonelessError,
  ZonelessCardError,
  ZonelessInvalidRequestError,
  ZonelessAPIError,
  ZonelessAuthenticationError,
  ZonelessPermissionError,
  ZonelessRateLimitError,
  ZonelessConnectionError,
  ZonelessSignatureVerificationError,
  ZonelessIdempotencyError,
};
