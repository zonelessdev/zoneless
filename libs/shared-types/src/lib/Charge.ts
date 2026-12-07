import type { Transfer } from './Transfer';
import type { Account } from './Account';
import type { BalanceTransaction } from './BalanceTransaction';
import type { PaymentIntent } from './PaymentIntent';
import type { Customer } from './Customer';

/**
 * Billing information associated with the payment method at the time of the transaction.
 */
export interface ChargeBillingDetails {
  /** Billing address. */
  address: {
    /** City, district, suburb, town, or village. */
    city: string | null;
    /** Two-letter country code (ISO 3166-1 alpha-2). */
    country: string | null;
    /** Address line 1, such as the street, PO Box, or company name. */
    line1: string | null;
    /** Address line 2, such as the apartment, suite, unit, or building. */
    line2: string | null;
    /** ZIP or postal code. */
    postal_code: string | null;
    /** State, county, province, or region (ISO 3166-2). */
    state: string | null;
  } | null;
  /** Email address. */
  email: string | null;
  /** Full name. */
  name: string | null;
  /** Billing phone number (including extension). */
  phone: string | null;
  /** Taxpayer identification number, when provided. */
  tax_id: string | null;
}

/**
 * Details about whether the payment was accepted, and why.
 */
export interface ChargeOutcome {
  /** A more detailed explanation of how to proceed after a declined payment. */
  advice_code:
    | 'confirm_card_data'
    | 'do_not_try_again'
    | 'try_again_later'
    | null;
  /** For declined charges, a code indicating advice returned by the network. */
  network_advice_code: string | null;
  /** For declined charges, a code indicating why the charge failed. */
  network_decline_code: string | null;
  /**
   * Possible values are `approved_by_network`, `declined_by_network`, `not_sent_to_network`, and
   * `reversed_after_approval`.
   */
  network_status:
    | 'approved_by_network'
    | 'declined_by_network'
    | 'not_sent_to_network'
    | 'reversed_after_approval'
    | null;
  /** A more detailed explanation of the outcome's `type`. */
  reason: string | null;
  /**
   * Risk evaluation for the payment. Possible values are `normal`, `elevated`, `highest`,
   * `not_assessed`, or `unknown`.
   */
  risk_level:
    | 'normal'
    | 'elevated'
    | 'highest'
    | 'not_assessed'
    | 'unknown'
    | null;
  /**
   * Numeric risk score between 0 and 100, when available.
   * @integer
   */
  risk_score: number | null;
  /** The ID of the risk rule that matched the payment, if applicable. */
  rule: string | null;
  /**
   * A human-readable description of the outcome, intended for you (the recipient of the payment),
   * not your customer.
   */
  seller_message: string | null;
  /** Outcome type for the charge. */
  type:
    | 'authorized'
    | 'manual_review'
    | 'issuer_declined'
    | 'blocked'
    | 'invalid';
}

/**
 * Crypto payment method snapshot on a Charge.
 * Primary payment method details shape for Zoneless (USDC on Solana).
 */
export interface ChargePaymentMethodDetailsCrypto {
  /** The wallet address of the customer. */
  buyer_address: string | null;
  /**
   * A unique fingerprint of the crypto wallet used for this payment.
   * @zoneless_extension
   */
  fingerprint: string | null;
  /**
   * The blockchain network that the transaction was sent on.
   * @value solana Solana (primary network for Zoneless).
   * @remarks **Difference from Stripe:** Zoneless settles on Solana. Other networks are accepted for schema compatibility.
   */
  network: 'base' | 'ethereum' | 'polygon' | 'solana' | 'sui' | 'tempo' | null;
  /**
   * The token currency that the transaction was sent with.
   * @value usdc USDC (primary currency for Zoneless).
   */
  token_currency:
    | 'phantom_cash'
    | 'usdc'
    | 'usdg'
    | 'usdp'
    | 'usdsui'
    | 'usdt'
    | null;
  /** The blockchain transaction hash of the crypto payment. */
  transaction_hash: string | null;
}

