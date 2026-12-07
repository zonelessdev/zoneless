import type { Account } from './Account';
import {
  Customer,
  CustomerAddress,
  CustomerInvoiceCustomField,
  CustomerShipping,
  CustomerTaxRate,
} from './Customer';
import {
  InvoiceDiscountAmount,
  InvoicePretaxCreditAmount,
  InvoiceTax,
  InvoiceTaxabilityReason,
} from './InvoiceItem';
import { InvoiceLineItem } from './InvoiceLineItem';
import { InvoicePaymentsList } from './InvoicePayment';
import type { Subscription } from './Subscription';

/**
 * Stripe-compatible Invoice object for Zoneless.
 * Represents a statement of amounts owed by a customer, covering one-off charges and
 * subscription billing cycles. Settled in USDC on Solana.
 *
 * @see https://docs.stripe.com/api/invoices/object
 */
export interface Invoice {
  /** Unique identifier for the object. Zoneless invoice IDs are prefixed with `in_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'invoice';
  /** The country of the business associated with this invoice, most often the business creating the invoice. */
  account_country: string | null;
  /** The public name of the business associated with this invoice, most often the business creating the invoice. */
  account_name: string | null;
  /** The account tax IDs associated with the invoice. Only editable when the invoice is a draft. */
  account_tax_ids: string[] | null;
  /**
   * Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, or if there is account credit that can be applied, `amount_due` may be 0. The payment collected for the invoice is for this amount. For USDC, this is cents (e.g., 100 = $1 USDC).
   * @integer
   */
  amount_due: number;
  /**
   * Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.
   * @integer
   */
  amount_overpaid: number;
  /**
   * The amount, in the smallest currency unit, that was paid.
   * @integer
   */
  amount_paid: number;
  /**
   * Amount, in the smallest currency unit, that was paid on the invoice outside of Zoneless.
   * @integer
   * @remarks **Difference from Stripe:** Field name is retained for API parity; the value represents amounts paid outside of Zoneless.
   */
  amount_paid_off_stripe: number;
  /**
   * The difference between amount_due and amount_paid, in the smallest currency unit.
   * @integer
   */
  amount_remaining: number;
  /**
   * The sum of all shipping amounts on the invoice.
   * @integer
   */
  amount_shipping: number;
  /** ID of the Connect application that created the invoice. */
  application: string | null;
  /**
   * Number of payment attempts made for this invoice, from the perspective of the payment retry
   * schedule. Any payment attempt counts as the first attempt, and subsequently only automatic
   * retries increment the attempt count.
   * @integer
   */
  attempt_count: number;
  /**
   * Whether an attempt has been made to pay the invoice. An invoice is not attempted until after the `invoice.created` webhook is delivered, so you might not want to display that invoice as unpaid to your users yet.
   */
  attempted: boolean;
  /**
   * Controls whether Zoneless performs automatic collection of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.
   */
  auto_advance: boolean;
  /** Settings and latest results for automatic tax lookup for this invoice. */
  automatic_tax: InvoiceAutomaticTax;
  /**
   * The time when this invoice is currently scheduled to be automatically finalized. `null` if the invoice is not scheduled to finalize, or if it is no longer in draft.
   * @timestamp
   */
  automatically_finalizes_at: number | null;
  /**
   * Indicates the reason why the invoice was created.
   * @value manual Unrelated to a subscription, for example created via the API or Dashboard.
   * @value subscription_create A new subscription was created.
   * @value subscription_cycle A subscription advanced into a new period.
   * @value subscription_threshold A subscription reached a billing threshold.
   * @value subscription_update A subscription was updated.
   */
  billing_reason: InvoiceBillingReason | null;
  /**
   * Either `charge_automatically` or `send_invoice`. When charging automatically, Zoneless attempts to pay this invoice using the default payment method attached to the customer. When sending an invoice, Zoneless emails the customer with payment instructions.
   * @value charge_automatically Attempt payment using the default payment method attached to the customer.
   * @value send_invoice Email payment instructions to the customer.
   */
  collection_method: 'charge_automatically' | 'send_invoice';
  /**
   * The confirmation secret associated with this invoice. Contains the `client_secret` of the PaymentIntent created during invoice finalization.
   */
  confirmation_secret: InvoiceConfirmationSecret | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
   * @remarks **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
   */
  currency: 'usdc';
  /** Custom fields displayed on the invoice. */
  custom_fields: CustomerInvoiceCustomField[] | null;
  /** The ID of the customer to bill. */
  customer: string | Customer;
  /** The ID of the account representing the customer to bill. */
  customer_account: string | null;
  /**
   * The customer's address. Until the invoice is finalized, this field equals `customer.address`. Once finalized, it is no longer updated.
   */
  customer_address: CustomerAddress | null;
  /**
   * The customer's email. Until the invoice is finalized, this field equals `customer.email`. Once finalized, it is no longer updated.
   */
  customer_email: string | null;
  /**
   * The customer's name. Until the invoice is finalized, this field equals `customer.name`. Once finalized, it is no longer updated.
   */
  customer_name: string | null;
  /**
   * The customer's phone number. Until the invoice is finalized, this field equals `customer.phone`. Once finalized, it is no longer updated.
   */
  customer_phone: string | null;
  /**
   * The customer's shipping information. Until the invoice is finalized, this field equals `customer.shipping`. Once finalized, it is no longer updated.
   */
  customer_shipping: CustomerShipping | null;
  /**
   * The customer's tax exempt status. Until the invoice is finalized, this field equals `customer.tax_exempt`. Once finalized, it is no longer updated.
   */
  customer_tax_exempt: 'exempt' | 'none' | 'reverse' | null;
  /**
   * The customer's tax IDs. Until the invoice is finalized, this field contains the same tax IDs as `customer.tax_ids`. Once finalized, it is no longer updated.
   * @remarks Stripe supports 100+ country-specific tax ID types; kept as a plain string here for maintainability, matching CustomerTaxId.type.
   */
  customer_tax_ids: InvoiceCustomerTaxId[] | null;
  /**
   * ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.
   */
  default_payment_method: string | null;
  /**
   * ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.
   */
  default_source: string | null;
  /** The tax rates applied to this invoice, if any. */
  default_tax_rates: CustomerTaxRate[];
  /**
   * An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the Dashboard.
   */
  description: string | null;
  /**
   * The discounts applied to the invoice. Line item discounts are applied before invoice discounts.
   */
  discounts: string[];
  /**
   * The date on which payment for this invoice is due. This value is `null` for invoices where `collection_method=charge_automatically`.
   * @timestamp
   */
  due_date: number | null;
  /**
   * The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.
   * @timestamp
   */
  effective_at: number | null;
  /**
   * Ending customer balance after the invoice is finalized. `null` if the invoice has not been finalized yet.
   * @integer
   */
  ending_balance: number | null;
  /** Footer displayed on the invoice. */
  footer: string | null;
  /** Details of the invoice that was cloned for a revision. */
  from_invoice: InvoiceFromInvoice | null;
  /**
   * The URL for the hosted invoice page, which allows customers to view and pay an invoice. `null` if the invoice has not been finalized yet.
   */
  hosted_invoice_url: string | null;
  /**
   * The link to download the PDF for the invoice. `null` if the invoice has not been finalized yet.
   */
  invoice_pdf: string | null;
  /**
   * The connected account that issues the invoice. The invoice is presented with the branding
   * and support information of the specified account.
   */
  issuer: InvoiceIssuer;
  /**
   * The error encountered during the previous attempt to finalize the invoice. Cleared when the
   * invoice is successfully finalized.
   */
  last_finalization_error: InvoiceLastFinalizationError | null;
  /** The ID of the most recent non-draft revision of this invoice. */
  latest_revision: string | Invoice | null;
  /**
   * The individual line items that make up the invoice. Sorted as: (1) pending invoice items
   * (including prorations) in reverse chronological order, (2) subscription items in reverse
   * chronological order, and (3) invoice items added after invoice creation in chronological order.
   */
  lines: InvoiceLinesList;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing
   * additional information about the object in a structured format.
   */
  metadata: Record<string, string> | null;
  /**
   * The time at which payment will next be attempted. `null` for invoices where `collection_method=send_invoice`.
   * @timestamp
   */
  next_payment_attempt: number | null;
  /**
   * A unique, identifying string that appears on emails sent to the customer for this invoice. Starts with the customer's unique `invoice_prefix` if it is specified.
   */
  number: string | null;
  /**
   * The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.
   */
  on_behalf_of: string | Account | null;
  /** The parent that generated this invoice. */
  parent: InvoiceParent | null;
  /**
   * Configuration settings for payment collection when the invoice is finalized.
   * @remarks **Difference from Stripe:** Zoneless only accepts USDC wallet payments, so only the `crypto` payment method options bag is exposed.
   */
  payment_settings: InvoicePaymentSettings;
  /** Payments for this invoice. */
  payments: InvoicePaymentsList;
  /**
   * The latest timestamp at which invoice items can be associated with this invoice. Use the
   * line item period to get the service period for each price.
   * @timestamp
   */
  period_end: number;
  /**
   * The earliest timestamp at which invoice items can be associated with this invoice. Use the
   * line item period to get the service period for each price.
   * @timestamp
   */
  period_start: number;
  /**
   * Total amount of all post-payment credit notes issued for this invoice.
   * @integer
   */
  post_payment_credit_notes_amount: number;
  /**
   * Total amount of all pre-payment credit notes issued for this invoice.
   * @integer
   */
  pre_payment_credit_notes_amount: number;
  /** The transaction number that appears on email receipts sent for this invoice. */
  receipt_number: string | null;
  /**
   * The rendering-related settings that control how the invoice is displayed on customer-facing
   * surfaces such as PDF and Hosted Invoice Page.
   */
  rendering: InvoiceRendering | null;
  /** The details of the cost of shipping, including the shipping rate applied on the invoice. */
  shipping_cost: InvoiceShippingCost | null;
  /**
   * Shipping details for the invoice. The invoice PDF uses `shipping_details` if set; otherwise it renders the shipping address from the customer.
   */
  shipping_details: CustomerShipping | null;
  /**
   * Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this is the current customer balance.
   * @integer
   */
  starting_balance: number;
  /** Extra information about an invoice shown on the customer's payment statement or receipt. */
  statement_descriptor: string | null;
  /** The status of the invoice, one of draft, open, paid, uncollectible, or void. */
  status: InvoiceStatus | null;
  /** The timestamps at which the invoice status was updated. */
  status_transitions: InvoiceStatusTransitions;
  /**
   * Total of all subscriptions, invoice items, and prorations on the invoice before any invoice-level discount or exclusive tax is applied. Item discounts are already incorporated.
   * @integer
   */
  subtotal: number;
  /**
   * The integer amount in the smallest currency unit representing the subtotal of the invoice before any invoice-level discount or tax is applied. Item discounts are already incorporated.
   * @integer
   */
  subtotal_excluding_tax: number | null;
  /** ID of the test clock this invoice belongs to. */
  test_clock: string | null;
  /**
   * If `billing_reason` is `subscription_threshold`, this returns more information on which threshold rules triggered the invoice.
   */
  threshold_reason: InvoiceThresholdReason | null;
  /**
   * Total after discounts and taxes.
   * @integer
   */
  total: number;
  /** The aggregate amounts calculated per discount across all line items. */
  total_discount_amounts: InvoiceDiscountAmount[] | null;
  /**
   * The integer amount in the smallest currency unit representing the total amount of the invoice
   * including all discounts but excluding all tax.
   * @integer
   */
  total_excluding_tax: number | null;
  /**
   * Pretax credit amounts (for example discounts or credit grants) that apply to this invoice, combined across all invoice line items.
   */
  total_pretax_credit_amounts: InvoicePretaxCreditAmount[] | null;
  /** The aggregate tax information of all line items. */
  total_taxes: InvoiceTax[] | null;
  /**
   * The account (if any) the payment will be attributed to for tax reporting, and where funds
   * from the payment will be transferred to.
   * @zoneless_extension
   */
  transfer_data: InvoiceTransferData | null;
  /**
   * Invoices are automatically paid or sent after webhooks are delivered, or until all webhook delivery attempts have been exhausted. This field tracks when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this is set while the invoice is being created.
   * @timestamp
   */
  webhooks_delivered_at: number | null;

  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}

