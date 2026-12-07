import type { Account } from './Account';
import type { Charge } from './Charge';
import type { Customer } from './Customer';

/**
 * A line item stored under PaymentIntent.amount_details.
 * @see https://docs.stripe.com/api/payment_intents/amount_details_line_items
 */
export interface PaymentIntentAmountDetailsLineItem {
  /** Unique identifier for the line item. */
  id: string;
  /** String representing the object's type. Always `payment_intent_amount_details_line_item`. */
  object: 'payment_intent_amount_details_line_item';
  /**
   * The discount applied on this line item in the smallest currency unit.
   * @integer
   */
  discount_amount: number | null;
  /** Payment method-specific information for the line item. */
  payment_method_options: object | null;
  /** The product code of the line item, such as an SKU. */
  product_code: string | null;
  /** The product name of the line item. */
  product_name: string;
  /**
   * The quantity of items.
   * @integer
   */
  quantity: number;
  /** Contains information about the tax on the item. */
  tax: {
    /**
     * The total amount of tax on the line item in the smallest currency unit.
     * @integer
     */
    total_tax_amount: number;
  } | null;
  /**
   * The unit cost of the line item in the smallest currency unit.
   * @integer
   */
  unit_cost: number;
  /** A unit of measure for the line item. */
  unit_of_measure: string | null;
}

/**
 * Industry-specific amount breakdown on a PaymentIntent.
 */
export interface PaymentIntentAmountDetails {
  /** Portion of the amount that corresponds to a tip. */
  tip?: object;
  /**
   * The total discount applied on the transaction in the smallest currency unit.
   * @integer
   */
  discount_amount?: number;
  /**
   * Whether arithmetic validation errors fail the request. When `false`, they are returned in the response without failing it.
   * @zoneless_extension
   */
  enforce_arithmetic_validation?: boolean;
  /** A list of line items for products in the PaymentIntent. Maximum of 200 line items. */
  line_items?: PaymentIntentAmountDetailsLineItem[];
  /** Contains information about the shipping portion of the amount. */
  shipping?: {
    /**
     * The cost of shipping in the smallest currency unit.
     * @integer
     */
    amount?: number;
    /** Postal code of where the good is being shipped from. */
    from_postal_code?: string;
    /** Postal code of where the good is being shipped to. */
    to_postal_code?: string;
  };
  /** Contains information about the tax portion of the amount. */
  tax?: {
    /**
     * The total amount of tax on the transaction in the smallest currency unit.
     * @integer
     */
    total_tax_amount: number;
  };
  [key: string]: unknown;
}

/**
 * Stripe-compatible PaymentIntent status values.
 * @see https://docs.stripe.com/api/payment_intents/object#payment_intent_object-status
 */
export type PaymentIntentStatus =
  | 'canceled'
  | 'processing'
  | 'requires_action'
  | 'requires_capture'
  | 'requires_confirmation'
  | 'requires_payment_method'
  | 'succeeded';

/**
 * Statuses Stripe's dashboard collapses to "Incomplete" in payment lists.
 * Everything except succeeded and canceled.
 */
export const INCOMPLETE_PAYMENT_INTENT_STATUSES: readonly PaymentIntentStatus[] =
  [
    'processing',
    'requires_action',
    'requires_capture',
    'requires_confirmation',
    'requires_payment_method',
  ] as const;

/**
 * Maps a PaymentIntent status to the Stripe list-display badge:
 * Succeeded, Canceled, or Incomplete.
 */
export function GetPaymentIntentListStatus(
  status: PaymentIntentStatus
): 'succeeded' | 'canceled' | 'incomplete' {
  if (status === 'succeeded') return 'succeeded';
  if (status === 'canceled') return 'canceled';
  return 'incomplete';
}

/**
 * Stripe-compatible Payment Intent object for Zoneless.
 * Represents a payment intent.
 *
 * @see https://docs.stripe.com/api/payment_intents
 */
