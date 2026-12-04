<?php

namespace Zoneless;

/**
 * What a service needs of the client it sends its requests through.
 */
interface ZonelessClientInterface
{
    /**
     * @return null|string the API key the client sends
     */
    public function getApiKey();

    /**
     * @return string the URL of the Zoneless API the client calls
     */
    public function getApiBase();

    /**
     * @return null|string the connected account every request is made as
     */
    public function getZonelessAccount();

    /**
     * Sends a request and returns the object the API answers with.
     *
     * @param 'delete'|'get'|'post' $method
     * @param string $path the path of the request, from `/v1`
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return ZonelessObject
     *
     * @throws Exception\ApiErrorException if the request fails
     */
    public function request($method, $path, $params, $opts);

    /**
     * Sends a request the API answers with a list.
     *
     * @param 'get' $method
     * @param string $path the path of the request, from `/v1`
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return Collection<ZonelessObject>
     *
     * @throws Exception\ApiErrorException if the request fails
     */
    public function requestCollection($method, $path, $params, $opts);
}