/**
 * Deleted invoice response object.
 */
export interface InvoiceDeleted {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. */
  object: 'invoice';
  /** Always true for a deleted object. */
  deleted: true;
}

/** The status of an invoice. */
export type InvoiceStatus =
  | 'draft'
  | 'open'
  | 'paid'
  | 'uncollectible'
  | 'void';

/** Indicates the reason why the invoice was created. */
export type InvoiceBillingReason =
  | 'automatic_pending_invoice_item_invoice'
  | 'manual'
  | 'quote_accept'
  | 'subscription'
  | 'subscription_create'
  | 'subscription_cycle'
  | 'subscription_threshold'
  | 'subscription_update'
  | 'upcoming';

// ─────────────────────────────────────────────────────────────────────────────
// Automatic tax
// ─────────────────────────────────────────────────────────────────────────────

/** Settings and latest results for automatic tax lookup for an invoice. */
export interface InvoiceAutomaticTax {
  /** If Zoneless disabled automatic tax, this enum describes why. */
  disabled_reason:
    | 'finalization_requires_location_inputs'
    | 'finalization_system_error'
    | null;
  /** Whether Zoneless automatically computes tax on this invoice. */
  enabled: boolean;
  /** The account that's liable for tax. */
  liability: InvoiceTaxLiability | null;
  /** The tax provider powering automatic tax. */
  provider: string | null;
  /** The status of the most recent automated tax calculation for this invoice. */
  status: 'complete' | 'failed' | 'requires_location_inputs' | null;
}

