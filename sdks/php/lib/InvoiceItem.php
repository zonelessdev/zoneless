<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Invoice Item object for Zoneless. Represents an item to be
 * added to an invoice, covering one-off charges and prorations.
 *
 * @property int $amount Amount (in the `currency` specified) of the invoice item. This should always be equal to `unit_amount * quantity`. For USDC, this is cents (e.g., 100 = $1 USDC).
 * @property int $created Creation timestamp used for list ordering and `created` filters. Mirrors `date`.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|\Zoneless\Customer|string $customer The ID of the customer to bill for this invoice item. `null` when using `customer_account`.
 * @property null|string $customer_account The ID of the account to bill for this invoice item.
 * @property int $date Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property bool $discountable If true, discounts will apply to this invoice item. Always false for prorations.
 * @property null|string[] $discounts The discounts which apply to the invoice item, as discount IDs. Item discounts are applied before invoice discounts.
 * @property string $id Unique identifier for the object. Zoneless invoice item IDs are prefixed with `ii_z_`.
 * @property null|\Zoneless\Invoice|string $invoice The ID of the invoice this invoice item belongs to.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property null|\Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|int $net_amount The amount after discounts, but before credits and taxes. This field is null for discountable=true items.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\ZonelessObject $parent The parent that generated this invoice item.
 * @property \Zoneless\ZonelessObject $period The period associated with an invoice item or line item.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $pricing The pricing information of the invoice item.
 * @property bool $proration Whether the invoice item was created automatically as a proration adjustment when the customer switched plans.
 * @property null|\Zoneless\ZonelessObject $proration_details Contains information about proration items. This field is only populated for prorations created from subscriptions with billing_mode=flexible.
 * @property int $quantity Quantity of units for the invoice item in integer format, with any decimal precision truncated. For the item's full-precision decimal quantity, use quantity_decimal. This field will be deprecated in favor of quantity_decimal in a future version. If the invoice item is a proration, the quantity of the subscription that the proration was computed for.
 * @property string $quantity_decimal Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
 * @property null|string[] $tax_rates The tax rates which apply to the invoice item, as tax rate IDs. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.
 * @property null|string $test_clock ID of the test clock this invoice item belongs to.
 */
class InvoiceItem extends ApiResource
{
    public const OBJECT_NAME = 'invoiceitem';
}
