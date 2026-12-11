<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class TopupService extends AbstractService
{
    /**
     * Returns a list of top-ups. The top-ups are returned in sorted order, with
     * the most recently created top-ups appearing first.
     *
     * @see https://docs.zoneless.com/topups/list
     *
     * @param null|array{amount?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Topup>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/topups', $params, $opts);
    }

    /**
     * Cancels a top-up. Only pending top-ups can be canceled.
     *
     * @see https://docs.zoneless.com/topups/cancel
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Topup
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/topups/%s/cancel', $id), $params, $opts);
    }

    /**
     * Checks the Solana blockchain for new incoming USDC deposits to your
     * platform wallet, and creates a top-up for each new deposit found.
     *
     * This is the recommended way to detect live deposits after a user sends
     * funds. The top-ups it creates have status `succeeded`. Simulated test
     * mode does not watch the blockchain; use **Add test USDC** on the
     * dashboard, or `POST /v1/test_helpers/treasury/topups`, instead.
     *
     * @see https://docs.zoneless.com/topups/check-deposits
     *
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\CheckDepositsResponse
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function checkDeposits($params = null, $opts = null)
    {
        return $this->request('post', '/v1/topups/check-deposits', $params, $opts);
    }

    /**
     * Creates a new top-up in `pending` status. Most top-ups are created
     * automatically when the check-deposits endpoint detects incoming USDC
     * transfers to your platform wallet.
     *
     * @see https://docs.zoneless.com/topups/create
     *
     * @param null|array{amount: int, currency: string, description?: null|string, expand?: string[], metadata?: null|array<string, null|string>, source?: string, statement_descriptor?: string, transfer_group?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Topup
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/topups', $params, $opts);
    }

    /**
     * Retrieves the details of a top-up that has previously been created.
     *
     * @see https://docs.zoneless.com/topups/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Topup
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/topups/%s', $id), $params, $opts);
    }

    /**
     * Updates the description and metadata of a top-up. Other top-up details
     * are not editable by design.
     *
     * @see https://docs.zoneless.com/topups/update
     *
     * @param string $id
     * @param null|array{description?: null|string, expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Topup
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/topups/%s', $id), $params, $opts);
    }
}
