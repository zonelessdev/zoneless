<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * A Transfer is created when you move funds between accounts as part of
 * Connect.
 *
 * @property string $account The account ID that created/owns this transfer.
 * @property int $amount Amount in cents to be transferred.
 * @property int $amount_reversed Amount in cents reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction Balance transaction that describes the impact of this transfer on your account balance.
 * @property int $created Time that this record of the transfer was first created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter ISO currency code, in lowercase. For Zoneless, this is typically `usdc`.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property \Zoneless\Account|string $destination ID of the connected account the transfer was sent to.
 * @property null|string $destination_payment The ID of the payment that the destination account received for the transfer.
 * @property string $id Unique identifier for the object. Zoneless transfer IDs are prefixed with `tr_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property \Zoneless\ZonelessObject $reversals List of transfer reversals embedded in Transfer object.
 * @property bool $reversed Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be `false`.
 * @property null|\Zoneless\Charge|string $source_transaction ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.
 * @property string $source_type The source balance this transfer came from.
 * @property null|string $transfer_group A string that identifies this transaction as part of a group. Useful for grouping transfers related to the same order or transaction.
 */
class Transfer extends ApiResource
{
    public const OBJECT_NAME = 'transfer';
}
