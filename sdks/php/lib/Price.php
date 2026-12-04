<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Price object for Zoneless. Represents the price of a
 * product.
 *
 * @property bool $active Whether the price can be used for new purchases.
 * @property string $billing_scheme Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency ISO currency code, in lowercase. Should always be `usdc`.
 * @property null|\Zoneless\ZonelessObject $currency_options Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.
 * @property null|\Zoneless\ZonelessObject $custom_unit_amount When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
 * @property string $id Unique identifier for the object.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property null|string $lookup_key A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|string $nickname A brief description of the price, hidden from customers.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\Product|string $product The ID of the product this price is associated with.
 * @property null|\Zoneless\ZonelessObject $recurring The recurring components of a price such as interval and usage_type.
 * @property null|string $subscription_plan_pda Solana subscriptions program plan PDA for this recurring price. Set by the API when the on-chain plan is created; not customer-editable. Null for one-time prices or before plan creation succeeds.
 * @property null|string $tax_behavior Only required if a default tax behavior was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
 * @property null|\Zoneless\ZonelessObject[] $tiers Each element represents a pricing tier. This parameter requires billing_scheme to be set to tiered. See also the documentation for billing_scheme.
 * @property null|string $tiers_mode Defines if the tiering price should be `graduated` or `volume` based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.
 * @property null|\Zoneless\ZonelessObject $transform_quantity Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with tiers.
 * @property string $type One of `one_time` or `recurring` depending on whether the price is for a one-time purchase or a recurring (subscription) purchase.
 * @property null|int $unit_amount The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if billing_scheme=per_unit.
 * @property null|string $unit_amount_decimal The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if billing_scheme=per_unit.
 */
class Price extends ApiResource
{
    public const OBJECT_NAME = 'price';
}
