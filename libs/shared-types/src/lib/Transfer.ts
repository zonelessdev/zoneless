import type { Charge } from './Charge';
import type { Account } from './Account';
import type { BalanceTransaction } from './BalanceTransaction';
/**
 * The source balance this transfer came from.
 * In Stripe, this is typically 'card', 'fpx', or 'bank_account'.
 * For Zoneless (crypto), we use 'wallet'.
 */
export type TransferSourceType = 'card' | 'fpx' | 'bank_account' | 'wallet';

/**
 * Transfer Reversal object - represents a reversal of a transfer.
 */
export interface TransferReversal {
  /** Unique identifier for the object. Zoneless transfer reversal IDs are prefixed with `trr_z_`. */
  id: string;

  /** String representing the object's type. */
  object: 'transfer_reversal';

  /**
   * Amount reversed, in cents.
   * @integer
   */
  amount: number;

  /** Balance transaction that describes the impact on your account balance. */
  balance_transaction: string | BalanceTransaction | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;

  /** Three-letter ISO currency code, in lowercase. */
  currency: string;

  /**
   * Linked payment refund for the transfer reversal.
   * @remarks **Note:** A transfer does not create a payment on the connected account, so there is none to refund and this is always `null`.
   */
  destination_payment_refund: string | null;

  /** Set of key-value pairs for storing additional information. */
  metadata: Record<string, string>;

  /**
   * ID of the refund responsible for the transfer reversal.
   * @remarks **Note:** A refund does not reverse a transfer, so this is always `null`.
   */
  source_refund: string | null;

  /** ID of the transfer that was reversed. */
  transfer: string | Transfer;
}

/**
 * List of transfer reversals embedded in Transfer object.
 */
export interface TransferReversalsList {
  /** String representing the object's type. Always has the value `list`. */
  object: 'list';

  /** Details about each reversal. */
  data: TransferReversal[];

  /** True if this list has another page of items after this one that can be fetched. */
  has_more: boolean;

  /** The URL where this list can be accessed. */
  url: string;
}

/**
 * A Transfer is created when you move funds between accounts as part of Connect.
 */
export interface Transfer {
  /** Unique identifier for the object. Zoneless transfer IDs are prefixed with `tr_z_`. */
  id: string;

  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'transfer';

  /**
   * Amount in cents to be transferred.
   * @integer
   */
  amount: number;

  /**
   * Amount in cents reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).
   * @integer
   */
  amount_reversed: number;

  /** Balance transaction that describes the impact of this transfer on your account balance. */
  balance_transaction: string | BalanceTransaction | null;

  /**
   * Time that this record of the transfer was first created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;

  /**
   * Three-letter ISO currency code, in lowercase. For Zoneless, this is typically `usdc`.
   * @remarks **Difference from Stripe:** Zoneless uses `usdc` instead of fiat currencies like `usd`. The amount is still specified in cents (1/100 of a USDC).
   */
  currency: string;

  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;

  /** ID of the connected account the transfer was sent to. */
  destination: string | Account;

  /** The ID of the payment that the destination account received for the transfer. */
  destination_payment: string | null;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string>;

  /**
   * A list of reversals that have been applied to the transfer. It holds the 10 newest, with the newest first.
   */
  reversals: TransferReversalsList;

  /**
   * Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be `false`.
   */
  reversed: boolean;

  /**
   * ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.
   */
  source_transaction: string | Charge | null;

  /**
   * The source balance this transfer came from.
   * @value wallet Funds from the platform's USDC wallet balance. This is the only functional source type in Zoneless.
   * @remarks **Difference from Stripe:** Stripe supports `card`, `bank_account`, and `fpx` source types. Zoneless only uses `wallet` for USDC transfers. The other values are accepted by the API for migration compatibility but should not be used.
   */
  source_type: TransferSourceType;

  /**
   * A string that identifies this transaction as part of a group. Useful for grouping transfers related to the same order or transaction.
   */
  transfer_group: string | null;

  /**
   * The account ID that created/owns this transfer.
   * @zoneless_extension
   */
  account: string;

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}