/**
 * Details about the payment method at the time of the transaction.
 * Crypto is typed for Zoneless; traditional Stripe payment method hashes are opaque stubs
 * so Stripe API consumers can keep field access without lint errors.
 */
export interface ChargePaymentMethodDetails {
  /**
   * The type of transaction-specific details. For Zoneless, this is typically `crypto`. An
   * additional hash is included with a name matching this value.
   */
  type: string;
  /** Snapshot of the crypto payment method used for this charge. */
  crypto?: ChargePaymentMethodDetailsCrypto | null;
  /** Opaque stub for traditional card charges. */
  card?: object | null;
  /** Opaque stub retained for API parity. */
  card_present?: object | null;
  /** Opaque stub retained for API parity. */
  ach_credit_transfer?: object | null;
  /** Opaque stub retained for API parity. */
  ach_debit?: object | null;
  /** Opaque stub retained for API parity. */
  acss_debit?: object | null;
  /** Opaque stub retained for API parity. */
  affirm?: object | null;
  /** Opaque stub retained for API parity. */
  afterpay_clearpay?: object | null;
  /** Opaque stub retained for API parity. */
  alipay?: object | null;
  /** Opaque stub retained for API parity. */
  alma?: object | null;
  /** Opaque stub retained for API parity. */
  amazon_pay?: object | null;
  /** Opaque stub retained for API parity. */
  au_becs_debit?: object | null;
  /** Opaque stub retained for API parity. */
  bacs_debit?: object | null;
  /** Opaque stub retained for API parity. */
  bancontact?: object | null;
  /** Opaque stub retained for API parity. */
  billie?: object | null;
  /** Opaque stub retained for API parity. */
  bizum?: object | null;
  /** Opaque stub retained for API parity. */
  blik?: object | null;
  /** Opaque stub retained for API parity. */
  boleto?: object | null;
  /** Opaque stub retained for API parity. */
  cashapp?: object | null;
  /** Opaque stub retained for API parity. */
  customer_balance?: object | null;
  /** Opaque stub retained for API parity. */
  eps?: object | null;
  /** Opaque stub retained for API parity. */
  fpx?: object | null;
  /** Opaque stub retained for API parity. */
  giropay?: object | null;
  /** Opaque stub retained for API parity. */
  grabpay?: object | null;
  /** Opaque stub retained for API parity. */
  ideal?: object | null;
  /** Opaque stub retained for API parity. */
  interac_present?: object | null;
  /** Opaque stub retained for API parity. */
  kakao_pay?: object | null;
  /** Opaque stub retained for API parity. */
  klarna?: object | null;
  /** Opaque stub retained for API parity. */
  konbini?: object | null;
  /** Opaque stub retained for API parity. */
  kr_card?: object | null;
  /** Opaque stub retained for API parity. */
  link?: object | null;
  /** Opaque stub retained for API parity. */
  mb_way?: object | null;
  /** Opaque stub retained for API parity. */
  mobilepay?: object | null;
  /** Opaque stub retained for API parity. */
  multibanco?: object | null;
  /** Opaque stub retained for API parity. */
  naver_pay?: object | null;
  /** Opaque stub retained for API parity. */
  nz_bank_account?: object | null;
  /** Opaque stub retained for API parity. */
  oxxo?: object | null;
  /** Opaque stub retained for API parity. */
  p24?: object | null;
  /** Opaque stub retained for API parity. */
  pay_by_bank?: object | null;
  /** Opaque stub retained for API parity. */
  payco?: object | null;
  /** Opaque stub retained for API parity. */
  paynow?: object | null;
  /** Opaque stub retained for API parity. */
  paypal?: object | null;
  /** Opaque stub retained for API parity. */
  paypay?: object | null;
  /** Opaque stub retained for API parity. */
  payto?: object | null;
  /** Opaque stub retained for API parity. */
  pix?: object | null;
  /** Opaque stub retained for API parity. */
  promptpay?: object | null;
  /** Opaque stub retained for API parity. */
  revolut_pay?: object | null;
  /** Opaque stub retained for API parity. */
  samsung_pay?: object | null;
  /** Opaque stub retained for API parity. */
  satispay?: object | null;
  /** Opaque stub retained for API parity. */
  scalapay?: object | null;
  /** Opaque stub retained for API parity. */
  sepa_debit?: object | null;
  /** Opaque stub retained for API parity. */
  sofort?: object | null;
  /** Opaque stub retained for API parity. */
  stripe_account?: object | null;
  /** Opaque stub retained for API parity. */
  sunbit?: object | null;
  /** Opaque stub retained for API parity. */
  swish?: object | null;
  /** Opaque stub retained for API parity. */
  twint?: object | null;
  /** Opaque stub retained for API parity. */
  upi?: object | null;
  /** Opaque stub retained for API parity. */
  us_bank_account?: object | null;
  /** Opaque stub retained for API parity. */
  wechat?: object | null;
  /** Opaque stub retained for API parity. */
  wechat_pay?: object | null;
  /** Opaque stub retained for API parity. */
  zip?: object | null;
  [key: string]: unknown;
}

