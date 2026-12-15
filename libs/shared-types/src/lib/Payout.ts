import type { ExternalWallet } from './ExternalWallet';
import type { BalanceTransaction } from './BalanceTransaction';
/**
 * Payout failure codes
 * These map to crypto/blockchain-specific failure reasons.
 */
export type PayoutFailureCode =
  | 'account_closed'
  | 'account_frozen'
  | 'could_not_process'
  | 'declined'
  | 'insufficient_funds'
  | 'invalid_account_number'
  | 'invalid_currency'
  | 'wallet_not_found'
  | 'sanctioned_address'
  | 'blockchain_error';

/**
 * The statuses of a payout.
 */
export type PayoutStatus =
  | 'pending'
  | 'processing'
  | 'in_transit'
  | 'paid'
  | 'failed'
  | 'canceled';

/**
 * Payout method - how the payout is sent
 * For crypto, 'instant' is the primary method.
 */
export type PayoutMethod = 'standard' | 'instant';

/**
 * Payout destination type
 * Stripe uses 'bank_account' or 'card', we use 'wallet' for crypto.
 */
export type PayoutDestinationType = 'wallet';

/**
 * Source type - the balance source the payout draws from
 * Stripe uses 'card', 'bank_account', or 'fpx'
 * We use 'wallet' for crypto balances.
 */
export type PayoutSourceType = 'wallet';

export interface Payout {
  /** Unique identifier for the object. Zoneless payout IDs are prefixed with `po_z_`. */
  id: string;

  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'payout';

  /**
   * The connected account ID this payout belongs to.
   * @zoneless_extension
   */
  account: string;

  /**
   * The amount (in cents) that transfers to the connected account's wallet.
   * @integer
   */
  amount: number;

  /**
   * Date when the payout arrived at the destination wallet. Until the payout is paid, this is the time it was created.
   * @timestamp
   * @remarks **Difference from Stripe:** Stripe payouts can take days to arrive at a bank account. Zoneless payouts on Solana typically complete within seconds.
   */
  arrival_date: number;

  /**
   * Returns `true` if the payout is created by an automated payout schedule and `false` if it's requested manually via the API.
   */
  automatic: boolean;

  /**
   * ID of the balance transaction that describes the impact of this payout on the connected account's balance.
   */
  balance_transaction: string | BalanceTransaction | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;

  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
   * @remarks **Difference from Stripe:** Stripe uses ISO currency codes like `usd`. Zoneless uses `usdc` for USDC stablecoin payouts.
   */
  currency: string;

  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;

  /**
   * ID of the external wallet the payout is sent to.
   * @remarks **Difference from Stripe:** Stripe's destination is a bank account or card ID. Zoneless uses an external wallet ID (`wa_z_` prefix) representing a Solana wallet address.
   */
  destination: string | ExternalWallet;

  /**
   * ID of the balance transaction that returns the amount of this payout to the balance, if the payout failed or was canceled.
   */
  failure_balance_transaction: string | BalanceTransaction | null;

  /**
   * Error code that provides a reason for a payout failure, if available.
   * @value insufficient_funds The connected account has insufficient funds in their balance.
   * @value wallet_not_found The destination wallet could not be found or is invalid.
   * @value sanctioned_address The destination wallet is on a sanctions list.
   * @value blockchain_error The Solana blockchain returned an error during transfer.
   * @value could_not_process The payout could not be processed.
   * @value declined The payout was declined.
   * @value invalid_currency The currency is not supported.
   */
  failure_code?: PayoutFailureCode | null;

  /** Message that provides the reason for a payout failure, if available. */
  failure_message?: string | null;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   * @remarks After a successful payout, this object also holds the details of the blockchain transaction: `network`, `blockchain_tx`, `viewer_url`, `gas_fee` and `gas_fee_currency`.
   */
  metadata: {
    /**
     * Signature of the on-chain transaction that paid the payout.
     * @zoneless_extension
     */
    blockchain_tx?: string;
    /**
     * The blockchain network the payout was sent on.
     * @zoneless_extension
     */
    network?: string;
    /**
     * URL of the transaction in a block explorer.
     * @zoneless_extension
     */
    viewer_url?: string;
    /**
     * The network fee paid for the transaction.
     * @zoneless_extension
     */
    gas_fee?: number;
    /**
     * The currency the network fee was paid in.
     * @zoneless_extension
     */
    gas_fee_currency?: string;
    [key: string]: string | number | undefined;
  };

