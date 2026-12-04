<?php

namespace Zoneless\Tests;

use Zoneless\Exception\ApiConnectionException;
use Zoneless\HttpClient\ClientInterface;

/**
 * Stands in for the network: keeps the requests it is given and answers them
 * with the responses queued for it, or with an empty list.
 */
class FakeHttpClient implements ClientInterface
{
    public const EMPTY_LIST = '{"object":"list","url":"/v1/customers","has_more":false,"data":[]}';

    /** @var array<int, array{method: string, url: string, path: string, query: array<string, mixed>, headers: array<string, string>, body: mixed}> */
    public $requests = [];

    /** @var array<int, null|array{0: string, 1: int, 2: array<string, string>}> */
    private $responses = [];

    /**
     * @param array<string, mixed>|string $body
     * @param int $status
     * @param array<string, string> $headers
     */
    public function respond($body, $status = 200, $headers = [])
    {
        $this->responses[] = [\is_string($body) ? $body : \json_encode($body), $status, $headers];
    }

    /**
     * Makes the next request fail as one does that never reaches the API.
     */
    public function failToConnect()
    {
        $this->responses[] = null;
    }

    public function request($method, $absUrl, $headers, $body)
    {
        $query = [];
        \parse_str((string) \parse_url($absUrl, \PHP_URL_QUERY), $query);
        $this->requests[] = [
            'method' => $method,
            'url' => $absUrl,
            'path' => \parse_url($absUrl, \PHP_URL_PATH),
            'query' => $query,
            'headers' => $headers,
            'body' => null === $body ? null : \json_decode($body, true),
        ];

        if ([] !== $this->responses && null === $this->responses[0]) {
            \array_shift($this->responses);

            throw ApiConnectionException::factory('Could not connect to the Zoneless API.');
        }

        return \array_shift($this->responses) ?? [self::EMPTY_LIST, 200, []];
    }

    /**
     * @return array{method: string, url: string, path: string, query: array<string, mixed>, headers: array<string, string>, body: mixed}
     */
    public function last()
    {
        return $this->requests[\count($this->requests) - 1];
    }
}
