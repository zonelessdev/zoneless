<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Charge object for Zoneless. Represents a charge against a
 * payment method / wallet.
 *
 * @property int $amount Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). The amount value supports up to eight digits.
 * @property int $amount_captured Amount in the smallest currency unit captured (can be less than `amount` if a partial capture was made).
 * @property int $amount_refunded Amount in the smallest currency unit refunded (can be less than `amount` if a partial refund was issued).
 * @property null|string $application ID of the Connect application that created the charge.
 * @property null|string $application_fee The application fee (if any) for the charge.
 * @property null|int $application_fee_amount The amount of the application fee (if any) requested for the charge, in the smallest currency unit.
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction ID of the balance transaction that describes the impact of this charge on your account balance (not including refunds or disputes).
 * @property \Zoneless\ZonelessObject $billing_details Billing information associated with the payment method at the time of the transaction.
 * @property null|string $calculated_statement_descriptor The full statement descriptor after static and dynamic portions are combined. Retained for API compatibility; USDC transfers on Solana do not display bank statement descriptors.
 * @property bool $captured If the charge was created without capturing, this Boolean represents whether it is still uncaptured or has since been captured.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
 * @property null|\Zoneless\Customer|string $customer ID of the customer this charge is for, if one exists.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property bool $disputed Whether the charge has been disputed.
 * @property null|\Zoneless\BalanceTransaction|string $failure_balance_transaction ID of the balance transaction that describes the reversal of the balance on your account due to payment failure.
 * @property null|string $failure_code Error code explaining the reason for charge failure, if available.
 * @property null|string $failure_message Message further explaining the reason for charge failure, if available.
 * @property null|\Zoneless\ZonelessObject $fraud_details Information on fraud assessments for the charge.
 * @property string $id Unique identifier for the object. Zoneless charge IDs are prefixed with `ch_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\Account|string $on_behalf_of The connected account (if any) the charge was made on behalf of without triggering an automatic transfer.
 * @property null|\Zoneless\ZonelessObject $outcome Details about whether the payment was accepted, and why.
 * @property bool $paid `true` if the charge succeeded, or was successfully authorized for later capture.
 * @property null|\Zoneless\PaymentIntent|string $payment_intent ID of the PaymentIntent associated with this charge, if one exists.
 * @property null|string $payment_method ID of the payment method used in this charge.
 * @property null|\Zoneless\ZonelessObject $payment_method_details Details about the payment method at the time of the transaction.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $presentment_details Information about the currency presentation to the customer, including the displayed currency and amount used for conversion.
 * @property null|\Zoneless\ZonelessObject $radar_options Options used for fraud/risk assessment, when provided.
 * @property null|string $receipt_email The email address that the receipt for this charge was sent to.
 * @property null|string $receipt_number The transaction number that appears on email receipts sent for this charge. This attribute is `null` until a receipt has been sent.
 * @property null|string $receipt_url URL to view the receipt for this charge, when available.
 * @property bool $refunded Whether the charge has been fully refunded. If the charge is only partially refunded, this attribute remains `false`.
 * @property null|\Zoneless\ZonelessObject $refunds A list of refunds that have been applied to the charge.
 * @property null|string $review ID of the review associated with this charge, if one exists.
 * @property null|\Zoneless\ZonelessObject $shipping Shipping information for the charge.
 * @property null|\Zoneless\Transfer|string $source_transfer The transfer ID which created this charge. Only present if the charge came from another Zoneless account.
 * @property null|string $statement_descriptor Text that appears as the statement descriptor for non-card charges. Retained for API compatibility; Solana USDC transfers do not display bank statement descriptors.
 * @property null|string $statement_descriptor_suffix Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.
 * @property string $status The status of the payment.
 * @property null|\Zoneless\Transfer|string $transfer ID of the transfer to the destination account (only applicable if the charge was created using destination / transfer data).
 * @property null|\Zoneless\ZonelessObject $transfer_data An optional dictionary including the account to automatically transfer to as part of a destination charge.
 * @property null|string $transfer_group A string that identifies this transaction as part of a group.
 */
class Charge extends ApiResource
{
    public const OBJECT_NAME = 'charge';
}
