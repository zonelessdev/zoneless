<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class RefundService extends AbstractService
{
    use RefundServiceTrait;

    /**
     * Returns a list of your refunds, the newest first. A charge also holds its
     * 10 newest refunds in its `refunds` property.
     *
     * @see https://docs.zoneless.com/refunds/list
     *
     * @param null|array{charge?: string, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, payment_intent?: string, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Refund>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/refunds', $params, $opts);
    }

    /**
     * Sends the signed transaction of a batch of refunds to the Solana network,
     * and waits for it to be confirmed. The transaction must make the transfers
     * it was built with. Otherwise the request is refused, and the refunds
     * still wait to be signed.
     *
     * @see https://docs.zoneless.com/refunds/broadcast
     *
     * @param null|array{refunds: string[], signed_transaction: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\RefundBatchBroadcastResponse
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function broadcast($params = null, $opts = null)
    {
        return $this->request('post', '/v1/refunds/broadcast', $params, $opts);
    }

    /**
     * Builds the unsigned transaction that sends up to 10 refunds from your
     * platform wallet to the wallets that paid. Each refund must have the
     * status `requires_action`.
     *
     * @see https://docs.zoneless.com/refunds/build
     *
     * @param null|array{refunds: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\RefundBatchBuildResponse
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function build($params = null, $opts = null)
    {
        return $this->request('post', '/v1/refunds/build', $params, $opts);
    }

    /**
     * Cancels a refund that has the status `requires_action`, and puts its
     * amount back on your available balance. A refund that has been sent cannot
     * be canceled.
     *
     * @see https://docs.zoneless.com/refunds/cancel
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Refund
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/refunds/%s/cancel', $id), $params, $opts);
    }

    /**
     * Refunds a payment that has succeeded, named by its charge or its
     * PaymentIntent. Give an `amount` to refund part of it. You can do so more
     * than once, until the whole payment has been refunded.
     *
     * The refund goes to the wallet that paid.
     *
     * @see https://docs.zoneless.com/refunds/create
     *
     * @param null|array{amount?: int, charge?: string, expand?: string[], metadata?: null|array<string, null|string>, payment_intent?: string, reason?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Refund
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/refunds', $params, $opts);
    }

    /**
     * Retrieves the details of an existing refund.
     *
     * @see https://docs.zoneless.com/refunds/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Refund
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/refunds/%s', $id), $params, $opts);
    }

    /**
     * Updates the `metadata` of a refund. Nothing else of a refund can be
     * changed.
     *
     * @see https://docs.zoneless.com/refunds/update
     *
     * @param string $id
     * @param null|array{expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Refund
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/refunds/%s', $id), $params, $opts);
    }
}
