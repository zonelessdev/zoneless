/**
 * Zoneless subscription billing helpers.
 *
 * Used to poll for subscriptions that need to recur and create cycle invoices.
 * Not a Stripe public API — Zoneless extension for self-hosted platforms.
 *
 * @zoneless_extension
 */

/** A per-subscription error from a billing run. */
export interface BillingRunError {
  /** ID of the subscription that failed. */
  subscription: string;
  /** Human-readable error message. */
  error: string;
}

/**
 * Response from POST /v1/billing/run_for_platform.
 * Summarizes one billing pass for the authenticated platform.
 */
export interface BillingRun {
  /** String representing the object's type. Always `billing.run`. */
  object: 'billing.run';
  /**
   * Total number of subscriptions considered in this pass (succeeded, failed, and skipped).
   * @integer
   */
  processed: number;
  /**
   * Subscriptions that were successfully invoiced and collected in this pass.
   * @integer
   */
  succeeded: number;
  /**
   * Subscriptions that failed during processing. See `errors` for details.
   * @integer
   */
  failed: number;
  /**
   * Subscriptions skipped in this pass (for example, already claimed by another runner or not due).
   * @integer
   */
  skipped: number;
  /** Per-subscription failure details from this pass. */
  errors: BillingRunError[];
}

/**
 * Response from GET /v1/billing/monitor/status.
 * Reports whether the in-process billing monitor is enabled and running.
 */
export interface BillingMonitorStatus {
  /** String representing the object's type. Always `billing.monitor_status`. */
  object: 'billing.monitor_status';
  /** True when the in-process monitor loop is active on this API instance. */
  running: boolean;
  /** True when BILLING_MONITOR_ENABLED is set on the API instance. */
  enabled: boolean;
  /**
   * Configured poll interval in milliseconds.
   * @integer
   */
  poll_interval_ms: number;
  /** Platform account the request was authenticated as. */
  platform_account: string;
}
