/**
 * Stripe-compatible Balance object for Zoneless Connect.
 * Represents the balance of funds in an account.
 *
 * @see https://docs.stripe.com/api/balance/balance_object
 */

// ─────────────────────────────────────────────────────────────────────────────
// Balance Details (extended view with on-chain data)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extended balance view combining on-chain wallet data with
 * internal balance records. Used by the platform dashboard
 * to show a full breakdown of funds.
 * @zoneless_extension
 */
export interface BalanceDetails {
  object: 'balance_details';
  /** USDC balance held in the on-chain wallet (human-readable, e.g. 100.50) */
  wallet_usdc: number;
  /** SOL balance held in the on-chain wallet (human-readable, e.g. 0.05) */
  wallet_sol: number;
  /** Total available balance across all connected accounts (in cents) */
  connected_accounts_owed: number;
  /** Platform's own available balance from the internal ledger (in cents) */
  platform_available: number;
  /** Platform's own pending balance from the internal ledger (in cents) */
  platform_pending: number;
  /** The wallet address these balances correspond to */
  wallet_address: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Source Types (breakdown by source)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Breakdown of balance by source types.
 * For Zoneless, we use `wallet` instead of Stripe's `card`.
 */
export interface BalanceSourceTypes {
  /**
   * Amount from wallet-based payments (USDC transfers).
   * @integer
   * @remarks **Difference from Stripe:** Zoneless uses `wallet` instead of Stripe's `card`, `bank_account`, and `fpx` source types.
   * @zoneless_extension
   */
  wallet?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Balance Amount (for available/pending arrays)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Balance amount for a specific currency.
 */
export interface BalanceAmount {
  /**
   * Balance amount in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
   * @integer
   */
  amount: number;

  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
   * @remarks **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
   */
  currency: string;

  /**
   * Breakdown of balance by source types. For Zoneless, funds come from wallet-based USDC transfers.
   */
  source_types?: BalanceSourceTypes;
}

// ─────────────────────────────────────────────────────────────────────────────
// Balance Object
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The Balance object represents the current balance of an account.
 *
 * Note: Stripe's Balance object doesn't have `id`, `account`, or `created` fields.
 * These are Zoneless extensions for internal storage and are marked as such.
 */
export interface Balance {
  /**
   * Unique identifier for the balance record.
   * @zoneless_extension
   */
  id: string;

  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'balance';

  /**
   * The account ID this balance belongs to.
   * @zoneless_extension
   */
  account: string;

  /**
   * Has the value `true` if the object exists in live mode or the value
   * `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Available funds that you can transfer or pay out.
   * You can find the available balance for each currency in this array.
   */
  available: BalanceAmount[];

  /**
   * Funds that aren't available in the balance yet.
   * You can find the pending balance for each currency in this array.
   */
  pending: BalanceAmount[];

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}
