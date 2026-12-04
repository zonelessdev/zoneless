<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A single line item purchased within a Checkout Session.
 *
 * @property int $amount_discount Total discount amount applied. If no discounts were applied, defaults to 0.
 * @property int $amount_subtotal Total before any discounts or taxes are applied.
 * @property int $amount_tax Total tax amount applied. If no tax was applied, defaults to 0.
 * @property int $amount_total Total after discounts and taxes.
 * @property string $currency Three-letter ISO currency code, in lowercase.
 * @property null|string $description An arbitrary string attached to the object. Defaults to the product name.
 * @property null|\Zoneless\ZonelessObject[] $discounts The discounts applied to the line item.
 * @property string $id Unique identifier for the line item.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object.
 * @property string $object String representing the object's type. Always `item`.
 * @property null|\Zoneless\Price $price The [Price](https://docs.zoneless.com/prices/object) object used to generate the line item.
 * @property null|int $quantity The quantity of products being purchased.
 * @property null|\Zoneless\ZonelessObject[] $taxes The taxes applied to the line item.
 */
class LineItem extends ApiResource
{
    public const OBJECT_NAME = 'item';
}
