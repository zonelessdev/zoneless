import type { ApiErrorType } from '@zoneless/shared-types';

/**
 * Centralized error definitions for consistent error handling
 */

export interface ErrorDefinition {
  message: string;
  status: number;
  type: ApiErrorType;
  /** A short name for what went wrong: Stripe's, where Stripe has one. */
  code?: string;
  /** What the ID in the path of a request is called, for an object that is not found. */
  pathParam?: string;
}

export const ERRORS = {
  // Authentication errors
  UNAUTHORIZED: {
    message: 'Authentication required',
    status: 401,
    type: 'invalid_request_error',
  },
  INVALID_TOKEN: {
    message: 'Invalid or expired token',
    status: 401,
    type: 'invalid_request_error',
  },
  INVALID_API_KEY: {
    message: 'Invalid API key',
    status: 401,
    type: 'invalid_request_error',
  },
  LINK_ALREADY_USED: {
    message: 'This link has already been used',
    status: 410,
    type: 'invalid_request_error',
    code: 'link_expired',
  },

  // Authorization errors
  PERMISSION_DENIED: {
    message: 'You do not have permission to perform this action',
    status: 403,
    type: 'invalid_request_error',
  },
  NOT_ACCOUNT_OWNER: {
    message: 'You are not the owner of this account',
    status: 403,
    type: 'invalid_request_error',
  },
  ACCOUNT_DISABLED: {
    message: 'This account has been disabled by the instance operator',
    status: 403,
    type: 'invalid_request_error',
    code: 'account_disabled',
  },
  OPERATOR_MANAGED: {
    message:
      'This instance is operator-managed. Platform accounts are provisioned by the operator.',
    status: 403,
    type: 'invalid_request_error',
    code: 'operator_managed',
  },
  SINGLE_TENANT_LIMIT: {
    message:
      'This instance is configured for single-tenant mode and a platform already exists.',
    status: 403,
    type: 'invalid_request_error',
    code: 'single_tenant_limit',
  },
  COMPLIANCE_RESTRICTED: {
    message:
      'This wallet address cannot be added due to compliance restrictions',
    status: 403,
    type: 'invalid_request_error',
    code: 'compliance_error',
  },

  // Resource errors
  ACCOUNT_NOT_FOUND: {
    message: 'Account not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
  },
  NO_SUCH_CONNECTED_ACCOUNT: {
    message: 'No such connected account',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
  },
  PERSON_NOT_FOUND: {
    message: 'Person not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'person',
  },
  TRANSFER_NOT_FOUND: {
    message: 'Transfer not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'transfer',
  },
  TRANSFER_REVERSAL_NOT_FOUND: {
    message: 'Transfer reversal not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  PAYOUT_NOT_FOUND: {
    message: 'Payout not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'payout',
  },
  EXTERNAL_WALLET_NOT_FOUND: {
    message: 'External wallet not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  BALANCE_NOT_FOUND: {
    message: 'Balance not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
  },
  BALANCE_TRANSACTION_NOT_FOUND: {
    message: 'Balance transaction not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  TOPUP_NOT_FOUND: {
    message: 'Top-up not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'topup',
  },
  WEBHOOK_ENDPOINT_NOT_FOUND: {
    message: 'Webhook endpoint not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'webhook_endpoint',
  },
  API_KEY_NOT_FOUND: {
    message: 'API key not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  EVENT_NOT_FOUND: {
    message: 'Event not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  ROUTE_NOT_FOUND: {
    message: 'Route not found',
    status: 404,
    type: 'invalid_request_error',
  },
  PRODUCT_NOT_FOUND: {
    message: 'Product not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  PRICE_NOT_FOUND: {
    message: 'Price not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'price',
  },
  CUSTOMER_NOT_FOUND: {
    message: 'Customer not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  COUPON_NOT_FOUND: {
    message: 'Coupon not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'coupon',
  },
  PROMOTION_CODE_NOT_FOUND: {
    message: 'Promotion code not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'promotion_code',
  },
  TAX_ID_NOT_FOUND: {
    message: 'Tax ID not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  TAX_ID_INVALID: {
    message: 'The tax ID does not have the format of its type',
    status: 400,
    type: 'invalid_request_error',
    code: 'tax_id_invalid',
  },
  CHECKOUT_SESSION_NOT_FOUND: {
    message: 'Checkout session not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'session',
  },
  PAYMENT_INTENT_NOT_FOUND: {
    message: 'Payment intent not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'intent',
  },
  PAYMENT_LINK_NOT_FOUND: {
    message: 'Payment link not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'payment_link',
  },
  PAYMENT_LINK_INACTIVE: {
    message: 'This payment link has been deactivated',
    status: 400,
    type: 'invalid_request_error',
  },
  REFUND_NOT_FOUND: {
    message: 'Refund not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'refund',
  },
  CHARGE_NOT_FOUND: {
    message: 'Charge not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  INVOICE_ITEM_NOT_FOUND: {
    message: 'Invoice item not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  INVOICE_NOT_FOUND: {
    message: 'Invoice not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'invoice',
  },
  SUBSCRIPTION_NOT_FOUND: {
    message: 'Subscription not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
    pathParam: 'id',
  },
  SUBSCRIPTION_ITEM_NOT_FOUND: {
    message: 'Subscription item not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
  },
  VERIFICATION_SESSION_NOT_FOUND: {
    message: 'Verification session not found',
    status: 404,
    type: 'invalid_request_error',
    code: 'resource_missing',
  },

  // Validation errors
  INVALID_REQUEST: {
    message: 'Invalid request',
    status: 400,
    type: 'invalid_request_error',
  },

  BALANCE_INSUFFICIENT: {
    message: 'Insufficient funds',
    status: 400,
    type: 'invalid_request_error',
    code: 'balance_insufficient',
  },
  NO_WALLET_CONFIGURED: {
    message: 'No wallet is configured to receive payments',
    status: 400,
    type: 'invalid_request_error',
    code: 'no_wallet_configured',
  },
  PAYMENT_FAILED: {
    message: 'The payment failed',
    status: 402,
    type: 'card_error',
  },

  // Conflict errors
  IDEMPOTENCY_KEY_IN_USE: {
    message: 'Request is currently processing. Please try again later.',
    status: 409,
    type: 'invalid_request_error',
    code: 'idempotency_key_in_use',
  },
  IDEMPOTENCY_KEY_REUSED: {
    message:
      'This idempotency key was first used with other parameters. Use another key for a different request.',
    status: 400,
    type: 'idempotency_error',
  },
  RESOURCE_ALREADY_EXISTS: {
    message: 'Resource already exists',
    status: 409,
    type: 'invalid_request_error',
    code: 'resource_already_exists',
  },
  LOCK_TIMEOUT: {
    message:
      'This object cannot be changed right now because another request is changing it. Please try again.',
    status: 409,
    type: 'invalid_request_error',
    code: 'lock_timeout',
  },

  // Rate limiting
  RATE_LIMITED: {
    message: 'Too many requests. Please try again later.',
    status: 429,
    type: 'invalid_request_error',
    code: 'rate_limit',
  },

  // Server errors
  UPSTREAM_ERROR: {
    message: 'A service the API depends on did not answer as expected',
    status: 502,
    type: 'api_error',
  },
  INTERNAL_ERROR: {
    message: 'An unexpected error occurred',
    status: 500,
    type: 'api_error',
  },
} as const satisfies Record<string, ErrorDefinition>;
