<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class AccountService extends AbstractService
{
    /**
     * Returns a list of accounts connected to your platform. This endpoint
     * requires a platform API key.
     *
     * @see https://docs.zoneless.com/accounts/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Account>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/accounts', $params, $opts);
    }

    /**
     * Returns a list of external wallets for a given connected account. The
     * wallets are returned in sorted order, with the most recently created
     * wallets appearing first.
     *
     * @see https://docs.zoneless.com/external-wallets/list
     *
     * @param string $parentId
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\ExternalWallet>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function allExternalAccounts($parentId, $params = null, $opts = null)
    {
        return $this->requestCollection('get', $this->buildPath('/v1/accounts/%s/external_accounts', $parentId), $params, $opts);
    }

    /**
     * Returns a list of people associated with the account's legal entity. The
     * people are returned sorted by creation date, with the most recent people
     * appearing first.
     *
     * @see https://docs.zoneless.com/persons/list
     *
     * @param string $parentId
     * @param null|array{ending_before?: string, expand?: string[], limit?: int, relationship?: array{authorizer?: bool, director?: bool, executive?: bool, legal_guardian?: bool, owner?: bool, representative?: bool}, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Person>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function allPersons($parentId, $params = null, $opts = null)
    {
        return $this->requestCollection('get', $this->buildPath('/v1/accounts/%s/persons', $parentId), $params, $opts);
    }

    /**
     * Creates a connected account for one of your users. For most use cases you
     * only need to provide `country` and `email`; the onboarding flow collects
     * the rest.
     *
     * @see https://docs.zoneless.com/accounts/create
     *
     * @param null|array{business_profile?: array{mcc?: null|string, name?: null|string, product_description?: null|string, support_email?: null|string, support_phone?: null|string, support_url?: null|string, url?: null|string}, business_type?: string, capabilities?: array{transfers?: array{requested?: bool}, usdc_payouts?: array{requested?: bool}}, controller?: array{fees?: array{payer?: string}, losses?: array{payments?: string}, requirement_collection?: string, zoneless_dashboard?: array{type: string}}, country?: string, default_currency?: string, email?: null|string, expand?: string[], metadata?: null|array<string, null|string>, settings?: array{branding?: array{icon?: null|string, logo?: null|string, primary_color?: null|string, secondary_color?: null|string}, dashboard?: array{display_name?: null|string, timezone?: null|string}, identity?: null|array{didit?: null|array{api_key?: null|string, kyb_workflow_id?: null|string, webhook_secret?: null|string, workflow_id?: null|string}, provider?: null|string, rules?: null|array{country_thresholds?: null|array{countries: string[], payout_volume_threshold_cents: int}[], payout_volume_threshold_cents?: null|int}}, payouts?: array{debit_negative_balances?: bool, schedule?: array{delay_days?: int|string, interval?: string, monthly_anchor?: int, weekly_anchor?: string}, statement_descriptor?: null|string}, privacy_url?: null|string, terms_url?: null|string}, tos_acceptance?: array{date?: int, ip?: string, service_agreement?: string, user_agent?: string}, type?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/accounts', $params, $opts);
    }

    /**
     * Creates a new external wallet for a connected account. The wallet address
     * is screened against sanctions lists before being added. The wallet
     * becomes the default for USDC payouts if it's the first one added.
     *
     * @see https://docs.zoneless.com/external-wallets/create
     *
     * @param string $parentId
     * @param null|array{account_holder_name?: null|string, account_holder_type?: null|string, currency?: string, default_for_currency?: null|bool, expand?: string[], metadata?: null|array<string, null|string>, network?: string, wallet_address: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\ExternalWallet
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function createExternalAccount($parentId, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/external_accounts', $parentId), $params, $opts);
    }

    /**
     * Creates a login link for a connected account to access the Express
     * Dashboard. Login links are single-use and expire after 5 minutes.
     *
     * You can only create login links for accounts that use the Express
     * Dashboard and are connected to your platform.
     *
     * @see https://docs.zoneless.com/login-links/create
     *
     * @param string $parentId
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\LoginLink
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function createLoginLink($parentId, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/login_links', $parentId), $params, $opts);
    }

    /**
     * Creates a new person associated with an account. Persons represent the
     * owners, directors, executives, or representatives of a business. All
     * parameters are optional, so you can create a minimal person and update it
     * later.
     *
     * @see https://docs.zoneless.com/persons/create
     *
     * @param string $parentId
     * @param null|array{address?: array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, dob?: null|array{day: null|int, month: null|int, year: null|int}, email?: null|string, expand?: string[], first_name?: null|string, id_number?: string, last_name?: null|string, metadata?: null|array<string, null|string>, phone?: null|string, relationship?: array{authorizer?: null|bool, director?: null|bool, executive?: null|bool, legal_guardian?: null|bool, owner?: null|bool, percent_ownership?: null|float, representative?: null|bool, title?: null|string}, ssn_last_4?: string, verification?: array{additional_document?: array{back?: string, front?: string}, document?: array{back?: string, front?: string}}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Person
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function createPerson($parentId, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/persons', $parentId), $params, $opts);
    }

    /**
     * Deletes a connected account that you manage.
     *
     * @see https://docs.zoneless.com/accounts/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/accounts/%s', $id), $params, $opts);
    }

    /**
     * Deletes an external wallet from a connected account. Once deleted, the
     * wallet can no longer receive payouts. You cannot delete a wallet that is
     * the default for its currency while it is the only wallet for that
     * currency.
     *
     * @see https://docs.zoneless.com/external-wallets/delete
     *
     * @param string $parentId
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\ExternalWallet
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function deleteExternalAccount($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/accounts/%s/external_accounts/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Deletes an existing person's relationship to the account's legal entity.
     *
     * @see https://docs.zoneless.com/persons/delete
     *
     * @param string $parentId
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Person
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function deletePerson($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/accounts/%s/persons/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Rejects an account that you have flagged as suspicious. Only accounts
     * where your platform is liable for negative account balances, which
     * includes Custom and Express accounts, can be rejected, and only after all
     * balances are zero.
     *
     * @see https://docs.zoneless.com/accounts/reject
     *
     * @param string $id
     * @param null|array{expand?: string[], pause_payouts?: bool, reason: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function reject($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/reject', $id), $params, $opts);
    }

    /**
     * Retrieves the details of an account.
     *
     * Without an ID, it does what `retrieveCurrent` does.
     *
     * @see https://docs.zoneless.com/accounts/retrieve
     *
     * @param null|string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id = null, $params = null, $opts = null)
    {
        if (null === $id) {
            return $this->request('get', '/v1/accounts/me', $params, $opts);
        }

        return $this->request('get', $this->buildPath('/v1/accounts/%s', $id), $params, $opts);
    }

    /**
     * Retrieves the account that the API key belongs to.
     *
     * @see https://docs.zoneless.com/accounts/retrieve-current
     *
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieveCurrent($params = null, $opts = null)
    {
        return $this->request('get', '/v1/accounts/me', $params, $opts);
    }

    /**
     * Retrieves the details of an existing external wallet.
     *
     * @see https://docs.zoneless.com/external-wallets/retrieve
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\ExternalWallet
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieveExternalAccount($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/accounts/%s/external_accounts/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Retrieves an existing person.
     *
     * @see https://docs.zoneless.com/persons/retrieve
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Person
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrievePerson($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/accounts/%s/persons/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Unrejects an account that your platform rejected before. Payments and
     * payouts are enabled again only if nothing else restricts them: one that
     * you paused apart from the rejection stays paused.
     *
     * @see https://docs.zoneless.com/accounts/unreject
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function unreject($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/unreject', $id), $params, $opts);
    }

    /**
     * Updates a connected account by setting the values of the parameters
     * passed. Any parameters not provided are left unchanged.
     *
     * @see https://docs.zoneless.com/accounts/update
     *
     * @param string $id
     * @param null|array{business_profile?: array{mcc?: null|string, name?: null|string, product_description?: null|string, support_email?: null|string, support_phone?: null|string, support_url?: null|string, url?: null|string}, business_type?: string, capabilities?: array{transfers?: array{requested?: bool}, usdc_payouts?: array{requested?: bool}}, default_currency?: string, email?: null|string, expand?: string[], metadata?: null|array<string, null|string>, settings?: array{branding?: array{icon?: null|string, logo?: null|string, primary_color?: null|string, secondary_color?: null|string}, dashboard?: array{display_name?: null|string, timezone?: null|string}, identity?: null|array{didit?: null|array{api_key?: null|string, kyb_workflow_id?: null|string, webhook_secret?: null|string, workflow_id?: null|string}, provider?: null|string, rules?: null|array{country_thresholds?: null|array{countries: string[], payout_volume_threshold_cents: int}[], payout_volume_threshold_cents?: null|int}}, payouts?: array{debit_negative_balances?: bool, schedule?: array{delay_days?: int|string, interval?: string, monthly_anchor?: int, weekly_anchor?: string}, statement_descriptor?: null|string}, privacy_url?: null|string, terms_url?: null|string}, tos_acceptance?: array{date?: int, ip?: string, service_agreement?: string, user_agent?: string}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Account
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s', $id), $params, $opts);
    }

    /**
     * Updates the metadata, account holder name, account holder type, and
     * default status of an external wallet. The wallet address cannot be
     * changed; delete the wallet and create a new one instead.
     *
     * @see https://docs.zoneless.com/external-wallets/update
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{account_holder_name?: null|string, account_holder_type?: null|string, default_for_currency?: null|bool, expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\ExternalWallet
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function updateExternalAccount($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/external_accounts/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Updates an existing person. Any parameters not provided are left
     * unchanged.
     *
     * @see https://docs.zoneless.com/persons/update
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{address?: array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, dob?: null|array{day: null|int, month: null|int, year: null|int}, email?: null|string, expand?: string[], first_name?: null|string, id_number?: string, last_name?: null|string, metadata?: null|array<string, null|string>, phone?: null|string, relationship?: array{authorizer?: null|bool, director?: null|bool, executive?: null|bool, legal_guardian?: null|bool, owner?: null|bool, percent_ownership?: null|float, representative?: null|bool, title?: null|string}, ssn_last_4?: string, verification?: array{additional_document?: array{back?: string, front?: string}, document?: array{back?: string, front?: string}}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Person
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function updatePerson($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/accounts/%s/persons/%s', $parentId, $id), $params, $opts);
    }
}
