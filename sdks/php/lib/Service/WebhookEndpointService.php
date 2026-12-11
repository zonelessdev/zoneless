<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class WebhookEndpointService extends AbstractService
{
    /**
     * Returns a list of your webhook endpoints.
     *
     * @see https://docs.zoneless.com/webhook-endpoints/list
     *
     * @param null|array{ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\WebhookEndpoint>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/webhook_endpoints', $params, $opts);
    }

    /**
     * Creates a webhook endpoint. When events matching `enabled_events` occur,
     * a POST request is sent to the endpoint's `url`. The `secret` is only
     * returned in this response; store it securely to verify webhook
     * signatures.
     *
     * @see https://docs.zoneless.com/webhook-endpoints/create
     *
     * @param null|array{api_version?: string, connect?: bool, description?: string, enabled_events: string[], expand?: string[], metadata?: null|array<string, null|string>, url: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\WebhookEndpoint
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/webhook_endpoints', $params, $opts);
    }

    /**
     * Deletes a webhook endpoint. Once deleted, the endpoint no longer receives
     * any events.
     *
     * @see https://docs.zoneless.com/webhook-endpoints/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\WebhookEndpoint
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/webhook_endpoints/%s', $id), $params, $opts);
    }

    /**
     * Retrieves the webhook endpoint with the given ID.
     *
     * @see https://docs.zoneless.com/webhook-endpoints/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\WebhookEndpoint
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/webhook_endpoints/%s', $id), $params, $opts);
    }

    /**
     * Updates the webhook endpoint. You may edit the `url`, the list of
     * `enabled_events`, and the status of your endpoint. At least one parameter
     * must be provided.
     *
     * @see https://docs.zoneless.com/webhook-endpoints/update
     *
     * @param string $id
     * @param null|array{description?: null|string, disabled?: bool, enabled_events?: string[], expand?: string[], metadata?: null|array<string, null|string>, url?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\WebhookEndpoint
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/webhook_endpoints/%s', $id), $params, $opts);
    }
}
