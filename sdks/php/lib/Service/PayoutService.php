<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class PayoutService extends AbstractService
{
    use PayoutServiceTrait;

    /**
     * Returns a list of existing payouts sent to connected account wallets. The
     * payouts are returned in sorted order, with the most recently created
     * payouts appearing first.
     *
     * @see https://docs.zoneless.com/payouts/list
     *
     * @param null|array{arrival_date?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, destination?: string, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Payout>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/payouts', $params, $opts);
    }

    /**
     * Broadcasts a signed batch payout transaction to the Solana network, once
     * it is checked to pay each payout and nobody else, and updates all
     * included payouts to `paid` or `failed`. The transaction must be the
     * signed form of the one returned by the build endpoint.
     *
     * @see https://docs.zoneless.com/payouts/broadcast
     *
     * @param null|array{blockhash?: string, last_valid_block_height?: int, payouts: string[], signed_transaction: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PayoutBatchBroadcastResponse
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function broadcast($params = null, $opts = null)
    {
        return $this->request('post', '/v1/payouts/broadcast', $params, $opts);
    }

    /**
     * Builds an unsigned batch payout transaction for multiple pending payouts.
     * This enables self-custodial payouts: sign the returned Solana transaction
     * locally with your platform's wallet, then submit it with the broadcast
     * endpoint.
     *
     * @see https://docs.zoneless.com/payouts/build
     *
     * @param null|array{payouts: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PayoutBatchBuildResponse
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function build($params = null, $opts = null)
    {
        return $this->request('post', '/v1/payouts/build', $params, $opts);
    }

    /**
     * Cancels a previously created payout if its status is `pending`, and
     * returns the funds to the connected account's available balance. Payouts
     * that have already been sent to the blockchain cannot be canceled.
     *
     * @see https://docs.zoneless.com/payouts/cancel
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Payout
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/payouts/%s/cancel', $id), $params, $opts);
    }

    /**
     * Sends funds from a connected account's balance to their Solana wallet.
     * The connected account's balance must cover the payout amount, or you
     * receive an "Insufficient Funds" error.
     *
     * @see https://docs.zoneless.com/payouts/create
     *
     * @param null|array{amount: int, currency?: string, description?: null|string, destination?: string, expand?: string[], metadata?: null|array<string, null|string>, method?: string, statement_descriptor?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Payout
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/payouts', $params, $opts);
    }

    /**
     * Retrieves the details of an existing payout. Supply the unique payout ID
     * from either a payout creation request or the payout list.
     *
     * @see https://docs.zoneless.com/payouts/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Payout
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/payouts/%s', $id), $params, $opts);
    }

    /**
     * Updates the specified payout. This request only accepts `metadata`.
     *
     * @see https://docs.zoneless.com/payouts/update
     *
     * @param string $id
     * @param null|array{expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Payout
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/payouts/%s', $id), $params, $opts);
    }
}
