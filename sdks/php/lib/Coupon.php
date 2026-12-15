<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A percentage or an amount to take off what a customer pays.
 *
 * @property null|int $amount_off Amount that the coupon takes off, in the smallest unit of `currency`. Null if it takes off a percentage.
 * @property \Zoneless\ZonelessObject $applies_to
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|string $currency The currency of `amount_off`, in lowercase.
 * @property string $duration How long a customer who uses the coupon has the discount. A one-time payment has it once, whatever the duration.
 * @property null|int $duration_in_months The number of months the coupon applies for. Null unless `duration` is `repeating`.
 * @property string $id Unique identifier for the object. It is the ID the coupon was created with, or one that was generated for it.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property null|int $max_redemptions The number of times the coupon can be redeemed, by all customers together. After that it is no longer valid.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|string $name The name of the coupon, which a customer sees at checkout.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|float $percent_off Percentage that the coupon takes off. Null if it takes off an amount.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|int $redeem_by Time after which the coupon can no longer be redeemed.
 * @property int $times_redeemed The number of times the coupon has been redeemed.
 * @property bool $valid Whether the coupon can still be redeemed, given `redeem_by`, `max_redemptions` and `times_redeemed`.
 */
class Coupon extends ApiResource
{
    public const OBJECT_NAME = 'coupon';
}
