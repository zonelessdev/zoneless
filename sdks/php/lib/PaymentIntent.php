<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Payment Intent object for Zoneless. Represents a payment
 * intent.
 *
 * @property int $amount Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). Supports up to eight digits.
 * @property int $amount_capturable Amount that can be captured from this PaymentIntent.
 * @property null|\Zoneless\ZonelessObject $amount_details Provides industry-specific information about the amount.
 * @property int $amount_received Amount that this PaymentIntent has collected.
 * @property null|string $application ID of the Connect application that created the PaymentIntent.
 * @property null|int $application_fee_amount The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.
 * @property null|\Zoneless\ZonelessObject $automatic_payment_methods Settings that automatically enable compatible payment methods for this PaymentIntent.
 * @property null|int $canceled_at Populated when `status` is `canceled`. Measured in seconds since the Unix epoch.
 * @property null|string $cancellation_reason Reason for cancellation of this PaymentIntent, either user-provided or generated internally.
 * @property string $capture_method Controls when funds are captured from the customer's account.
 * @property null|string $client_secret The client secret of this PaymentIntent. Used for client-side retrieval with a publishable key. Do not store, log, or expose it to anyone other than the customer. Use TLS on any page that includes the client secret.
 * @property string $confirmation_method Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|\Zoneless\Customer|string $customer ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.
 * @property null|string $customer_account ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property null|string[] $excluded_payment_method_types The list of payment method types to exclude from use with this payment.
 * @property null|\Zoneless\ZonelessObject $hooks Automations to run during the PaymentIntent lifecycle.
 * @property string $id Unique identifier for the object. Zoneless PaymentIntent IDs are prefixed with `pi_z_`.
 * @property null|\Zoneless\ZonelessObject $last_payment_error The payment error encountered in the previous confirmation attempt. Cleared if the PaymentIntent is later updated.
 * @property null|\Zoneless\Charge|string $latest_charge ID of the latest Charge created by this PaymentIntent. `null` until confirmation is attempted.
 * @property bool $livemode If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.
 * @property null|\Zoneless\ZonelessObject $managed_payments Settings for managed payments.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
 * @property null|\Zoneless\ZonelessObject $next_action If present, describes the actions your customer must take to complete the payment—for example, approving a wallet transfer.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\Account|string $on_behalf_of The connected account that is the settlement merchant for this payment, when using Connect.
 * @property null|\Zoneless\ZonelessObject $payment_details Payment details for this PaymentIntent.
 * @property null|string $payment_method ID of the payment method used in this PaymentIntent.
 * @property null|\Zoneless\ZonelessObject $payment_method_configuration_details Information about the payment method configuration used for this PaymentIntent.
 * @property null|\Zoneless\ZonelessObject $payment_method_options Payment-method-specific configuration for this PaymentIntent.
 * @property string[] $payment_method_types The list of payment method types that this PaymentIntent is allowed to use. For Zoneless, this is typically `crypto`.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $presentment_details Information about the currency presentation to the customer, including the displayed currency and amount.
 * @property null|\Zoneless\ZonelessObject $processing If present, describes the processing state of the payment.
 * @property null|string $receipt_email Email address that the receipt for the resulting payment will be sent to.
 * @property null|string $review ID of the review associated with this PaymentIntent, if any.
 * @property null|string $setup_future_usage Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer, the payment method can attach after confirmation.
 * @property null|string $shared_payment_granted_token ID of the shared payment token granted for use with this PaymentIntent.
 * @property null|\Zoneless\ZonelessObject $shipping Shipping information for this PaymentIntent.
 * @property null|string $statement_descriptor Text retained for API compatibility as a statement descriptor. Solana USDC transfers do not display bank statement descriptors.
 * @property null|string $statement_descriptor_suffix Suffix retained for API compatibility with statement descriptors. Blockchain transfers do not display bank statement descriptors.
 * @property string $status Status of this PaymentIntent.
 * @property null|\Zoneless\ZonelessObject $transfer_data The data that automatically creates a Transfer after the payment finalizes. Used with connected accounts.
 * @property null|string $transfer_group A string that identifies the resulting payment as part of a group.
 */
class PaymentIntent extends ApiResource
{
    public const OBJECT_NAME = 'payment_intent';
}
