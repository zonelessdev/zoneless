<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Invoice object for Zoneless. Represents a statement of
 * amounts owed by a customer, covering one-off charges and subscription billing
 * cycles. Settled in USDC on Solana.
 *
 * @property null|string $account_country The country of the business associated with this invoice, most often the business creating the invoice.
 * @property null|string $account_name The public name of the business associated with this invoice, most often the business creating the invoice.
 * @property null|string[] $account_tax_ids The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
 * @property int $amount_due Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, or if there is account credit that can be applied, `amount_due` may be 0. The payment collected for the invoice is for this amount. For USDC, this is cents (e.g., 100 = $1 USDC).
 * @property int $amount_overpaid Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.
 * @property int $amount_paid The amount, in the smallest currency unit, that was paid.
 * @property int $amount_paid_off_stripe Amount, in the smallest currency unit, that was paid on the invoice outside of Zoneless.
 * @property int $amount_remaining The difference between amount_due and amount_paid, in the smallest currency unit.
 * @property int $amount_shipping The sum of all shipping amounts on the invoice.
 * @property null|string $application ID of the Connect application that created the invoice.
 * @property int $attempt_count Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count.
 * @property bool $attempted Whether an attempt has been made to pay the invoice. An invoice is not attempted until after the `invoice.created` webhook is delivered, so you might not want to display that invoice as unpaid to your users yet.
 * @property bool $auto_advance Controls whether Zoneless performs automatic collection of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.
 * @property \Zoneless\ZonelessObject $automatic_tax Settings and latest results for automatic tax lookup for an invoice.
 * @property null|int $automatically_finalizes_at The time when this invoice is currently scheduled to be automatically finalized. `null` if the invoice is not scheduled to finalize, or if it is no longer in draft.
 * @property null|string $billing_reason Indicates the reason why the invoice was created.
 * @property string $collection_method Either `charge_automatically` or `send_invoice`. When charging automatically, Zoneless attempts to pay this invoice using the default payment method attached to the customer. When sending an invoice, Zoneless emails the customer with payment instructions.
 * @property null|\Zoneless\ZonelessObject $confirmation_secret The confirmation secret associated with this invoice. Contains the `client_secret` of the PaymentIntent created during invoice finalization.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|\Zoneless\ZonelessObject[] $custom_fields Custom fields displayed on the invoice.
 * @property \Zoneless\Customer|string $customer The ID of the customer to bill.
 * @property null|string $customer_account The ID of the account representing the customer to bill.
 * @property null|\Zoneless\ZonelessObject $customer_address The customer's address. Until the invoice is finalized, this field equals `customer.address`. Once finalized, it is no longer updated.
 * @property null|string $customer_email The customer's email. Until the invoice is finalized, this field equals `customer.email`. Once finalized, it is no longer updated.
 * @property null|string $customer_name The customer's name. Until the invoice is finalized, this field equals `customer.name`. Once finalized, it is no longer updated.
 * @property null|string $customer_phone The customer's phone number. Until the invoice is finalized, this field equals `customer.phone`. Once finalized, it is no longer updated.
 * @property null|\Zoneless\ZonelessObject $customer_shipping The customer's shipping information. Until the invoice is finalized, this field equals `customer.shipping`. Once finalized, it is no longer updated.
 * @property null|string $customer_tax_exempt The customer's tax exempt status. Until the invoice is finalized, this field equals `customer.tax_exempt`. Once finalized, it is no longer updated.
 * @property null|\Zoneless\ZonelessObject[] $customer_tax_ids The customer's tax IDs. Until the invoice is finalized, this field contains the same tax IDs as `customer.tax_ids`. Once finalized, it is no longer updated.
 * @property null|string $default_payment_method ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.
 * @property null|string $default_source ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.
 * @property \Zoneless\ZonelessObject[] $default_tax_rates The tax rates applied to this invoice, if any.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the Dashboard.
 * @property string[] $discounts The discounts applied to the invoice. Line item discounts are applied before invoice discounts.
 * @property null|int $due_date The date on which payment for this invoice is due. This value is `null` for invoices where `collection_method=charge_automatically`.
 * @property null|int $effective_at The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.
 * @property null|int $ending_balance Ending customer balance after the invoice is finalized. `null` if the invoice has not been finalized yet.
 * @property null|string $footer Footer displayed on the invoice.
 * @property null|\Zoneless\ZonelessObject $from_invoice Details of the invoice that was cloned for a revision.
 * @property null|string $hosted_invoice_url The URL for the hosted invoice page, which allows customers to view and pay an invoice. `null` if the invoice has not been finalized yet.
 * @property string $id Unique identifier for the object. Zoneless invoice IDs are prefixed with `in_z_`.
 * @property null|string $invoice_pdf The link to download the PDF for the invoice. `null` if the invoice has not been finalized yet.
 * @property \Zoneless\ZonelessObject $issuer The connected account that issues the invoice.
 * @property null|\Zoneless\ZonelessObject $last_finalization_error The error encountered during the previous attempt to finalize the invoice. Cleared when the invoice is successfully finalized.
 * @property null|\Zoneless\Invoice|string $latest_revision The ID of the most recent non-draft revision of this invoice.
 * @property \Zoneless\ZonelessObject $lines The individual line items that make up an invoice.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property null|\Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|int $next_payment_attempt The time at which payment will next be attempted. `null` for invoices where `collection_method=send_invoice`.
 * @property null|string $number A unique, identifying string that appears on emails sent to the customer for this invoice. Starts with the customer's unique `invoice_prefix` if it is specified.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\Account|string $on_behalf_of The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.
 * @property null|\Zoneless\ZonelessObject $parent The parent that generated this invoice.
 * @property \Zoneless\ZonelessObject $payment_settings Configuration settings for the PaymentIntent that is generated when the invoice is finalized.
 * @property \Zoneless\ZonelessObject $payments Payments list embedded on an invoice.
 * @property int $period_end The latest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
 * @property int $period_start The earliest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
 * @property string $platform_account The platform account that owns this resource.
 * @property int $post_payment_credit_notes_amount Total amount of all post-payment credit notes issued for this invoice.
 * @property int $pre_payment_credit_notes_amount Total amount of all pre-payment credit notes issued for this invoice.
 * @property null|string $receipt_number The transaction number that appears on email receipts sent for this invoice.
 * @property null|\Zoneless\ZonelessObject $rendering The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as PDF and Hosted Invoice Page.
 * @property null|\Zoneless\ZonelessObject $shipping_cost The details of the cost of shipping, including the shipping rate applied on the invoice.
 * @property null|\Zoneless\ZonelessObject $shipping_details Shipping details for the invoice. The invoice PDF uses `shipping_details` if set; otherwise it renders the shipping address from the customer.
 * @property int $starting_balance Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this is the current customer balance.
 * @property null|string $statement_descriptor Extra information about an invoice shown on the customer's payment statement or receipt.
 * @property null|string $status The status of the invoice, one of draft, open, paid, uncollectible, or void.
 * @property \Zoneless\ZonelessObject $status_transitions The timestamps at which the invoice status was updated.
 * @property int $subtotal Total of all subscriptions, invoice items, and prorations on the invoice before any invoice-level discount or exclusive tax is applied. Item discounts are already incorporated.
 * @property null|int $subtotal_excluding_tax The integer amount in the smallest currency unit representing the subtotal of the invoice before any invoice-level discount or tax is applied. Item discounts are already incorporated.
 * @property null|string $test_clock ID of the test clock this invoice belongs to.
 * @property null|\Zoneless\ZonelessObject $threshold_reason If `billing_reason` is `subscription_threshold`, this returns more information on which threshold rules triggered the invoice.
 * @property int $total Total after discounts and taxes.
 * @property null|\Zoneless\ZonelessObject[] $total_discount_amounts The aggregate amounts calculated per discount across all line items.
 * @property null|int $total_excluding_tax The integer amount in the smallest currency unit representing the total amount of the invoice including all discounts but excluding all tax.
 * @property null|\Zoneless\ZonelessObject[] $total_pretax_credit_amounts Pretax credit amounts (for example discounts or credit grants) that apply to this invoice, combined across all invoice line items.
 * @property null|\Zoneless\ZonelessObject[] $total_taxes The aggregate tax information of all line items.
 * @property null|\Zoneless\ZonelessObject $transfer_data The account (if any) the payment will be attributed to for tax reporting, and where funds from the payment will be transferred to.
 * @property null|int $webhooks_delivered_at Invoices are automatically paid or sent after webhooks are delivered, or until all webhook delivery attempts have been exhausted. This field tracks when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this is set while the invoice is being created.
 */
class Invoice extends ApiResource
{
    public const OBJECT_NAME = 'invoice';
}
