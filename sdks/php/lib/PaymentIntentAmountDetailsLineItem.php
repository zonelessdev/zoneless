<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A line item stored under PaymentIntent.amount_details.
 *
 * @property null|int $discount_amount The discount applied on this line item in the smallest currency unit.
 * @property string $id Unique identifier for the line item.
 * @property string $object String representing the object's type. Always `payment_intent_amount_details_line_item`.
 * @property null|\Zoneless\ZonelessObject $payment_method_options Payment method-specific information for the line item.
 * @property null|string $product_code The product code of the line item, such as an SKU.
 * @property string $product_name The product name of the line item.
 * @property int $quantity The quantity of items.
 * @property null|\Zoneless\ZonelessObject $tax Contains information about the tax on the item.
 * @property int $unit_cost The unit cost of the line item in the smallest currency unit.
 * @property null|string $unit_of_measure A unit of measure for the line item.
 */
class PaymentIntentAmountDetailsLineItem extends ApiResource
{
    public const OBJECT_NAME = 'payment_intent_amount_details_line_item';
}
