<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Payment Link object for Zoneless. A shareable URL that
 * customers can use to pay, creating a Checkout Session when visited.
 *
 * @property bool $active Whether the payment link's `url` is active. If `false`, customers visiting the URL see a page saying that the link has been deactivated.
 * @property \Zoneless\ZonelessObject $after_completion Behavior after a purchase is complete (hosted confirmation page vs redirect).
 * @property bool $allow_promotion_codes Whether user redeemable promotion codes are enabled.
 * @property null|string $application The ID of the Connect application that created the Payment Link.
 * @property null|int $application_fee_amount The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account.
 * @property null|float $application_fee_percent The percentage of the subscription invoice total that will be transferred to the application owner's account.
 * @property \Zoneless\ZonelessObject $automatic_tax Configuration details for automatic tax collection.
 * @property string $billing_address_collection Configuration for collecting the customer's billing address. Defaults to `auto`.
 * @property null|\Zoneless\ZonelessObject $consent_collection When set, provides configuration to gather active consent from customers.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter ISO currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property \Zoneless\ZonelessObject[] $custom_fields Collect additional information from your customer using custom fields. Up to 3 fields are supported.
 * @property \Zoneless\ZonelessObject $custom_text Display additional text for your customers using custom text.
 * @property string $customer_creation Configuration for Customer creation during checkout.
 * @property string $id Unique identifier for the object. Zoneless Payment Link IDs are prefixed with `plink_z_`.
 * @property null|string $inactive_message The custom message displayed to a customer when a payment link is no longer active.
 * @property null|\Zoneless\ZonelessObject $invoice_creation Configuration for creating an invoice for payment-mode payment links.
 * @property null|\Zoneless\ZonelessObject $line_items The line items representing what is being sold. To page through all of them, use the line items endpoint.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property null|\Zoneless\ZonelessObject $managed_payments Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
 * @property null|\Zoneless\ZonelessObject $name_collection Details on the state of name collection for the payment link.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\Account|string $on_behalf_of The account on behalf of which to charge.
 * @property null|\Zoneless\ZonelessObject[] $optional_items The optional items presented to the customer at checkout.
 * @property null|\Zoneless\ZonelessObject $payment_intent_data Parameters passed to PaymentIntent creation during checkout.
 * @property string $payment_method_collection Configuration for collecting a payment method during checkout. Defaults to `always`.
 * @property null|\Zoneless\ZonelessObject $payment_method_options Payment-method-specific configuration.
 * @property null|string[] $payment_method_types The list of payment method types that customers can use. When `null`, relevant payment methods enabled in your payment method settings are shown dynamically.
 * @property \Zoneless\ZonelessObject $phone_number_collection Controls phone number collection settings during checkout.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $restrictions Settings that restrict the usage of a payment link.
 * @property null|\Zoneless\ZonelessObject $shipping_address_collection Configuration for collecting the customer's shipping address.
 * @property \Zoneless\ZonelessObject[] $shipping_options The shipping rate options applied to sessions created by this payment link.
 * @property string $submit_type Indicates the type of transaction being performed, which customizes relevant text on the page such as the submit button.
 * @property null|\Zoneless\ZonelessObject $subscription_data When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use `subscription_data`.
 * @property \Zoneless\ZonelessObject $tax_id_collection Details on the state of tax ID collection for the payment link.
 * @property null|\Zoneless\ZonelessObject $transfer_data The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.
 * @property string $url The public URL that can be shared with customers.
 * @property string $url_slug Opaque slug used in the public payment link URL (`/b/{url_slug}`). Distinct from `id` so shareable links do not expose the API object ID.
 */
class PaymentLink extends ApiResource
{
    public const OBJECT_NAME = 'payment_link';
}