/**
 * A Refund applied to a Charge.
 * @see https://docs.stripe.com/api/refunds/object
 */
export interface ChargeRefund {
  /** Unique identifier for the refund. */
  id: string;
  /** String representing the object's type. Always `refund`. */
  object: 'refund';
  /**
   * Amount refunded, in the smallest currency unit.
   * @integer
   */
  amount: number;
  /** Balance transaction that describes the impact on your account balance. */
  balance_transaction: string | null;
  /** ID of the charge that's refunded. */
  charge: string | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** Three-letter currency code, in lowercase. Typically `usdc`. */
  currency: string;
  /** An arbitrary string attached to the refund. */
  description: string | null;
  /** Transaction-specific details for the refund. */
  destination_details: {
    /** The type of refund destination details. For Zoneless, this is typically `crypto`. */
    type: string;
    /** Crypto-specific refund details. */
    crypto?: {
      /** The blockchain transaction hash of the refund. */
      reference: string | null;
    } | null;
    [key: string]: unknown;
  } | null;
  /**
   * After the refund fails, this balance transaction describes the adjustment that reverses the
   * initial balance transaction.
   */
  failure_balance_transaction: string | null;
  /**
   * Reason for the refund failure, when available (for example, `insufficient_funds` or
   * `declined`).
   */
  failure_reason:
    | 'lost_or_stolen_card'
    | 'expired_or_canceled_card'
    | 'charge_for_pending_refund_disputed'
    | 'insufficient_funds'
    | 'declined'
    | 'merchant_request'
    | 'unknown'
    | null;
  /** Email address for refund instructions when native refund support is unavailable. */
  instructions_email: string | null;
  /** Set of key-value pairs attached to the refund. */
  metadata: Record<string, string> | null;
  /** The next action required to complete the refund, when its status is `requires_action`. */
  next_action: {
    /** The type of next action to perform. */
    type: string;
    /** Details to display to the customer about the action. */
    display_details?: {
      /** Details of the email sent to the customer. */
      email_sent: {
        /**
         * The time the email was sent.
         * @timestamp
         */
        email_sent_at: number;
        /** The email address the email was sent to. */
        email_sent_to: string;
      };
      /**
       * The time by which the customer must complete the action.
       * @timestamp
       */
      expires_at: number;
    } | null;
    [key: string]: unknown;
  } | null;
  /** ID of the PaymentIntent that's refunded. */
  payment_intent: string | null;
  /** Reason the refund is pending. */
  pending_reason: 'processing' | 'insufficient_funds' | 'charge_pending' | null;
  /** Reason for the refund. */
  reason:
    | 'duplicate'
    | 'fraudulent'
    | 'requested_by_customer'
    | 'expired_uncaptured_charge'
    | null;
  /** Transaction number that appears on email receipts for this refund. */
  receipt_number: string | null;
  /** ID of the transfer reversal associated with the refund, when the charge came from another account. */
  source_transfer_reversal: string | null;
  /** Status of the refund. */
  status:
    | 'pending'
    | 'requires_action'
    | 'succeeded'
    | 'failed'
    | 'canceled'
    | null;
  /** ID of the transfer reversal created when the refund reverses the charge's destination transfer. */
  transfer_reversal: string | null;
}

