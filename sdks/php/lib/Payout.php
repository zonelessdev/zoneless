<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * @property string $account The connected account ID this payout belongs to.
 * @property int $amount The amount (in cents) that transfers to the connected account's wallet.
 * @property int $arrival_date Date when the payout arrived at the destination wallet. Until the payout is paid, this is the time it was created.
 * @property bool $automatic Returns `true` if the payout is created by an automated payout schedule and `false` if it's requested manually via the API.
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction ID of the balance transaction that describes the impact of this payout on the connected account's balance.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property \Zoneless\ExternalWallet|string $destination ID of the external wallet the payout is sent to.
 * @property null|\Zoneless\BalanceTransaction|string $failure_balance_transaction ID of the balance transaction that returns the amount of this payout to the balance, if the payout failed or was canceled.
 * @property null|string $failure_code Error code that provides a reason for a payout failure, if available.
 * @property null|string $failure_message Message that provides the reason for a payout failure, if available.
 * @property string $id Unique identifier for the object. Zoneless payout IDs are prefixed with `po_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $method The method used to send this payout.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property string $source_type The source balance this payout came from. Always `wallet` for Zoneless.
 * @property null|string $statement_descriptor Extra information about the payout for internal reference. This is stored for record-keeping but does not appear on blockchain transactions.
 * @property string $status Current status of the payout.
 * @property string $type The destination type. Always `wallet` for Zoneless USDC payouts.
 */
class Payout extends ApiResource
{
    public const OBJECT_NAME = 'payout';
}
