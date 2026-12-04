<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Customer object for Zoneless. Represents a customer of the
 * business.
 *
 * @property null|\Zoneless\ZonelessObject $address The customer's address.
 * @property int $balance The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Zoneless hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see `invoice_credit_balance`.
 * @property null|string $business_name The customer's business name. The maximum length is 150 characters.
 * @property null|\Zoneless\ZonelessObject $cash_balance The current funds being held on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The `settings.reconciliation_mode` field describes if these funds apply to these payment intents manually or automatically.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|string $currency Three-letter ISO code for the currency the customer can be charged in for recurring billing purposes.
 * @property null|string $customer_account The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.
 * @property null|string $default_source ID of the default payment source for the customer. If you use payment methods created through the PaymentMethods API, see the `invoice_settings.default_payment_method` field instead.
 * @property null|bool $delinquent Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the invoice's `due_date` will set this field to true.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property null|\Zoneless\ZonelessObject $discount Describes the current discount active on the customer, if there is one.
 * @property null|string $email The customer's email address.
 * @property string $id Unique identifier for the object. Zoneless customer IDs are prefixed with `cus_z_`.
 * @property null|string $individual_name The customer's individual name. The maximum length is 150 characters.
 * @property \Zoneless\ZonelessObject $invoice_credit_balance The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. Keyed by three-letter currency code.
 * @property null|string $invoice_prefix The prefix for the customer used to generate unique invoice numbers.
 * @property \Zoneless\ZonelessObject $invoice_settings A customer's or subscription's default invoice settings.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|string $name The customer's full name or business name.
 * @property null|int $next_invoice_sequence The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|string $phone The customer's phone number.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|string[] $preferred_locales The customer's preferred locales (languages), ordered by preference.
 * @property null|\Zoneless\ZonelessObject $shipping Mailing and shipping address for the customer. Appears on invoices emailed to this customer.
 * @property null|\Zoneless\ZonelessObject $sources The customer's payment sources, if any.
 * @property null|\Zoneless\ZonelessObject $subscriptions The customer's current subscriptions, if any.
 * @property \Zoneless\ZonelessObject $tax Tax details for the customer.
 * @property null|string $tax_exempt Describes the customer's tax exemption status, which is none, exempt, or reverse. When set to reverse, invoice and receipt PDFs include the following text: "Reverse charge".
 * @property null|\Zoneless\ZonelessObject $tax_ids The customer's tax IDs.
 * @property null|string $test_clock ID of the test clock that this customer belongs to.
 */
class Customer extends ApiResource
{
    public const OBJECT_NAME = 'customer';
}
