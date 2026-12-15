<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A code a customer enters to use a coupon.
 *
 * @property bool $active Whether the code can be used. It cannot once it has expired or been used as often as it can be, or once its coupon is no longer valid.
 * @property string $code The code a customer enters, in any case. No two active codes for the same customer have the same text.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|\Zoneless\Customer|string $customer The customer who can use the code. Null if every customer can.
 * @property null|string $customer_account Always null: a code for an account is given the account's customer.
 * @property null|int $expires_at Time at which the code can no longer be used.
 * @property string $id Unique identifier for the object. Zoneless promotion code IDs are prefixed with `promo_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property null|int $max_redemptions The number of times the code can be used, by all customers together.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource.
 * @property \Zoneless\ZonelessObject $promotion What the code gives to a customer who uses it.
 * @property \Zoneless\ZonelessObject $restrictions What an order has to be for the code to be used on it.
 * @property int $times_redeemed The number of times the code has been used.
 */
class PromotionCode extends ApiResource
{
    public const OBJECT_NAME = 'promotion_code';
}
