<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class TransferService extends AbstractService
{
    /**
     * Returns a list of existing transfers sent to connected accounts. The
     * transfers are returned in sorted order, with the most recently created
     * transfers appearing first.
     *
     * @see https://docs.zoneless.com/transfers/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, destination?: string, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, transfer_group?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Transfer>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/transfers', $params, $opts);
    }

    /**
     * Returns a list of the reversals of a transfer, the newest first. The
     * transfer holds the 10 newest in its `reversals` property. Use this
     * endpoint to page through the rest.
     *
     * @see https://docs.zoneless.com/transfer-reversals/list
     *
     * @param string $parentId
     * @param null|array{ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\TransferReversal>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function allReversals($parentId, $params = null, $opts = null)
    {
        return $this->requestCollection('get', $this->buildPath('/v1/transfers/%s/reversals', $parentId), $params, $opts);
    }

    /**
     * Sends funds from your platform account to a connected account. Your
     * platform balance must have sufficient funds to cover the transfer amount,
     * or you receive an "Insufficient Funds" error.
     *
     * @see https://docs.zoneless.com/transfers/create
     *
     * @param null|array{amount: int, currency: string, description?: null|string, destination: string, expand?: string[], metadata?: null|array<string, null|string>, source_transaction?: string, source_type?: string, transfer_group?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Transfer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/transfers', $params, $opts);
    }

    /**
     * Reverses a transfer. Give an `amount` to reverse part of it. You can do
     * so more than once, until the whole transfer has been reversed.
     *
     * The amount is added to your available balance and taken off the connected
     * account's.
     *
     * @see https://docs.zoneless.com/transfer-reversals/create
     *
     * @param string $parentId
     * @param null|array{amount?: int, expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TransferReversal
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function createReversal($parentId, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/transfers/%s/reversals', $parentId), $params, $opts);
    }

    /**
     * Retrieves the details of an existing transfer. Supply the unique transfer
     * ID from either a transfer creation request or the transfer list.
     *
     * @see https://docs.zoneless.com/transfers/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Transfer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/transfers/%s', $id), $params, $opts);
    }

    /**
     * Retrieves a reversal of a transfer. The transfer itself holds its 10
     * newest.
     *
     * @see https://docs.zoneless.com/transfer-reversals/retrieve
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TransferReversal
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieveReversal($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/transfers/%s/reversals/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Updates the specified transfer by setting the values of the parameters
     * passed. Only `description` and `metadata` can be updated after a transfer
     * is created.
     *
     * @see https://docs.zoneless.com/transfers/update
     *
     * @param string $id
     * @param null|array{description?: null|string, expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Transfer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/transfers/%s', $id), $params, $opts);
    }

    /**
     * Updates the `metadata` of a reversal. Nothing else of a reversal can be
     * changed.
     *
     * @see https://docs.zoneless.com/transfer-reversals/update
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TransferReversal
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function updateReversal($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/transfers/%s/reversals/%s', $parentId, $id), $params, $opts);
    }
}
