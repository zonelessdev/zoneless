<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * The Balance object represents the current balance of an account.
 *
 * Note: Stripe's Balance object doesn't have `id`, `account`, or `created`
 * fields. These are Zoneless extensions for internal storage and are marked as
 * such.
 *
 * @property string $account The account ID this balance belongs to.
 * @property \Zoneless\ZonelessObject[] $available Available funds that you can transfer or pay out. You can find the available balance for each currency in this array.
 * @property string $id Unique identifier for the balance record.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property \Zoneless\ZonelessObject[] $pending Funds that aren't available in the balance yet. You can find the pending balance for each currency in this array.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 */
class Balance extends ApiResource
{
    public const OBJECT_NAME = 'balance';
}
