<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Stripe-compatible LoginLink API response object for Zoneless Connect.
 *
 * Login Links are single-use URLs that take an Express account to the login
 * page for their Zoneless dashboard. A Login Link differs from an Account Link
 * in that it takes the user directly to their Express dashboard for the
 * specified account.
 *
 * This represents the response returned from POST /v1/accounts/:id/login_links.
 * The response is minimal - only the essential fields needed to redirect the
 * user.
 *
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `login_link`.
 * @property string $url The URL for the login link. Redirect the connected account holder to this URL to take them directly to the Express Dashboard.
 */
class LoginLink extends ApiResource
{
    public const OBJECT_NAME = 'login_link';
}
