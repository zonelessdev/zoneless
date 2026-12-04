<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Subscription Item object for Zoneless. Represents a price
 * and quantity attached to a subscription.
 *
 * @property null|int $billed_until The time period the subscription item has been billed for. Zoneless bills through the parent subscription, so this stays `null`.
 * @property null|\Zoneless\ZonelessObject $billing_thresholds Define thresholds at which an invoice will be sent for this subscription item.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property int $current_period_end The end time of this subscription item's current billing period. Follows the parent subscription's billing cycle and the interval on the item's price.
 * @property int $current_period_start The start time of this subscription item's current billing period. Set from the parent subscription's billing cycle anchor.
 * @property string[] $discounts The discounts applied to the subscription item, as discount IDs. Item discounts are applied before subscription discounts.
 * @property string $id Unique identifier for the object. Zoneless subscription item IDs are prefixed with `si_z_`.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource.
 * @property \Zoneless\Price|string $price The price the customer is subscribed to. Use `expand[]=price` to return the full price object.
 * @property null|int $quantity The quantity of the plan to which the customer should be subscribed. Defaults to `1` when the item is created.
 * @property string $subscription The subscription this subscription_item belongs to.
 * @property null|string[] $tax_rates The tax rates which apply to this subscription item. When set, the `default_tax_rates` on the subscription do not apply to this item.
 */
class SubscriptionItem extends ApiResource
{
    public const OBJECT_NAME = 'subscription_item';
}
