import type { BalanceTransaction } from './BalanceTransaction';
import type { Charge } from './Charge';
import type { Customer } from './Customer';
import type { PaymentIntent } from './PaymentIntent';

/** Status of a refund. */
export type RefundStatus =
  | 'canceled'
  | 'failed'
  | 'pending'
  | 'requires_action'
  | 'succeeded';

/** Why a refund did not reach the customer. */
export type RefundFailureReason = 'declined' | 'merchant_request';

/** Why a payment was refunded. */
export type RefundReason = 'duplicate' | 'fraudulent' | 'requested_by_customer';

/**
 * Represents money on its way back to the wallet that paid a charge.
 */
export interface Refund {
  /** Unique identifier for the object. Zoneless refund IDs are prefixed with `re_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'refund';
  /**
   * The amount of the refund, in cents.
   * @integer
   */
  amount: number;
  /** The balance transaction that took the amount of the refund off your balance. */
  balance_transaction: string | BalanceTransaction | null;
  /** The ID of the charge that is refunded. */
  charge: string | Charge;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** Currency code, in lowercase. For Zoneless, this is `usdc`. */
  currency: string;
  /** The ID of the customer whose payment is refunded, if the charge has one. */
  customer: string | Customer | null;
  /** Where the refund is sent, and the transaction that sends it. */
  destination_details: {
    /** The type of destination. For Zoneless, this is `crypto`. */
    type: 'crypto';
    /** The details of a refund sent to a wallet. */
    crypto: {
      /**
       * The signature of the Solana transaction that sends the refund. It is `null` until you
       * broadcast the transaction.
       */
      reference: string | null;
      /**
       * The address of the wallet the refund is sent to, which is the wallet that paid.
       * @zoneless_extension
       */
      wallet_address: string;
    };
  };
  /**
   * The balance transaction that put the amount back on your balance, after the refund failed or
   * was canceled.
   */
  failure_balance_transaction: string | BalanceTransaction | null;
  /**
   * Why the refund did not reach the customer, if it failed or was canceled.
   * @value declined The transaction of the refund was not accepted on chain.
   * @value merchant_request You canceled the refund.
   */
  failure_reason: RefundFailureReason | null;
  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing
   * additional information about the object in a structured format.
   */
  metadata: Record<string, string>;
  /** What you have to do for the refund to be sent, while its status is `requires_action`. */
  next_action: {
    /** The type of action. For Zoneless, this is `sign_transaction`. */
    type: 'sign_transaction';
  } | null;
  /** The ID of the PaymentIntent that is refunded, if the charge has one. */
  payment_intent: string | PaymentIntent | null;
  /** The ID of the payment method that paid the charge, if it has one. */
  payment_method: string | null;
  /**
   * Why the refund is `pending`.
   * @value processing The transaction was sent and has not been confirmed yet.
   */
  pending_reason: 'processing' | null;
  /**
   * Why the payment was refunded, if you gave a reason.
   * @value duplicate The customer was charged twice.
   * @value fraudulent The payment was fraudulent.
   * @value requested_by_customer The customer asked for the refund.
   */
  reason: RefundReason | null;
  /** The number of the refund on the receipts that are emailed for it. */
  receipt_number: string | null;
  /** The transfer reversal that goes with the refund, if the charge came from another account. */
  source_transfer_reversal: string | null;
  /**
   * The status of the refund.
   * @value canceled You canceled the refund before you signed it.
   * @value failed The transaction did not go through, and the amount is back on your balance.
   * @value pending The transaction was sent and has not been confirmed yet.
   * @value requires_action The refund waits for you to sign its transaction.
   * @value succeeded The wallet that paid has the money back.
   */
  status: RefundStatus;
  /** The transfer reversal that goes with the refund, if it took a transfer back. */
  transfer_reversal: string | null;

  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}

/**
 * What the build endpoint gives for a batch of refunds: an unsigned
 * transaction, ready to be signed by the platform's wallet.
 */
export interface RefundBatchBuildResponse {
  /** String representing the object's type. */
  object: 'refund_batch_build';
  /** The unsigned Solana transaction, as a base64-encoded string. */
  unsigned_transaction: string;
  /**
   * The network fee of the transaction, as estimated, in lamports. Your wallet pays it.
   * @integer
   */
  estimated_fee_lamports: number;
  /** The blockhash the transaction was built with. */
  blockhash: string;
  /**
   * The block height after which the transaction can no longer be sent.
   * @integer
   */
  last_valid_block_height: number;
  /** The refunds the transaction sends. */
  refunds: Refund[];
  /**
   * The total of the refunds, in cents.
   * @integer
   */
  total_amount: number;
  /**
   * The number of transfers in the transaction.
   * @integer
   */
  recipients_count: number;
}

/**
 * What the broadcast endpoint gives for a batch of refunds.
 */
export interface RefundBatchBroadcastResponse {
  /** String representing the object's type. */
  object: 'refund_batch_broadcast';
  /** The signature of the transaction on Solana. */
  signature: string;
  /**
   * What became of the transaction.
   * @value succeeded The transaction was confirmed, and the refunds have succeeded.
   * @value failed The transaction did not go through, and the refunds have failed.
   * @value pending The network has not answered yet. Broadcast the same signed transaction again to find out.
   */
  status: 'succeeded' | 'failed' | 'pending';
  /** The URL of the transaction in Solana Explorer. */
  viewer_url: string;
  /** The refunds, as they are after the broadcast. */
  refunds: Refund[];
  /** Why the transaction failed, if it did. */
  failure_message?: string;
}

/**
 * What an SDK's helper that builds, signs and broadcasts a batch of refunds
 * gives.
 */
export interface ProcessRefundsResult
  extends Omit<RefundBatchBroadcastResponse, 'object'> {
  /** The total of the refunds, in cents. */
  total_amount: number;
  /** Whether more refunds wait to be sent (call again if true). */
  has_more: boolean;
  /**
   * The signed transaction, as a base64-encoded string. Keep it while the
   * status is `pending`, to broadcast it again.
   */
  signed_transaction: string;
}
