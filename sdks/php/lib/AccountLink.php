<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible AccountLink API response object for Zoneless Connect.
 *
 * Account Links are the means by which a Connect platform grants a connected
 * account permission to access Zoneless-hosted applications, such as Connect
 * Onboarding.
 *
 * This represents the response returned from POST /v1/account_links. The
 * response is minimal - only the essential fields needed to redirect the user.
 *
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property int $expires_at The timestamp at which this account link will expire. Account links expire after 1 hour.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `account_link`.
 * @property string $url The URL for the account link. Redirect the connected account holder to this URL to take them through the onboarding flow.
 */
class AccountLink extends ApiResource
{
    public const OBJECT_NAME = 'account_link';
}
