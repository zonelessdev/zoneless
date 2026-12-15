<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Represents funds moving through an account balance.
 *
 * @property string $account The account ID this balance transaction belongs to.
 * @property int $amount Gross amount of this transaction (in cents). A positive value represents funds received, and a negative value represents funds sent to another party.
 * @property int $available_on The date that the transaction's net funds become available in the Zoneless balance.
 * @property string $balance_type The balance that this transaction impacts. For most Zoneless transactions, this is `payments`.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|string $description An arbitrary string attached to the object. Often useful for displaying to users.
 * @property int $fee Fees (in cents) paid for this transaction. Represented as a positive integer when assessed.
 * @property \Zoneless\ZonelessObject[] $fee_details Detailed breakdown of fees (in cents) paid for this transaction.
 * @property string $id Unique identifier for the object. Zoneless balance transaction IDs are prefixed with `txn_z_`.
 * @property \Zoneless\ZonelessObject $metadata Metadata key-value pairs.
 * @property int $net Net impact to your Zoneless balance (in cents). A positive value represents incrementing a balance, and a negative value decrementing a balance. You can calculate the net impact of a transaction on a balance by `amount` - `fee`.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property string $reporting_category A category that helps you understand balance transactions from an accounting perspective. Common values include `transfer`, `transfer_reversal`, `payout`, and `topup`.
 * @property null|\Zoneless\Charge|\Zoneless\Payout|\Zoneless\Refund|\Zoneless\Topup|\Zoneless\Transfer|string $source The ID of the object that this transaction relates to (e.g., a Charge, Transfer, Payout, Refund, or TopUp).
 * @property string $status The transaction's net funds status in the Zoneless balance.
 * @property string $type Transaction type. The most common types for Zoneless are `transfer`, `payout`, and `topup`.
 */
class BalanceTransaction extends ApiResource
{
    public const OBJECT_NAME = 'balance_transaction';
}
