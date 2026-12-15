<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Checkout;

/**
 * Represents a checkout session for a customer to purchase a product, paid for
 * in USDC.
 *
 * @property null|\Zoneless\ZonelessObject $adaptive_pricing Settings for price localization with Adaptive Pricing.
 * @property null|\Zoneless\ZonelessObject $after_completion Behavior after payment completes (hosted confirmation vs redirect).
 * @property null|\Zoneless\ZonelessObject $after_expiration When set, provides configuration for actions to take if this Checkout Session expires.
 * @property null|bool $allow_promotion_codes Enables user redeemable promotion codes.
 * @property null|int $amount_subtotal Total of all items before discounts or taxes are applied, in the smallest currency unit.
 * @property null|int $amount_total Total of all items after discounts and taxes are applied, in the smallest currency unit.
 * @property null|\Zoneless\ZonelessObject $applied_discount The discount of the session, as the hosted checkout page shows it to the buyer.
 * @property \Zoneless\ZonelessObject $automatic_tax Details on the state of automatic tax for the session, including the status of the latest tax calculation.
 * @property null|string $billing_address_collection Describes whether Checkout should collect the customer's billing address. Defaults to auto.
 * @property null|\Zoneless\ZonelessObject $branding_settings Details on the state of branding settings for the session.
 * @property null|string $cancel_url If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment.
 * @property null|string $client_reference_id A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.
 * @property null|string $client_secret The client secret of your Checkout Session. Applies to Sessions with `ui_mode: embedded_page` or `ui_mode: elements`.
 * @property null|\Zoneless\ZonelessObject $collected_information Information about the customer collected within the Checkout Session.
 * @property null|\Zoneless\ZonelessObject $consent Results of consent_collection for this session.
 * @property null|\Zoneless\ZonelessObject $consent_collection When set, provides configuration for the Checkout Session to gather active consent from customers.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|string $currency Three-letter ISO currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|\Zoneless\ZonelessObject $currency_conversion Currency conversion details for Adaptive Pricing sessions.
 * @property \Zoneless\ZonelessObject[] $custom_fields Collect additional information from your customer using custom fields. Up to 3 fields are supported.
 * @property \Zoneless\ZonelessObject $custom_text Display additional text for your customers using custom text.
 * @property null|\Zoneless\Customer|string $customer The ID of the Customer for this Session. For Checkout Sessions in `subscription` mode, or in `payment` mode with `customer_creation` set to `always`, Checkout creates a new Customer unless an existing one was provided.
 * @property null|string $customer_account The ID of the Account for this Session.
 * @property null|string $customer_creation Configures whether a Checkout Session creates a Customer when it completes.
 * @property null|\Zoneless\ZonelessObject $customer_details The customer details, including tax exempt status and tax IDs. Not present on Sessions in `setup` mode.
 * @property null|string $customer_email If provided, this value is used to prefill the customer's email at Checkout. Use this if you already have an email on file.
 * @property null|\Zoneless\ZonelessObject[] $discounts List of coupons and promotion codes attached to the Checkout Session.
 * @property null|string[] $excluded_payment_method_types The list of payment method types to exclude from use with this payment.
 * @property int $expires_at The timestamp at which the Checkout Session expires.
 * @property string $id Unique identifier for the object. Zoneless Checkout Session IDs are prefixed with `cs_z_`.
 * @property null|string $integration_identifier The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.
 * @property null|\Zoneless\Invoice|string $invoice ID of the invoice created by the Checkout Session, if it exists.
 * @property null|\Zoneless\ZonelessObject $invoice_creation Details on the state of invoice creation for the Checkout Session.
 * @property null|\Zoneless\ZonelessObject $line_items The line items purchased by the customer.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property null|string $locale The IETF language tag of the locale Checkout is displayed in.
 * @property null|\Zoneless\ZonelessObject $managed_payments Settings for Managed Payments for this Checkout Session and the resulting PaymentIntents, Invoices, and Subscriptions.
 * @property null|\Zoneless\ZonelessObject $merchant Merchant display details for the hosted checkout page, resolved from the platform account that owns the session.
 * @property null|\Zoneless\ZonelessObject $merchant_wallet The merchant wallet that receives the payment, used to build the on-chain payment transaction.
 * @property null|\Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
 * @property string $mode The mode of the Checkout Session.
 * @property null|\Zoneless\ZonelessObject $name_collection Details on the state of name collection for the session.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\ZonelessObject[] $optional_items The optional items presented to the customer at checkout.
 * @property null|string $origin_context Where the user is coming from. This informs the optimizations that are applied to the session.
 * @property null|\Zoneless\ZonelessObject $payment_details On-chain payment details recorded when the session is completed.
 * @property null|\Zoneless\PaymentIntent|string $payment_intent The ID of the PaymentIntent for Checkout Sessions in `payment` mode. You can't confirm or cancel the PaymentIntent for a Checkout Session directly; expire the Checkout Session instead.
 * @property null|\Zoneless\PaymentLink|string $payment_link The ID of the Payment Link that created this Session.
 * @property null|string $payment_method_collection Configures whether a Checkout Session should collect a payment method. Defaults to `always`.
 * @property null|\Zoneless\ZonelessObject $payment_method_configuration_details Information about the payment method configuration used for this Checkout Session, if using dynamic payment methods.
 * @property \Zoneless\ZonelessObject $payment_method_options Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.
 * @property string[] $payment_method_types The list of payment method types this Checkout Session is allowed to accept.
 * @property string $payment_status The payment status of the Checkout Session. Use this value to decide when to fulfill your customer's order.
 * @property null|\Zoneless\ZonelessObject $permissions Used to set up permissions for various actions (for example, `update`) on the Checkout Session object.
 * @property null|\Zoneless\ZonelessObject $phone_number_collection Details on the state of phone number collection for the session.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $presentment_details A hash containing information about the currency presentation to the customer.
 * @property null|string $recovered_from The ID of the original expired Checkout Session that triggered the recovery flow.
 * @property null|string $redirect_on_completion Applies to ui_mode: embedded_page. Defaults to always.
 * @property null|string $return_url Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer to after they authenticate or cancel their payment.
 * @property null|\Zoneless\ZonelessObject $saved_payment_method_options Controls saved payment method settings for the session. Only available in payment and subscription mode.
 * @property null|string $setup_intent The ID of the SetupIntent for Checkout Sessions in `setup` mode. You can't confirm or cancel the SetupIntent for a Checkout Session directly; expire the Checkout Session instead.
 * @property null|\Zoneless\ZonelessObject $shipping_address_collection When set, provides configuration for Checkout to collect a shipping address from a customer.
 * @property null|\Zoneless\ZonelessObject $shipping_cost The details of the customer cost of shipping, including the customer chosen shipping rate.
 * @property \Zoneless\ZonelessObject[] $shipping_options The shipping rate options applied to this Session.
 * @property null|string $status The status of the Checkout Session.
 * @property null|string $submit_type Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.
 * @property null|\Zoneless\Subscription|string $subscription The ID of the Subscription for Checkout Sessions in `subscription` mode. You can't confirm or cancel the Subscription for a Checkout Session directly; expire the Checkout Session instead.
 * @property null|string $success_url The URL the customer is directed to after the payment or subscription creation is successful.
 * @property null|\Zoneless\ZonelessObject $tax_id_collection Details on the state of tax ID collection for the session.
 * @property null|\Zoneless\ZonelessObject $total_details Tax and discount details for the computed total amount.
 * @property null|string $ui_mode The UI mode of the Session. Defaults to `hosted_page`.
 * @property null|string $url The URL to the Checkout Session. Applies to Sessions with `ui_mode: hosted_page`. Redirect customers to this URL to take them to Checkout. Only present while the session is `open`.
 * @property string $url_slug Opaque slug used in the hosted checkout URL (`/c/{url_slug}`). Distinct from `id` so shareable links do not expose the API object ID.
 * @property null|\Zoneless\ZonelessObject $wallet_options Wallet-specific configuration for this Checkout Session.
 */
class Session extends \Zoneless\ApiResource
{
    public const OBJECT_NAME = 'checkout.session';
}
