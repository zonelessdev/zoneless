<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Top-up object representing an incoming deposit to the platform balance.
 * Follows Stripe's TopUp API structure.
 *
 * @property string $account The platform account this top-up belongs to.
 * @property int $amount Amount transferred in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
 * @property null|int $arrival_date Unix timestamp in seconds when funds actually arrived. `null` if the top-up is still pending.
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property null|int $expected_availability_date Date the funds are expected to arrive in your Zoneless account. May not be specified depending on status of top-up.
 * @property null|string $failure_code Error code explaining reason for top-up failure if available.
 * @property null|string $failure_message Message to user further explaining reason for top-up failure if available.
 * @property string $id Unique identifier for the object. Zoneless top-up IDs are prefixed with `tu_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. For blockchain deposits, this automatically includes `blockchain_tx`, `network`, and `sender_address`.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property null|\Zoneless\ZonelessObject $source Information about the funding source for this top-up.
 * @property null|string $statement_descriptor Extra information about a top-up. Limited to 15 ASCII characters.
 * @property string $status The status of the top-up.
 * @property null|string $transfer_group A string that identifies this top-up as part of a group.
 */
class Topup extends ApiResource
{
    public const OBJECT_NAME = 'topup';
}
