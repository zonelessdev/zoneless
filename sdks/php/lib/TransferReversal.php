<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Transfer Reversal object - represents a reversal of a transfer.
 *
 * @property int $amount Amount reversed, in cents.
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction Balance transaction that describes the impact on your account balance.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter ISO currency code, in lowercase.
 * @property null|string $destination_payment_refund Linked payment refund for the transfer reversal.
 * @property string $id Unique identifier for the object. Zoneless transfer reversal IDs are prefixed with `trr_z_`.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs for storing additional information.
 * @property string $object String representing the object's type.
 * @property null|string $source_refund ID of the refund responsible for the transfer reversal.
 * @property \Zoneless\Transfer|string $transfer ID of the transfer that was reversed.
 */
class TransferReversal extends ApiResource
{
    public const OBJECT_NAME = 'transfer_reversal';
}
