import type { Charge } from './Charge';
import type { Payout } from './Payout';
import type { Refund } from './Refund';
import type { TopUp } from './TopUp';
import type { Transfer } from './Transfer';
/**
 * Fee detail breakdown for a balance transaction.
 */
export interface BalanceTransactionFeeDetail {
  /**
   * Amount of the fee, in cents.
   * @integer
   */
  amount: number;
  /** ID of the platform application that earned the fee. */
  application: string | null;
  /** Currency code, in lowercase. For Zoneless, this is `usdc`. */
  currency: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /**
   * Type of the fee: `application_fee`, `payment_method_passthrough_fee`, `platform_fee`, or `tax`.
   */
  type:
    | 'application_fee'
    | 'payment_method_passthrough_fee'
    | 'stripe_fee'
    | 'tax';
}

/**
 * Balance type that this transaction impacts.
 */
export type BalanceTransactionBalanceType =
  | 'issuing'
  | 'payments'
  | 'refund_and_dispute_prefunding';

/**
 * Transaction status.
 */
export type BalanceTransactionStatus = 'available' | 'pending';

/**
 * Transaction type for balance transactions.
 */
export type BalanceTransactionType =
  | 'adjustment'
  | 'advance'
  | 'advance_funding'
  | 'anticipation_repayment'
  | 'application_fee'
  | 'application_fee_refund'
  | 'charge'
  | 'connect_collection_transfer'
  | 'contribution'
  | 'payment'
  | 'payment_failure_refund'
  | 'payment_refund'
  | 'payment_reversal'
  | 'payout'
  | 'payout_cancel'
  | 'payout_failure'
  | 'refund'
  | 'refund_failure'
  | 'reserve_transaction'
  | 'reserved_funds'
  | 'stripe_fee'
  | 'stripe_fx_fee'
  | 'tax_fee'
  | 'topup'
  | 'topup_reversal'
  | 'transfer'
  | 'transfer_cancel'
  | 'transfer_failure'
  | 'transfer_refund';

/**
 * Represents funds moving through an account balance.
 */
export interface BalanceTransaction {
  /**
   * Unique identifier for the object. Zoneless balance transaction IDs are prefixed with `txn_z_`.
   */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'balance_transaction';
  /**
   * Gross amount of this transaction (in cents). A positive value represents funds received, and a negative value represents funds sent to another party.
   * @integer
   */
  amount: number;
  /**
   * The date that the transaction's net funds become available in the Zoneless balance.
   * @timestamp
   */
  available_on: number;
  /**
   * The balance that this transaction impacts. For most Zoneless transactions, this is `payments`.
   * @value payments Balance Transactions that affect your Payments balance.
   * @remarks **Difference from Stripe:** Zoneless only uses the `payments` balance type. Stripe's `issuing` and `refund_and_dispute_prefunding` types are not applicable.
   */
  balance_type: BalanceTransactionBalanceType;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /**
   * Currency code, in lowercase. For Zoneless, this is `usdc`.
   * @remarks **Difference from Stripe:** Always `usdc` instead of fiat currency codes like `usd`.
   */
  currency: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /**
   * Fees (in cents) paid for this transaction. Represented as a positive integer when assessed.
   * @integer
   */
  fee: number;
  /** Detailed breakdown of fees (in cents) paid for this transaction. */
  fee_details: BalanceTransactionFeeDetail[];
  /**
   * Net impact to your Zoneless balance (in cents). A positive value represents incrementing a balance, and a negative value decrementing a balance. You can calculate the net impact of a transaction on a balance by `amount` - `fee`.
   * @integer
   */
  net: number;
  /**
   * A category that helps you understand balance transactions from an accounting perspective. Common values include `transfer`, `transfer_reversal`, `payout`, and `topup`.
   */
  reporting_category: string;
  /** The ID of the object that this transaction relates to (e.g., a Charge, Transfer, Payout, Refund, or TopUp). */
  source: string | Charge | Payout | Refund | TopUp | Transfer | null;
  /**
   * The transaction's net funds status in the Zoneless balance.
   * @value available Funds are available for use.
   * @value pending Funds are not yet available.
   */
  status: BalanceTransactionStatus;
  /**
   * Transaction type. The most common types for Zoneless are `transfer`, `payout`, and `topup`.
   * @value transfer Funds transferred to an account.
   * @value transfer_cancel A transfer was canceled.
   * @value transfer_failure A transfer failed.
   * @value transfer_refund A transfer was reversed, in whole or in part.
   * @value payout Funds paid out to an external wallet.
   * @value payout_cancel A payout was canceled.
   * @value payout_failure A payout failed.
   * @value payment_refund A payment was refunded to the wallet that paid.
   * @value refund_failure A refund failed or was canceled, and its amount was put back.
   * @value topup Funds added to the balance.
   * @value topup_reversal A topup was reversed.
   * @value application_fee Platform fee collected.
   * @value application_fee_refund Platform fee refunded.
   * @value adjustment Manual balance adjustment.
   */
  type: BalanceTransactionType;
  /**
   * The account ID this balance transaction belongs to.
   * @zoneless_extension
   */
  account: string;
  /**
   * Metadata key-value pairs.
   * @zoneless_extension
   */
  metadata?: Record<string, string>;

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}
