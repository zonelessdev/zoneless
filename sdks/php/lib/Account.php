<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Represents an account: your platform's own, or one connected to it.
 *
 * @property null|\Zoneless\ZonelessObject $business_profile Business information about the account.
 * @property null|string $business_type The business type. Most connected accounts are `individual`.
 * @property \Zoneless\ZonelessObject $capabilities
 * @property bool $charges_enabled Whether the account can receive charges/payments. Defaults to `false` until the account completes onboarding.
 * @property \Zoneless\ZonelessObject $controller
 * @property string $country The account's country.
 * @property int $created Time at which the account was connected. Measured in seconds since the Unix epoch.
 * @property string $default_currency The default currency for the account. For Zoneless accounts, this is always `usdc`.
 * @property bool $details_submitted Whether account details have been submitted. Accounts with Zoneless Dashboard access, which includes Express accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to an onboarding flow to finish submitting account details.
 * @property null|string $email An email address associated with the account. It's not used for authentication. This field is available for the platform to use for communication purposes.
 * @property \Zoneless\ZonelessObject $external_accounts
 * @property null|\Zoneless\ZonelessObject $future_requirements Details about the upcoming new requirements for the account, including what information needs to be collected, verified, or reviewed, and by when.
 * @property string $id Unique identifier for the object. Zoneless account IDs are prefixed with `acct_z_`.
 * @property null|\Zoneless\Person $individual Information about the person represented by the account. This property is null unless `business_type` is set to `individual`. After you create an Account Link to start Zoneless Onboarding, only a subset of this property is returned for accounts where `controller.requirement_collection` is `zoneless`, which includes Express accounts.
 * @property \Zoneless\ZonelessObject $login_links
 * @property null|\Zoneless\ZonelessObject $managed Managed-hosting metadata, set by the instance operator (operator mode only). When `disabled` is true, all API access for the platform and its connected accounts is rejected.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property bool $payouts_enabled Whether the funds in this account can be paid out.
 * @property string $platform_account The platform account that owns this account. For connected accounts, this is the platform's account ID. For platform accounts, this is self-referential (equals the account's own `id`).
 * @property null|\Zoneless\ZonelessObject $requirements Details about the requirements for the account, including what information needs to be collected, verified, or reviewed, and by when. After a requirement is collected, verified, or reviewed, it is considered resolved. Most requirements can be addressed programmatically, however, some must be completed through a form or challenge using the Zoneless Interface.
 * @property null|\Zoneless\ZonelessObject $settings Options for customizing how the account functions within Zoneless.
 * @property null|\Zoneless\ZonelessObject $tos_acceptance Details on the acceptance of the Zoneless Services Agreement by the account representative.
 * @property string $type The Zoneless account type. For most platforms, `express` is recommended.
 */
class Account extends ApiResource
{
    public const OBJECT_NAME = 'account';
}
