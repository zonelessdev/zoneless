<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible Product object for Zoneless. Represents a product that can
 * be sold.
 *
 * @property bool $active Whether the product is currently available for purchase.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|\Zoneless\Price|string $default_price The ID of the Price object that is the default price for this product.
 * @property null|string $description The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.
 * @property string $id Unique identifier for the object. Zoneless product IDs are prefixed with `prod_z_`.
 * @property string[] $images A list of up to 8 URLs of images for this product, meant to be displayable to the customer.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property \Zoneless\ZonelessObject[] $marketing_features A list of up to 15 marketing features for this product. These are displayed in pricing tables.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $name The product's name, meant to be displayable to the customer.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\ZonelessObject $package_dimensions The dimensions of this product for shipping purposes.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|bool $shippable Whether this product is shipped (i.e., physical goods).
 * @property null|string $statement_descriptor Extra information about a product which will appear on your customer's statements. In the case that multiple products are billed at once, the first statement descriptor will be used. Only used for subscription payments.
 * @property null|string $tax_code A tax code ID.
 * @property null|string $unit_label A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.
 * @property int $updated Time at which the object was last updated. Measured in seconds since the Unix epoch.
 * @property null|string $url A URL of a publicly-accessible webpage for this product.
 */
class Product extends ApiResource
{
    public const OBJECT_NAME = 'product';
}
