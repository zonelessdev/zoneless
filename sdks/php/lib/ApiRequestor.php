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

    /** The first pause between two attempts of a request, in seconds. */
    public const INITIAL_NETWORK_RETRY_DELAY = 0.5;

    /** The longest pause between two attempts of a request, in seconds. */
    public const MAX_NETWORK_RETRY_DELAY = 2.0;

    /** @var null|string */
    private $apiKey;

    /** @var string */
    private $apiBase;

    /** @var null|HttpClient\ClientInterface */
    private static $httpClient;

    /** @var null|callable(float): void */
    private static $sleeper;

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
     * Sets what waits between two attempts of a request, in place of
     * `usleep`. A test sets it so as not to wait.
     *
     * @param null|callable(float): void $sleeper called with the seconds to wait
     */
    public static function setSleeper($sleeper)
    {
        self::$sleeper = $sleeper;
    }

    /**
     * @param 'delete'|'get'|'post' $method
     * @param string $path
     * @param null|array<string, mixed> $params
     * @param null|array<string, string> $headers
     * @param null|int $maxNetworkRetries how many times to send the request again if it fails
     *
     * @return array{0: ApiResponse, 1: null|string} the response, and the API key it was requested with
     *
     * @throws Exception\ApiErrorException
     */
    public function request($method, $path, $params = null, $headers = null, $maxNetworkRetries = null)
    {
        $maxNetworkRetries = (int) $maxNetworkRetries;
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

        $headers = $headers ?: [];
        // Every attempt of a POST carries one key, so that a request which
        // did reach the API is not carried out again by its retry.
        if ('post' === $method && $maxNetworkRetries > 0) {
            $headers += ['Idempotency-Key' => self::uuid()];
        }

        list($rbody, $rcode, $rheaders) = self::requestWithRetries(
            $method,
            $absUrl,
            $this->headers($headers),
            $body,
            $maxNetworkRetries
        );
        $json = $this->interpretResponse($rbody, $rcode, $rheaders);

        return [new ApiResponse($rbody, $rcode, $rheaders, $json), $this->apiKey];
    }

    /**
     * Sends the request, and sends it again if it fails in a way that another
     * attempt may mend: no response, a conflict with a request still running
     * under the same idempotency key, or an error on the API's side.
     *
     * @param 'delete'|'get'|'post' $method
     * @param string $absUrl
     * @param array<string, string> $headers
     * @param null|string $body
     * @param int $maxNetworkRetries
     *
     * @return array{0: string, 1: int, 2: array<string, string>}
     *
     * @throws Exception\ApiConnectionException
     */
    private static function requestWithRetries($method, $absUrl, $headers, $body, $maxNetworkRetries)
    {
        for ($numRetries = 0; ; ++$numRetries) {
            $response = $error = null;

            try {
                $response = self::httpClient()->request($method, $absUrl, $headers, $body);
            } catch (Exception\ApiConnectionException $error) {
            }

            $isRetried = $numRetries < $maxNetworkRetries
                && (null === $response || 409 === $response[1] || $response[1] >= 500);
            if (null !== $response && !$isRetried) {
                return $response;
            }
            if (!$isRetried) {
                throw $numRetries > 0
                    ? Exception\ApiConnectionException::factory("{$error->getMessage()}\n\nRequest was retried {$numRetries} times.")
                    : $error;
            }

            self::sleep(self::sleepTime($numRetries + 1));
        }
    }

    /**
     * How long to wait before a retry, in seconds: twice as long each time up
     * to a limit, less a random part of up to half.
     *
     * @param int $numRetries which retry this is, from 1
     *
     * @return float
     */
    private static function sleepTime($numRetries)
    {
        $sleepSeconds = \min(self::INITIAL_NETWORK_RETRY_DELAY * 2 ** ($numRetries - 1), self::MAX_NETWORK_RETRY_DELAY);

        return \max(self::INITIAL_NETWORK_RETRY_DELAY, $sleepSeconds * 0.5 * (1 + \mt_rand() / \mt_getrandmax()));
    }

    /**
     * @param float $seconds
     */
    private static function sleep($seconds)
    {
        if (null !== self::$sleeper) {
            (self::$sleeper)($seconds);
        } else {
            \usleep((int) ($seconds * 1000000));
        }
    }

    /**
     * @return string a random version 4 UUID
     */
    private static function uuid()
    {
        $bytes = \random_bytes(16);
        $bytes[6] = \chr(\ord($bytes[6]) & 0x0F | 0x40);
        $bytes[8] = \chr(\ord($bytes[8]) & 0x3F | 0x80);

        return \vsprintf('%s%s-%s-%s-%s-%s%s%s', \str_split(\bin2hex($bytes), 4));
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
