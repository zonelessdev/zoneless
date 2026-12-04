<?php

namespace Zoneless\HttpClient;

/**
 * Sends one HTTP request. Implement it to send requests with something other
 * than cURL, and set it with `\Zoneless\ApiRequestor::setHttpClient()`.
 */
interface ClientInterface
{
    /**
     * @param 'delete'|'get'|'post' $method
     * @param string $absUrl the URL of the request, with its query
     * @param array<string, string> $headers
     * @param null|string $body the JSON body of the request, if it has one
     *
     * @return array{0: string, 1: int, 2: array<string, string>} the body, the status, and the headers with their names in lowercase
     *
     * @throws \Zoneless\Exception\ApiConnectionException if no response arrives
     */
    public function request($method, $absUrl, $headers, $body);
}
