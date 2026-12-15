<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A tax ID of a customer, such as a VAT number.
 *
 * @property null|string $country Two-letter ISO code representing the country of the tax ID.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|\Zoneless\Customer|string $customer ID of the customer.
 * @property null|string $customer_account ID of the Account representing the customer.
 * @property string $id Unique identifier for the object. It is prefixed with `txi_z_`.
 * @property bool $livemode If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\ZonelessObject $owner The account or customer the tax ID belongs to.
 * @property string $type Type of the tax ID, such as `eu_vat`, `gb_vat` or `us_ein`. It is `unknown` for a tax ID that a buyer entered at checkout.
 * @property string $value Value of the tax ID.
 * @property null|\Zoneless\ZonelessObject $verification Tax ID verification information.
 */
class TaxId extends ApiResource
{
    public const OBJECT_NAME = 'tax_id';
}