/**
 * List of refunds embedded on a Charge.
 */
export interface ChargeRefundsList {
  /** String representing the object's type. Always has the value `list`. */
  object: 'list';
  /** Details about each refund. */
  data: ChargeRefund[];
  /** True if this list has another page of items after this one that can be fetched. */
  has_more: boolean;
  /** The URL where this list can be accessed. */
  url: string;
}

/**
 * Stripe-compatible Charge object for Zoneless.
 * Represents a charge against a payment method / wallet.
 *
 * @see https://docs.stripe.com/api/charges/object
 */
export interface Charge {
  /** Unique identifier for the object. Zoneless charge IDs are prefixed with `ch_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'charge';
  /**
   * Amount intended to be collected by this payment. A positive integer in the smallest currency
   * unit. For USDC, this is cents (e.g., 100 = $1 USDC). The amount value supports up to eight
   * digits.
   * @integer
   */
  amount: number;
  /**
   * Amount in the smallest currency unit captured (can be less than `amount` if a partial capture
   * was made).
   * @integer
   */
  amount_captured: number;
  /**
   * Amount in the smallest currency unit refunded (can be less than `amount` if a partial refund
   * was issued).
   * @integer
   */
  amount_refunded: number;
  /** ID of the Connect application that created the charge. */
  application: string | null;
  /** The application fee (if any) for the charge. */
  application_fee: string | null;
  /**
   * The amount of the application fee (if any) requested for the charge, in the smallest currency
   * unit.
   * @integer
   */
  application_fee_amount: number | null;
  /**
   * ID of the balance transaction that describes the impact of this charge on your account
   * balance (not including refunds or disputes).
   */
  balance_transaction: string | BalanceTransaction | null;
  /** Billing information associated with the payment method at the time of the transaction. */
  billing_details: ChargeBillingDetails;
  /**
   * The full statement descriptor after static and dynamic portions are combined. Retained for API compatibility; USDC transfers on Solana do not display bank statement descriptors.
   * @remarks **Difference from Stripe:** Blockchain payments have no card network statement descriptor. This field is typically `null`.
   */
  calculated_statement_descriptor: string | null;
  /**
   * If the charge was created without capturing, this Boolean represents whether it is still
   * uncaptured or has since been captured.
   */
  captured: boolean;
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
  /** ID of the customer this charge is for, if one exists. */
  customer: string | Customer | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Whether the charge has been disputed. */
  disputed: boolean;
  /**
   * ID of the balance transaction that describes the reversal of the balance on your account due
   * to payment failure.
   */
  failure_balance_transaction: string | BalanceTransaction | null;
  /** Error code explaining the reason for charge failure, if available. */
  failure_code: string | null;
  /** Message further explaining the reason for charge failure, if available. */
  failure_message: string | null;
  /** Information on fraud assessments for the charge. */
  fraud_details: {
    /**
     * Automated fraud assessment value. If set, the value is `fraudulent`.
     * @remarks **Note:** Field name retained for API compatibility. Prefer `user_report` for your own assessments.
     */
    stripe_report?: 'fraudulent' | null;
    /** Assessment reported by you. Possible values are `safe` and `fraudulent`. */
    user_report?: 'safe' | 'fraudulent' | null;
  } | null;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object
   * exists in test mode.
   */
  livemode: boolean;
  /**
   * Set of key-value pairs that you can attach to an object. Useful for storing additional
   * information in a structured format.
   */
  metadata: Record<string, string>;
  /**
   * The connected account (if any) the charge was made on behalf of without triggering an
   * automatic transfer.
   */
  on_behalf_of: string | Account | null;
  /** Details about whether the payment was accepted, and why. */
  outcome: ChargeOutcome | null;
  /** `true` if the charge succeeded, or was successfully authorized for later capture. */
  paid: boolean;
  /** ID of the PaymentIntent associated with this charge, if one exists. */
  payment_intent: string | PaymentIntent | null;
  /** ID of the payment method used in this charge. */
  payment_method: string | null;
  /**
   * Details about the payment method at the time of the transaction.
   * @remarks **Difference from Stripe:** Zoneless charges typically use `type: "crypto"` with USDC wallet details. Other payment method hashes may appear for API compatibility but are not used for settlement.
   */
  payment_method_details: ChargePaymentMethodDetails | null;
  /**
   * Information about the currency presentation to the customer, including the displayed currency
   * and amount used for conversion.
   */
  presentment_details: {
    /**
     * Amount intended to be collected, denominated in `presentment_currency`.
     * @integer
     */
    presentment_amount: number;
    /** Currency presented to the customer during payment. */
    presentment_currency: string;
  } | null;
  /** Options used for fraud/risk assessment, when provided. */
  radar_options: {
    /** A session snapshot of browser and device details used for risk assessment. */
    session: string | null;
  } | null;
  /** The email address that the receipt for this charge was sent to. */
  receipt_email: string | null;
  /**
   * The transaction number that appears on email receipts sent for this charge. This attribute is
   * `null` until a receipt has been sent.
   */
  receipt_number: string | null;
  /** URL to view the receipt for this charge, when available. */
  receipt_url: string | null;
  /**
   * Whether the charge has been fully refunded. If the charge is only partially refunded, this
   * attribute remains `false`.
   */
  refunded: boolean;
  /** A list of refunds that have been applied to the charge. */
  refunds: ChargeRefundsList | null;
  /** ID of the review associated with this charge, if one exists. */
  review: string | null;
  /** Shipping information for the charge. */
  shipping: {
    /** Shipping address. */
    address: {
      /** City, district, suburb, town, or village. */
      city: string | null;
      /** Two-letter country code (ISO 3166-1 alpha-2). */
      country: string | null;
      /** Address line 1, such as the street, PO Box, or company name. */
      line1: string | null;
      /** Address line 2, such as the apartment, suite, unit, or building. */
      line2: string | null;
      /** ZIP or postal code. */
      postal_code: string | null;
      /** State, county, province, or region (ISO 3166-2). */
      state: string | null;
    };
    /** The delivery service that shipped a physical product, such as FedEx, UPS, or USPS. */
    carrier: string | null;
    /** Recipient name. */
    name: string;
    /** Recipient phone (including extension). */
    phone: string | null;
    /**
     * The tracking number for a physical product. If multiple tracking numbers were generated,
     * separate them with commas.
     */
    tracking_number: string | null;
  } | null;
  /**
   * The transfer ID which created this charge. Only present if the charge came from another
   * Zoneless account.
   */
  source_transfer: string | Transfer | null;
  /**
   * Text that appears as the statement descriptor for non-card charges. Retained for API
   * compatibility; Solana USDC transfers do not display bank statement descriptors.
   */
  statement_descriptor: string | null;
  /**
   * Suffix concatenated with the account statement descriptor prefix. Retained for API
   * compatibility.
   */
  statement_descriptor_suffix: string | null;
  /**
   * The status of the payment.
   * @value succeeded The charge succeeded.
   * @value pending The charge is authorized but not yet captured, or still processing.
   * @value failed The charge failed.
   */
  status: 'succeeded' | 'pending' | 'failed';
  /**
   * ID of the transfer to the destination account (only applicable if the charge was created
   * using destination / transfer data).
   */
  transfer: string | Transfer | null;
  /**
   * An optional dictionary including the account to automatically transfer to as part of a
   * destination charge.
   */
  transfer_data: {
    /**
     * The amount transferred to the destination account, if specified. By default, the entire
     * charge amount is transferred.
     * @integer
     */
    amount: number | null;
    /** ID of an existing connected account to transfer funds to. */
    destination: string | Account;
  } | null;
  /** A string that identifies this transaction as part of a group. */
  transfer_group: string | null;
  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}
