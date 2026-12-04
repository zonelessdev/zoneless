<?php

namespace Zoneless;

use Zoneless\Util\QueryArrays;
use Zoneless\Util\Util;

/**
 * Builds a request, sends it, and turns the response into data or an error.
 */
class ApiRequestor
{
    /** The classes of the errors the API tells apart by status. */
    private const ERRORS_BY_STATUS = [
        401 => Exception\AuthenticationException::class,
        403 => Exception\PermissionException::class,
        429 => Exception\RateLimitException::class,
    ];

    /** The classes of the errors the API tells apart by type. */
    private const ERRORS_BY_TYPE = [
        'invalid_request_error' => Exception\InvalidRequestException::class,
        'validation_error' => Exception\InvalidRequestException::class,
        'idempotency_error' => Exception\IdempotencyException::class,
    ];

    /** @var null|string */
    private $apiKey;

    /** @var string */
    private $apiBase;

    /** @var null|HttpClient\ClientInterface */
    private static $httpClient;

    /**
     * @param null|string $apiKey
     * @param string $apiBase
     */
    public function __construct($apiKey, $apiBase)
    {
        $this->apiKey = $apiKey;
        $this->apiBase = $apiBase;
    }

    /**
     * Sets the client every request is sent with, in place of cURL.
     *
     * @param null|HttpClient\ClientInterface $client
     */
    public static function setHttpClient($client)
    {
        self::$httpClient = $client;
    }

    /**
     * @param 'delete'|'get'|'post' $method
     * @param string $path
     * @param null|array<string, mixed> $params
     * @param null|array<string, string> $headers
     *
     * @return array{0: ApiResponse, 1: null|string} the response, and the API key it was requested with
     *
     * @throws Exception\ApiErrorException
     */
    public function request($method, $path, $params = null, $headers = null)
    {
        $params = $params ?: [];
        if (!\is_array($params)) {
            throw new Exception\InvalidArgumentException('The parameters of a request must be an array. (HINT: an ID goes before the parameters, as in `retrieve("cus_z_123", [])`.)');
        }

        $absUrl = \rtrim($this->apiBase, '/') . $path;
        $body = null;
        if ('get' === $method) {
            $query = Util::encodeParameters($params, QueryArrays::BRACKETED[$path] ?? []);
            $absUrl .= '' === $query ? '' : "?{$query}";
        } elseif ([] !== $params) {
            $body = \json_encode($params, \JSON_THROW_ON_ERROR);
        }

        list($rbody, $rcode, $rheaders) = self::httpClient()->request(
            $method,
            $absUrl,
            $this->headers($headers ?: []),
            $body
        );
        $json = $this->interpretResponse($rbody, $rcode, $rheaders);

        return [new ApiResponse($rbody, $rcode, $rheaders, $json), $this->apiKey];
    }

    /**
     * @param array<string, string> $headers the headers of this request alone
     *
     * @return array<string, string>
     */
    private function headers($headers)
    {
        $headers = \array_merge([
            'x-api-key' => $this->apiKey,
            'Content-Type' => 'application/json',
            'User-Agent' => 'Zoneless/v1 PhpBindings/' . Zoneless::VERSION,
        ], $headers);

        // An empty value is how a request leaves out a header of its client.
        return \array_filter($headers, static function ($value) {
            return null !== $value && '' !== $value;
        });
    }

    /**
     * @param string $rbody
     * @param int $rcode
     * @param array<string, string> $rheaders
     *
     * @return array<string, mixed>
     *
     * @throws Exception\ApiErrorException
     * @throws Exception\UnexpectedValueException
     */
    private function interpretResponse($rbody, $rcode, $rheaders)
    {
        $resp = \json_decode($rbody, true);
        if (null === $resp && \JSON_ERROR_NONE !== \json_last_error()) {
            throw new Exception\UnexpectedValueException("Invalid response body from API: {$rbody} (HTTP response code was {$rcode})", \json_last_error());
        }

        if ($rcode < 200 || $rcode >= 300) {
            throw self::errorFor($rbody, $rcode, $rheaders, $resp);
        }

        return $resp;
    }

    /**
     * The error for a response, chosen by its status and then by its type.
     *
     * @param string $rbody
     * @param int $rcode
     * @param array<string, string> $rheaders
     * @param mixed $resp
     *
     * @return Exception\ApiErrorException|Exception\UnexpectedValueException
     */
    private static function errorFor($rbody, $rcode, $rheaders, $resp)
    {
        if (!\is_array($resp) || !isset($resp['error']) || !\is_array($resp['error'])) {
            return new Exception\UnexpectedValueException("Invalid response object from API: {$rbody} (HTTP response code was {$rcode})");
        }

        $error = $resp['error'];
        $class = self::ERRORS_BY_STATUS[$rcode]
            ?? self::ERRORS_BY_TYPE[$error['type'] ?? '']
            ?? (\in_array($rcode, [400, 404], true)
                ? Exception\InvalidRequestException::class
                : Exception\UnknownApiErrorException::class);

        return $class::factory(
            $error['message'] ?? null,
            $rcode,
            $rbody,
            $resp,
            $rheaders,
            $error['code'] ?? null,
            $error['param'] ?? null
        );
    }

    /**
     * @return HttpClient\ClientInterface
     */
    private static function httpClient()
    {
        if (null === self::$httpClient) {
            self::$httpClient = HttpClient\CurlClient::instance();
        }

        return self::$httpClient;
    }
}