/** The account that's liable for tax on an invoice. */
export interface InvoiceTaxLiability {
  /** The connected account being referenced when `type` is `account`. */
  account: string | Account | null;
  /** Type of the account referenced. */
  type: 'account' | 'self';
}

// ─────────────────────────────────────────────────────────────────────────────
// Confirmation secret
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The confirmation secret associated with an invoice. Contains the client_secret of the
 * PaymentIntent created during invoice finalization.
 */
export interface InvoiceConfirmationSecret {
  /** The client secret of the payment created for the invoice after finalization. */
  client_secret: string;
  /** The type of client secret. Currently always `payment_intent`. */
  type: 'payment_intent';
}

// ─────────────────────────────────────────────────────────────────────────────
// Customer tax IDs (snapshot on invoice)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A customer's tax ID as snapshotted on an invoice.
 * @remarks Stripe supports 100+ country-specific tax ID types; kept as a plain string here
 * for maintainability, matching CustomerTaxId.type and CheckoutSession.customer_details.tax_ids.
 */
export interface InvoiceCustomerTaxId {
  /**
   * The type of the tax ID (e.g. `us_ein`, `eu_vat`).
   * @remarks **Difference from Stripe:** Stripe supports 100+ country-specific tax ID types. Zoneless keeps this as a plain string for maintainability.
   */
  type: string;
  /** The value of the tax ID. */
  value: string | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// From invoice / issuer
// ─────────────────────────────────────────────────────────────────────────────

/** Details of the invoice that was cloned. */
export interface InvoiceFromInvoice {
  /** The relation between this invoice and the cloned invoice. */
  action: string;
  /** The invoice that was cloned. */
  invoice: string | Invoice;
}

/** The connected account that issues the invoice. */
export interface InvoiceIssuer {
  /** The connected account being referenced when `type` is `account`. */
  account: string | Account | null;
  /** Type of the account referenced. */
  type: 'account' | 'self';
}

// ─────────────────────────────────────────────────────────────────────────────
// Last finalization error
// ─────────────────────────────────────────────────────────────────────────────

/** The error encountered during the previous attempt to finalize the invoice. */
export interface InvoiceLastFinalizationError {
  /**
   * For card errors resulting from a card issuer decline, a short string indicating how to
   * proceed with an error if they provide one.
   */
  advice_code: string | null;
  /** For some errors that could be handled programmatically, a short string indicating the error code reported. */
  code: string | null;
  /** A URL to more information about the error code reported. */
  doc_url: string | null;
  /** A human-readable message providing more details about the error. */
  message: string | null;
  /**
   * For card errors resulting from a card issuer decline, a 2 digit code which indicates the
   * advice given to merchant by the card network on how to proceed with an error.
   */
  network_advice_code: string | null;
  /** For payments declined by the network, an alphanumeric code which indicates the reason the payment failed. */
  network_decline_code: string | null;
  /** If the error is parameter-specific, the parameter related to the error. */
  param: string | null;
  /**
   * If the error is specific to the type of payment method, the payment method type that had a
   * problem. Only populated for invoice-related errors.
   */
  payment_method_type: string | null;
  /** The type of error returned. */
  type:
    | 'api_error'
    | 'card_error'
    | 'idempotency_error'
    | 'invalid_request_error';
}

// ─────────────────────────────────────────────────────────────────────────────
// Lines list
// ─────────────────────────────────────────────────────────────────────────────

/** The individual line items that make up an invoice. */
export interface InvoiceLinesList {
  /** String representing the object's type. Always has the value `list`. */
  object: 'list';
  /** Details about each line item. */
  data: InvoiceLineItem[];
  /** True if this list has another page of items after this one that can be fetched. */
  has_more: boolean;
  /**
   * Total number of line items on the invoice.
   * @integer
   * @zoneless_extension
   */
  total_count: number;
  /** The URL where this list can be accessed. */
  url: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Parent
// ─────────────────────────────────────────────────────────────────────────────

/** The parent that generated this invoice. */
export interface InvoiceParent {
  /** Details about the quote that generated this invoice. */
  quote_details: InvoiceQuoteDetails | null;
  /** Details about the subscription that generated this invoice. */
  subscription_details: InvoiceSubscriptionDetails | null;
  /**
   * The type of parent that generated this invoice.
   * @value quote_details Details of the parent can be found in the `quote_details` hash.
   * @value subscription_details Details of the parent can be found in the `subscription_details` hash.
   */
  type: 'quote_details' | 'subscription_details';
}

/** Details about the quote that generated this invoice. */
export interface InvoiceQuoteDetails {
  /** The quote that generated this invoice. */
  quote: string;
}

/** Details about the subscription that generated this invoice. */
export interface InvoiceSubscriptionDetails {
  /**
   * Subscription metadata snapshotted when the invoice is created. Becomes immutable at finalization.
   */
  metadata: Record<string, string> | null;
  /** The subscription that generated this invoice. */
  subscription: string | Subscription;
  /**
   * Only set for upcoming invoices that preview prorations. The time used to calculate
   * prorations.
   * @timestamp
   */
  subscription_proration_date: number | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Payment settings
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Configuration settings for the PaymentIntent that is generated when the invoice is finalized.
 * @remarks Simplified from Stripe's payment_settings, which also exposes
 * payment_method_options for many fiat rails (ACH, cards, iDEAL, etc.) that Zoneless doesn't
 * support since all payments are settled in USDC. Matches the simplification on Subscription.
 */
export interface InvoicePaymentSettings {
  /**
   * ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's `default_payment_method` or `default_source`, if set.
   */
  default_mandate: string | null;
  /** Payment-method-specific configuration to provide when collecting payment for the invoice. */
  payment_method_options: object | null;
  /**
   * The list of payment method types to provide when collecting payment for the invoice. If not set, Zoneless attempts to determine the types to use automatically.
   * @value crypto USDC wallet payments on Solana.
   * @remarks **Difference from Stripe:** Zoneless only supports `crypto`. Card and other fiat payment method types are not available.
   */
  payment_method_types: string[] | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Rendering
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The rendering-related settings that control how the invoice is displayed on customer-facing
 * surfaces such as PDF and Hosted Invoice Page.
 */
export interface InvoiceRendering {
  /**
   * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`.
   */
  amount_tax_display: string | null;
  /** Invoice PDF rendering options. */
  pdf: {
    /**
     * Page size of the invoice PDF. If set to `auto`, page size switches to `a4` or `letter` based on customer locale.
     */
    page_size: 'a4' | 'auto' | 'letter' | null;
  } | null;
  /** ID of the rendering template that the invoice is formatted by. */
  template: string | null;
  /**
   * Version of the rendering template that the invoice is using.
   * @integer
   */
  template_version: number | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Shipping cost
// ─────────────────────────────────────────────────────────────────────────────

/** The details of the cost of shipping, including the ShippingRate applied on the invoice. */
export interface InvoiceShippingCost {
  /**
   * Total shipping cost before any taxes are applied.
   * @integer
   */
  amount_subtotal: number;
  /**
   * Total tax amount applied due to shipping costs. Defaults to 0 if no tax was applied.
   * @integer
   */
  amount_tax: number;
  /**
   * Total shipping cost after taxes are applied.
   * @integer
   */
  amount_total: number;
  /** The ID of the shipping rate for this invoice. */
  shipping_rate: string | null;
  /** The taxes applied to the shipping rate. Expandable. */
  taxes: InvoiceShippingCostTax[] | null;
}

/** A tax amount applied to shipping on an invoice. */
export interface InvoiceShippingCostTax {
  /**
   * Amount of tax applied for this rate.
   * @integer
   */
  amount: number;
  /** The tax rate applied. */
  rate: CustomerTaxRate;
  /**
   * The reasoning behind this tax, for example, if the product is tax exempt. The possible
   * values for this field may be extended as new tax rules are supported.
   */
  taxability_reason: InvoiceTaxabilityReason | null;
  /**
   * The amount on which tax is calculated, in the smallest currency unit.
   * @integer
   */
  taxable_amount: number | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Status transitions
// ─────────────────────────────────────────────────────────────────────────────

/** The timestamps at which the invoice status was updated. */
export interface InvoiceStatusTransitions {
  /**
   * The time that the invoice draft was finalized.
   * @timestamp
   */
  finalized_at: number | null;
  /**
   * The time that the invoice was marked uncollectible.
   * @timestamp
   */
  marked_uncollectible_at: number | null;
  /**
   * The time that the invoice was paid.
   * @timestamp
   */
  paid_at: number | null;
  /**
   * The time that the invoice was voided.
   * @timestamp
   */
  voided_at: number | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Threshold reason
// ─────────────────────────────────────────────────────────────────────────────

/**
 * If billing_reason is set to subscription_threshold, more information on which threshold rules
 * triggered the invoice.
 */
export interface InvoiceThresholdReason {
  /**
   * The total invoice amount threshold boundary if it triggered the threshold invoice.
   * @integer
   */
  amount_gte: number | null;
  /** Indicates which line items triggered a threshold invoice. */
  item_reasons: InvoiceThresholdItemReason[];
}

/** Indicates which line items triggered a threshold invoice. */
export interface InvoiceThresholdItemReason {
  /** The IDs of the line items that triggered the threshold invoice. */
  line_item_ids: string[];
  /**
   * The quantity threshold boundary that applied to the given line item.
   * @integer
   */
  usage_gte: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Transfer data
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The account (if any) the payment will be attributed to for tax reporting, and where funds from
 * the payment will be transferred to.
 */
export interface InvoiceTransferData {
  /**
   * The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.
   * @integer
   */
  amount: number | null;
  /** The account where funds from the payment will be transferred upon payment success. */
  destination: string | Account;
}
