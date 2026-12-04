<?php

namespace Zoneless\Tests;

/**
 * What FakeHttpClient is to this library, for Stripe's.
 */
class StripeFakeHttpClient implements \Stripe\HttpClient\ClientInterface
{
    /** @var array<int, array{method: string, path: string, headers: array<string, string>}> */
    public $requests = [];

    /** @var array<int, array{0: string, 1: int, 2: array<string, string>}> */
    private $responses = [];

    /**
     * @param array<string, mixed>|string $body
     * @param int $status
     */
    public function respond($body, $status = 200)
    {
        $this->responses[] = [\is_string($body) ? $body : \json_encode($body), $status, []];
    }

    public function request($method, $absUrl, $headers, $params, $hasFile, $apiMode = 'v1', $maxNetworkRetries = null)
    {
        $named = [];
        foreach ($headers as $header) {
            list($name, $value) = \explode(': ', $header, 2);
            $named[$name] = $value;
        }
        $this->requests[] = [
            'method' => $method,
            'path' => \parse_url($absUrl, \PHP_URL_PATH),
            'headers' => $named,
        ];

        return \array_shift($this->responses) ?? [FakeHttpClient::EMPTY_LIST, 200, []];
    }

    /**
     * @return array{method: string, path: string, headers: array<string, string>}
     */
    public function last()
    {
        return $this->requests[\count($this->requests) - 1];
    }
}
