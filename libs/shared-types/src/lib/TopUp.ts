import type { BalanceTransaction } from './BalanceTransaction';
/**
 * Top-up object representing an incoming deposit to the platform balance.
 * Follows Stripe's TopUp API structure.
 * @see https://docs.stripe.com/api/topups/object
 */
export interface TopUp {
  /** Unique identifier for the object. Zoneless top-up IDs are prefixed with `tu_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'topup';
  /**
   * Amount transferred in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
   * @integer
   */
  amount: number;
  /**
   * ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.
   */
  balance_transaction: string | BalanceTransaction | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
   * @remarks **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
   */
  currency: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /**
   * Date the funds are expected to arrive in your Zoneless account. May not be specified depending on status of top-up.
   * @timestamp
   * @remarks **Difference from Stripe:** USDC deposits on Solana are typically available immediately after blockchain confirmation, unlike traditional bank transfers.
   */
  expected_availability_date: number | null;
  /** Error code explaining reason for top-up failure if available. */
  failure_code: string | null;
  /** Message to user further explaining reason for top-up failure if available. */
  failure_message: string | null;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /**
   * Set of key-value pairs that you can attach to an object. For blockchain deposits, this automatically includes `blockchain_tx`, `network`, and `sender_address`.
   */
  metadata: Record<string, string>;
  /**
   * Information about the funding source for this top-up.
   * @remarks **Difference from Stripe:** Zoneless uses a simplified source object with type `crypto_deposit` for blockchain deposits.
   */
  source: TopUpSource | null;
  /**
   * Extra information about a top-up. Limited to 15 ASCII characters.
   * @remarks **Difference from Stripe:** Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility.
   */
  statement_descriptor: string | null;
  /**
   * The status of the top-up.
   * @value canceled The top-up was canceled before funds arrived.
   * @value failed The top-up failed to process.
   * @value pending The top-up is waiting for funds to arrive.
   * @value reversed The top-up was reversed.
   * @value succeeded Funds have arrived and are available.
   */
  status: TopUpStatus;
  /** A string that identifies this top-up as part of a group. */
  transfer_group: string | null;

  // Zoneless extensions (not in Stripe)
  /**
   * The platform account this top-up belongs to.
   * @zoneless_extension
   */
  account: string;
  /**
   * Unix timestamp in seconds when funds actually arrived. `null` if the top-up is still pending.
   * @timestamp
   * @zoneless_extension
   */
  arrival_date: number | null;

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}

/**
 * Top-up status values matching Stripe's API
 */
export type TopUpStatus =
  | 'canceled'
  | 'failed'
  | 'pending'
  | 'reversed'
  | 'succeeded';

/**
 * Simplified source object for top-ups.
 * In Stripe, this is a complex deprecated field. We use a simplified version for crypto deposits.
 */
export interface TopUpSource {
  /** Unique identifier for the source. */
  id: string;
  /** String representing the object's type. Always `source`. */
  object: 'source';
  /** The type of source. For Zoneless, this is `crypto_deposit`. */
  type: 'crypto_deposit';
  /** Additional metadata about the source. */
  metadata?: Record<string, string>;
}

/**
 * Response from POST /v1/topups/check-deposits
 * Returns the result of checking the blockchain for new deposits.
 */
export interface CheckDepositsResponse {
  /** String representing the object's type. Always `check_deposits_result`. */
  object: 'check_deposits_result';
  /**
   * Number of new deposits successfully processed.
   * @integer
   */
  processed: number;
  /**
   * Number of errors encountered during processing.
   * @integer
   */
  errors: number;
  /** Array of newly created `Top-up` objects for the detected deposits. */
  topups: TopUp[];
  /** A human-readable message describing the result. */
  message: string;
}
