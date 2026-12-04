<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * @property null|string $account The Zoneless account this wallet belongs to.
 * @property null|string $account_holder_name The name of the person or business that owns the wallet.
 * @property null|string $account_holder_type The type of entity that holds the wallet.
 * @property null|string[] $available_payout_methods A set of available payout methods for this wallet. Only values from this set should be passed as the `method` when creating a payout.
 * @property string $country Two-letter ISO code representing the country of the wallet holder.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Three-letter currency code representing the currency for payouts. For Zoneless, this is typically `usdc`.
 * @property null|string $customer The ID of the customer that the wallet is associated with, if applicable.
 * @property null|bool $default_for_currency Whether this wallet is the default external account for its currency. When creating a payout without specifying a destination, the default wallet is used.
 * @property null|string $fingerprint Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same.
 * @property null|\Zoneless\ZonelessObject $future_requirements Information about upcoming new requirements for the wallet.
 * @property string $id Unique identifier for the object. Zoneless external wallet IDs are prefixed with `wa_z_`.
 * @property string $last4 The last four characters of the wallet address.
 * @property null|\Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $network The blockchain network this wallet is on. Currently always `solana`.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `wallet`.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property null|\Zoneless\ZonelessObject $requirements Information about the requirements for the wallet, including what information needs to be collected.
 * @property string $status The status of the wallet.
 * @property string $wallet_address The full Solana wallet address where USDC payouts are sent.
 */
class ExternalWallet extends ApiResource
{
    public const OBJECT_NAME = 'wallet';
}
