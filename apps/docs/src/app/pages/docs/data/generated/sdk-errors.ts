// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import type { Attribute } from '../types';

/** The error an SDK raises for a response. An SDK raises the first that fits. */
export const SDK_ERRORS: Attribute[] = [
  {
    name: 'ZonelessAuthenticationError',
    type: 'class',
    description:
      'The API key is missing or not valid. Raised for a 401 response. In Python it is <code>zoneless.AuthenticationError</code>, and in PHP <code>\\Zoneless\\Exception\\AuthenticationException</code>.',
  },
  {
    name: 'ZonelessPermissionError',
    type: 'class',
    description:
      'The API key is not allowed to make the request. Raised for a 403 response. In Python it is <code>zoneless.PermissionError</code>, and in PHP <code>\\Zoneless\\Exception\\PermissionException</code>.',
  },
  {
    name: 'ZonelessRateLimitError',
    type: 'class',
    description:
      'Too many requests reached the API too quickly. Raised for a 429 response. In Python it is <code>zoneless.RateLimitError</code>, and in PHP <code>\\Zoneless\\Exception\\RateLimitException</code>.',
  },
  {
    name: 'ZonelessInvalidRequestError',
    type: 'class',
    description:
      'The request had a parameter that is missing or not valid, or named something that does not exist. Raised for an error of type <code>invalid_request_error</code> or <code>validation_error</code>, and for any other 400 or 404 response. In Python it is <code>zoneless.InvalidRequestError</code>, and in PHP <code>\\Zoneless\\Exception\\InvalidRequestException</code>.',
  },
  {
    name: 'ZonelessIdempotencyError',
    type: 'class',
    description:
      'An idempotency key was used again with other parameters, or while its first request was still running. Raised for an error of type <code>idempotency_error</code>. In Python it is <code>zoneless.IdempotencyError</code>, and in PHP <code>\\Zoneless\\Exception\\IdempotencyException</code>.',
  },
  {
    name: 'ZonelessAPIError',
    type: 'class',
    description:
      "Something went wrong on the API's side. Raised for any other response. In Python it is <code>zoneless.APIError</code>, and in PHP <code>\\Zoneless\\Exception\\UnknownApiErrorException</code>.",
  },
];
