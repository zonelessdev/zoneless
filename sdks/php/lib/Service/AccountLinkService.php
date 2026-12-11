<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class AccountLinkService extends AbstractService
{
    /**
     * Creates an AccountLink object that includes a single-use URL that the
     * platform can redirect their user to in order to take them through the
     * onboarding flow. Account links expire after 1 hour.
     *
     * @see https://docs.zoneless.com/account-links/create
     *
     * @param null|array{account: string, expand?: string[], refresh_url?: string, return_url?: string, type: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\AccountLink
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/account_links', $params, $opts);
    }
}