  /**
   * The method used to send this payout.
   * @value instant Immediate transfer to the destination wallet. Default for Zoneless.
   * @value standard Standard transfer timing.
   * @remarks **Difference from Stripe:** Zoneless defaults to `instant` since Solana transactions settle in seconds. Stripe defaults to `standard` for bank transfers.
   */
  method: PayoutMethod;

  /**
   * The source balance this payout came from. Always `wallet` for Zoneless.
   * @remarks **Difference from Stripe:** Stripe uses `card`, `bank_account`, or `fpx`. Zoneless uses `wallet` representing the USDC balance.
   */
  source_type: PayoutSourceType;

  /**
   * Extra information about the payout for internal reference. This is stored for record-keeping but does not appear on blockchain transactions.
   * @remarks **Difference from Stripe:** Bank statement descriptors don't apply to blockchain transactions. This field is retained for API compatibility.
   */
  statement_descriptor?: string | null;

  /**
   * Current status of the payout.
   * @value pending The payout has been created and is waiting to be sent.
   * @value processing The payout is being prepared for blockchain submission.
   * @value in_transit The payout has been submitted to the Solana blockchain and is awaiting confirmation.
   * @value paid The payout has been confirmed on the blockchain.
   * @value failed The payout failed. Check `failure_code` and `failure_message` for details.
   * @value canceled The payout was canceled before it was sent.
   */
  status: PayoutStatus;

  /**
   * The destination type. Always `wallet` for Zoneless USDC payouts.
   * @remarks **Difference from Stripe:** Stripe uses `bank_account` or `card`. Zoneless uses `wallet` for Solana wallets.
   * @zoneless_extension_value wallet
   */
  type: PayoutDestinationType;

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}

export interface PayoutResponse {
  network: string;
  blockchain_tx: string;
  gas_fee: number;
  gas_fee_currency: string;
  viewer_url: string;
  status: 'paid' | 'failed';
  failure_code?: PayoutFailureCode;
  failure_message?: string;
}

/**
 * Response from the build endpoint for batch payouts.
 * Contains an unsigned transaction ready for local signing.
 */
export interface PayoutBatchBuildResponse {
  /** String representing the object's type. */
  object: 'payout_batch_build';
  /** Base64-encoded unsigned Solana transaction. */
  unsigned_transaction: string;
  /**
   * Estimated transaction fee in lamports.
   * @integer
   */
  estimated_fee_lamports: number;
  /** Blockhash used for the transaction. */
  blockhash: string;
  /**
   * Block height after which the transaction expires.
   * @integer
   */
  last_valid_block_height: number;
  /** Array of payout objects included in the transaction. */
  payouts: Payout[];
  /**
   * Total amount in cents being paid out.
   * @integer
   */
  total_amount: number;
  /**
   * Number of recipients in the transaction.
   * @integer
   */
  recipients_count: number;
}

/**
 * Response from the broadcast endpoint for batch payouts.
 * Contains the result of broadcasting the signed transaction.
 */
export interface PayoutBatchBroadcastResponse {
  /** String representing the object's type. */
  object: 'payout_batch_broadcast';
  /** Transaction signature on Solana. */
  signature: string;
  /**
   * What became of the transaction.
   * @value paid The transaction was confirmed, and the payouts are paid.
   * @value failed The transaction did not go through, and the payouts have failed.
   * @value in_transit The network has not answered yet. Broadcast the same signed transaction again to find out.
   */
  status: 'paid' | 'failed' | 'in_transit';
  /** URL to view the transaction on Solana Explorer. */
  viewer_url: string;
  /** Array of updated payout objects. */
  payouts: Payout[];
  /** Error message if the transaction failed. */
  failure_message?: string;
}

/**
 * Result of the processPending operation.
 */
export interface ProcessPendingResult {
  /** Transaction signature on Solana. */
  signature: string;
  /** What became of the transaction, as the broadcast endpoint says. */
  status: PayoutBatchBroadcastResponse['status'];
  /** URL to view the transaction on Solana Explorer. */
  viewer_url: string;
  /** Array of processed payout objects. */
  payouts: Payout[];
  /** Total amount in cents that was paid out. */
  total_amount: number;
  /** Whether there are more pending payouts to process (call again if true). */
  has_more: boolean;
  /** Error message if the operation failed. */
  failure_message?: string;
  /**
   * The signed transaction, as a base64-encoded string. Keep it while the
   * status is `in_transit`, to broadcast it again.
   */
  signed_transaction: string;
}