export interface PaymentIntent {
  /** Unique identifier for the object. Zoneless PaymentIntent IDs are prefixed with `pi_z_`. */
  id: string;
  /**
   * Amount intended to be collected by this PaymentIntent. A positive integer in the smallest
   * currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). Supports up to eight digits.
   * @integer
   */
  amount: number;
  /** Settings that automatically enable compatible payment methods for this PaymentIntent. */
  automatic_payment_methods: {
    /**
     * Controls whether this PaymentIntent accepts redirect-based payment methods. Redirect methods may require a `return_url` when confirming.
     * @value always (Default) Accept redirect-based payment methods.
     * @value never Do not accept redirect-based payment methods.
     */
    allow_redirects: 'never' | 'always' | null;
    /** Whether compatible payment methods are calculated automatically. */
    enabled: boolean;
  } | null;
  /**
   * The client secret of this PaymentIntent. Used for client-side retrieval with a publishable
   * key. Do not store, log, or expose it to anyone other than the customer. Use TLS on any page
   * that includes the client secret.
   */
  client_secret: string | null;
  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
   * @remarks **Difference from Stripe:** Zoneless settles in USDC on Solana rather than fiat currencies.
   */
  currency: string;
  /**
   * ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to
   * other Customers cannot be used with this PaymentIntent.
   */
  customer: string | Customer | null;
  /**
   * ID of the Account representing the customer that this PaymentIntent belongs to, if one
   * exists.
   */
  customer_account: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /**
   * The payment error encountered in the previous confirmation attempt. Cleared if the
   * PaymentIntent is later updated.
   */
  last_payment_error: {
    /** A short string indicating how to proceed with the error, when one is available. */
    advice_code: string | null;
    /** The ID of the failed charge, when applicable. */
    charge: string | null;
    /** For some errors that can be handled programmatically, a short error code. */
    code: string | null;
    /** A short string indicating why the payment was declined, when available. */
    decline_code: string | null;
    /** A URL with more information about the reported error code. */
    doc_url: string | null;
    /** A human-readable message providing more details about the error. */
    message: string | null;
    /** An advice code from the payment network, when one is available. */
    network_advice_code: string | null;
    /** A decline code from the payment network, when one is available. */
    network_decline_code: string | null;
    /** If the error is parameter-specific, the parameter related to the error. */
    param: string | null;
    /** The PaymentMethod object for errors returned on a request involving a PaymentMethod. */
    payment_method: object | null;
    /** If the error is specific to a payment method type, the type that had a problem. */
    payment_method_type: string | null;
    /** Legacy Sources API; safe to leave opaque. */
    source: object | null;
    /** The type of error returned. */
    type:
      | 'api_error'
      | 'card_error'
      | 'invalid_request_error'
      | 'idempotency_error';
  } | null;
  /**
   * ID of the latest Charge created by this PaymentIntent. `null` until confirmation is
   * attempted.
   */
  latest_charge: string | Charge | null;
  /**
   * Set of key-value pairs that you can attach to an object. Useful for storing additional
   * information in a structured format.
   */
  metadata: Record<string, string>;
  /**
   * If present, describes the actions your customer must take to complete the payment—for example, approving a wallet transfer.
   */
  next_action: {
    /**
     * Type of the next action to perform. Refer to the other child attributes under `next_action`
     * for available values (for example, `redirect_to_url`).
     */
    type: string;
    /**
     * Contains instructions for authenticating a payment by redirecting your customer to another
     * page or application.
     */
    redirect_to_url?: {
      /**
       * If the customer does not exit their browser while authenticating, they are redirected
       * here after completion.
       */
      return_url: string | null;
      /** The URL you must redirect your customer to in order to authenticate the payment. */
      url: string | null;
    } | null;
    /** Opaque stub retained for API parity. */
    use_stripe_sdk?: object | null;
    [key: string]: unknown;
  } | null;
  /** ID of the payment method used in this PaymentIntent. */
  payment_method: string | null;
  /** Email address that the receipt for the resulting payment will be sent to. */
  receipt_email: string | null;
  /**
   * Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer, the payment method can attach after confirmation.
   * @value off_session Use when your customer may or may not be present in your checkout flow.
   * @value on_session Use when you intend to reuse the payment method only while the customer is present.
   */
  setup_future_usage: 'off_session' | 'on_session' | null;
  /** Shipping information for this PaymentIntent. */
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
   * Text retained for API compatibility as a statement descriptor. Solana USDC transfers do not
   * display bank statement descriptors.
   */
  statement_descriptor: string | null;
  /**
   * Suffix retained for API compatibility with statement descriptors. Blockchain transfers do not
   * display bank statement descriptors.
   */
  statement_descriptor_suffix: string | null;
  /**
   * Status of this PaymentIntent.
   * @value canceled The PaymentIntent has been canceled.
   * @value processing The PaymentIntent is currently being processed.
   * @value requires_action The PaymentIntent requires additional action from the customer.
   * @value requires_capture The PaymentIntent has been confirmed and requires capture.
   * @value requires_confirmation The PaymentIntent requires confirmation.
   * @value requires_payment_method The PaymentIntent requires a payment method to be attached.
   * @value succeeded The PaymentIntent has succeeded.
   */
  status: PaymentIntentStatus;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'payment_intent';
  /**
   * Amount that can be captured from this PaymentIntent.
   * @integer
   */
  amount_capturable: number;
  /** Provides industry-specific information about the amount. */
  amount_details: PaymentIntentAmountDetails | null;
  /**
   * Amount that this PaymentIntent has collected.
   * @integer
   */
  amount_received: number;
  /** ID of the Connect application that created the PaymentIntent. */
  application: string | null;
  /**
   * The amount of the application fee (if any) that will be applied to the payment and
   * transferred to the application owner's account. Capped at the total amount captured.
   * @integer
   */
  application_fee_amount: number | null;
  /**
   * Populated when `status` is `canceled`. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  canceled_at: number | null;
  /**
   * Reason for cancellation of this PaymentIntent, either user-provided or generated internally.
   */
  cancellation_reason:
    | 'abandoned'
    | 'automatic'
    | 'duplicate'
    | 'expired'
    | 'failed_invoice'
    | 'fraudulent'
    | 'requested_by_customer'
    | 'void_invoice'
    | null;
  /**
   * Controls when funds are captured from the customer's account.
   * @value automatic Funds are captured when the customer authorizes the payment.
   * @value automatic_async (Default) Funds are captured asynchronously when the customer authorizes the payment.
   * @value manual Place a hold when the customer authorizes the payment, and capture funds later. Not all payment methods support this.
   */
  capture_method: 'automatic' | 'automatic_async' | 'manual';
  /**
   * Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation.
   * @value automatic (Default) The PaymentIntent can be confirmed with a publishable key. After `next_action`s are handled, no additional confirmation is required.
   * @value manual Payment attempts must use a secret key. After handling `next_action`s, the PaymentIntent returns to `requires_confirmation`.
   */
  confirmation_method: 'automatic' | 'manual';
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** The list of payment method types to exclude from use with this payment. */
  excluded_payment_method_types: string[] | null;
  /** Automations to run during the PaymentIntent lifecycle. */
  hooks: {
    /** Arguments passed into automations. */
    inputs: {
      /** Tax arguments. */
      tax: {
        /** The TaxCalculation ID. */
        calculation: string;
      } | null;
    } | null;
  } | null;
  /**
   * If the object exists in live mode, the value is `true`. If the object exists in test mode,
   * the value is `false`.
   */
  livemode: boolean;
  /** Settings for managed payments. */
  managed_payments: {
    /** Whether managed payments is enabled for this transaction. */
    enabled: boolean;
  } | null;
  /** The connected account that is the settlement merchant for this payment, when using Connect. */
  on_behalf_of: string | Account | null;
  /** Payment details for this PaymentIntent. */
  payment_details: {
    /** A unique value to identify the customer. */
    customer_reference: string | null;
    /** A unique value assigned by the business to identify the transaction. */
    order_reference: string | null;
  } | null;
  /** Information about the payment method configuration used for this PaymentIntent. */
  payment_method_configuration_details: {
    /** ID of the payment method configuration used. */
    id: string;
    /** ID of the parent payment method configuration used. */
    parent: string | null;
  } | null;
  /**
   * Payment-method-specific configuration for this PaymentIntent.
   * @remarks **Difference from Stripe:** Zoneless exposes only the `crypto` options bag for USDC wallet payments.
   */
  payment_method_options: {
    /** Configuration applied to crypto (USDC wallet) payment attempts. */
    crypto?: {
      /**
       * Indicates that you intend to make future payments with this PaymentIntent's payment
       * method.
       */
      setup_future_usage?: 'none' | null;
    } | null;
    [key: string]: unknown;
  } | null;
  /**
   * The list of payment method types that this PaymentIntent is allowed to use. For Zoneless, this is typically `crypto`.
   * @remarks **Difference from Stripe:** Zoneless currently accepts `crypto` (USDC on Solana) rather than cards or other fiat rails.
   */
  payment_method_types: string[];
  /**
   * Information about the currency presentation to the customer, including the displayed currency
   * and amount.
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
  /** If present, describes the processing state of the payment. */
  processing: {
    /** Card-specific processing details. Retained for API parity. */
    card: {
      /** Details of a notification asking the customer to approve the payment. */
      customer_notification: {
        /** Whether customer approval has been requested for this payment. */
        approval_requested: boolean | null;
        /**
         * If customer approval is required, the time by which the customer must approve.
         * @timestamp
         */
        completes_at: number | null;
      } | null;
    } | null;
    /** The type of the payment method for which payment is in the `processing` state. */
    type: 'card';
  } | null;
  /** ID of the review associated with this PaymentIntent, if any. */
  review: string | null;
  /**
   * ID of the shared payment token granted for use with this PaymentIntent.
   * @zoneless_extension
   */
  shared_payment_granted_token: string | null;
  /**
   * The data that automatically creates a Transfer after the payment finalizes. Used with
   * connected accounts.
   */
  transfer_data: {
    /**
     * The amount transferred to the destination account. Defaults to the entire payment amount
     * when omitted.
     * @integer
     */
    amount: number | null;
    /** An arbitrary string attached to the transfer. */
    description: string | null;
    /**
     * The account the payment is attributed to for tax reporting, and where funds are transferred
     * after payment success.
     */
    destination: string | Account;
    /** Set of key-value pairs attached to the transfer. */
    metadata: Record<string, string> | null;
    /** Data used to populate the destination payment. */
    payment_data: {
      /** An arbitrary string attached to the destination payment. */
      description: string | null;
      /** Set of key-value pairs attached to the destination payment. */
      metadata: Record<string, string> | null;
    } | null;
  } | null;
  /** A string that identifies the resulting payment as part of a group. */
  transfer_group: string | null;
  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}
