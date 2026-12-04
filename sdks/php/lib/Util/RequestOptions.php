<?php

namespace Zoneless\Util;

use Zoneless\Exception\InvalidArgumentException;

/**
 * The options of one request: the last argument of every method.
 *
 * @phpstan-type RequestOptionsArray array{api_key?: string, idempotency_key?: string, zoneless_account?: null|string, stripe_account?: null|string, max_network_retries?: null|int, api_base?: string, headers?: array<string, string>}
 *
 * @psalm-type RequestOptionsArray = array{api_key?: string, idempotency_key?: string, zoneless_account?: null|string, stripe_account?: null|string, max_network_retries?: null|int, api_base?: string, headers?: array<string, string>}
 */
class RequestOptions
{
    /** The headers an object keeps for the requests made from it later. */
    public const HEADERS_TO_PERSIST = ['Zoneless-Account'];

    /** @var array<string, string> */
    public $headers;

    /** @var null|string */
    public $apiKey;

    /** @var null|string */
    public $apiBase;

    /** @var null|int */
    public $maxNetworkRetries;

    /**
     * @param null|string $key
     * @param array<string, string> $headers
     * @param null|string $base
     * @param null|int $maxNetworkRetries
     */
    public function __construct($key = null, $headers = [], $base = null, $maxNetworkRetries = null)
    {
        $this->apiKey = $key;
        $this->headers = $headers;
        $this->apiBase = $base;
        $this->maxNetworkRetries = $maxNetworkRetries;
    }

    /**
     * @return array<string, mixed>
     */
    public function __debugInfo()
    {
        return [
            'apiKey' => self::redactApiKey($this->apiKey),
            'headers' => $this->headers,
            'apiBase' => $this->apiBase,
            'maxNetworkRetries' => $this->maxNetworkRetries,
        ];
    }

    /**
     * These options with others laid over them.
     *
     * @param null|array<string, mixed>|self|string $options
     * @param bool $strict when true, a string or an unknown key is refused
     *
     * @return self
     */
    public function merge($options, $strict = false)
    {
        $other = self::parse($options, $strict);
        $other->apiKey = $other->apiKey ?? $this->apiKey;
        $other->apiBase = $other->apiBase ?? $this->apiBase;
        $other->maxNetworkRetries = $other->maxNetworkRetries ?? $this->maxNetworkRetries;
        $other->headers = \array_merge($this->headers, $other->headers);

        return $other;
    }

    /**
     * Drops the headers that belong to one request, such as its idempotency key.
     */
    public function discardNonPersistentHeaders()
    {
        $this->headers = \array_intersect_key($this->headers, \array_flip(self::HEADERS_TO_PERSIST));
    }

    /**
     * @param null|array<string, mixed>|self|string $options
     * @param bool $strict when true, a string or an unknown key is refused
     *
     * @return self
     */
    public static function parse($options, $strict = false)
    {
        if ($options instanceof self) {
            return clone $options;
        }

        if (null === $options) {
            return new self();
        }

        if (\is_string($options)) {
            if ($strict) {
                throw new InvalidArgumentException('Do not pass a string for request options. If you want to set the API key, pass an array like ["api_key" => <apiKey>] instead.');
            }

            return new self($options);
        }

        if (!\is_array($options)) {
            throw new InvalidArgumentException('The options of a request must be an array, such as ["idempotency_key" => <key>].');
        }

        $headers = [];
        if (\array_key_exists('idempotency_key', $options)) {
            $headers['Idempotency-Key'] = $options['idempotency_key'];
        }
        // `stripe_account` is the name Stripe's SDK gives `zoneless_account`.
        foreach (['stripe_account', 'zoneless_account'] as $name) {
            if (\array_key_exists($name, $options)) {
                // An empty value leaves out the account of the client.
                $headers['Zoneless-Account'] = $options[$name] ?? '';
            }
        }
        $headers = \array_merge($headers, $options['headers'] ?? []);

        $unknown = \array_diff(\array_keys($options), ['api_key', 'api_base', 'idempotency_key', 'stripe_account', 'zoneless_account', 'max_network_retries', 'headers']);
        if ($strict && !empty($unknown)) {
            throw new InvalidArgumentException('Got unexpected keys in options array: ' . \implode(', ', $unknown));
        }

        return new self($options['api_key'] ?? null, $headers, $options['api_base'] ?? null, $options['max_network_retries'] ?? null);
    }

    /**
     * @param null|string $apiKey
     *
     * @return string the key with all but its last four characters hidden
     */
    public static function redactApiKey($apiKey)
    {
        if (null === $apiKey) {
            return '';
        }

        $pieces = \explode('_', $apiKey);
        $last = \array_pop($pieces);
        $pieces[] = \strlen($last) > 4
            ? \str_repeat('*', \strlen($last) - 4) . \substr($last, -4)
            : $last;

        return \implode('_', $pieces);
    }
}
