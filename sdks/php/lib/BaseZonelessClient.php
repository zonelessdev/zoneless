<?php

namespace Zoneless;

use Zoneless\Util\RequestOptions;
use Zoneless\Util\Util;

/**
 * Holds the settings of a client and sends the requests of its services.
 */
class BaseZonelessClient implements ZonelessClientInterface
{
    private const DEFAULT_CONFIG = [
        'api_key' => null,
        'api_base' => null,
        'zoneless_account' => null,
    ];

    /** @var array<string, mixed> */
    private $config;

    /** @var RequestOptions */
    private $defaultOpts;

    /**
     * Configuration settings:
     *
     * - api_key (null|string): the API key the client sends. It can be left out
     *   here and given with each request instead.
     * - api_base (string): the URL of your Zoneless API, such as
     *   `https://api.example.com`.
     * - zoneless_account (null|string): a connected account to make every
     *   request as. `stripe_account` is accepted as another name for it.
     *
     * @param array<string, mixed> $config
     */
    public function __construct($config = [])
    {
        if (!\is_array($config)) {
            throw new Exception\InvalidArgumentException('$config must be an array with the keys api_key and api_base');
        }

        // `stripe_account` is the name Stripe's client gives the setting.
        if (\array_key_exists('stripe_account', $config)) {
            $config += ['zoneless_account' => $config['stripe_account']];
            unset($config['stripe_account']);
        }

        $config = \array_merge(self::DEFAULT_CONFIG, $config);
        $this->validateConfig($config);

        $this->config = $config;
        $this->defaultOpts = RequestOptions::parse([
            'zoneless_account' => $config['zoneless_account'],
        ]);
    }

    public function getApiKey()
    {
        return $this->config['api_key'];
    }

    public function getApiBase()
    {
        return $this->config['api_base'];
    }

    public function getZonelessAccount()
    {
        return $this->config['zoneless_account'];
    }

    public function request($method, $path, $params, $opts)
    {
        $opts = $this->defaultOpts->merge($opts, true);
        $opts->apiBase = $opts->apiBase ?: $this->getApiBase();
        $requestor = new ApiRequestor($this->apiKeyForRequest($opts), $opts->apiBase);
        list($response, $opts->apiKey) = $requestor->request($method, $path, $params, $opts->headers);
        $opts->discardNonPersistentHeaders();

        $obj = Util::convertToZonelessObject($response->json, $opts);
        if (!$obj instanceof ZonelessObject) {
            $obj = new ZonelessObject();
        }
        $obj->setLastResponse($response);

        return $obj;
    }

    public function requestCollection($method, $path, $params, $opts)
    {
        $obj = $this->request($method, $path, $params, $opts);
        if (!$obj instanceof Collection) {
            $received = \get_class($obj);

            throw new Exception\UnexpectedValueException("Expected to receive `Zoneless\\Collection` object from the Zoneless API. Instead received `{$received}`.");
        }
        $obj->setFilters($params);

        return $obj;
    }

    /**
     * @param RequestOptions $opts
     *
     * @return string
     */
    private function apiKeyForRequest($opts)
    {
        $apiKey = $opts->apiKey ?: $this->getApiKey();

        if (null === $apiKey) {
            throw new Exception\AuthenticationException('No API key provided. Set your API key when constructing the ZonelessClient instance, or provide it on a per-request basis using the `api_key` key in the $opts argument.');
        }

        return $apiKey;
    }

    /**
     * @param array<string, mixed> $config
     */
    private function validateConfig($config)
    {
        foreach (['api_key', 'zoneless_account'] as $key) {
            if (null !== $config[$key] && !\is_string($config[$key])) {
                throw new Exception\InvalidArgumentException("{$key} must be null or a string");
            }
        }

        if ('' === $config['api_key']) {
            throw new Exception\InvalidArgumentException('api_key cannot be the empty string');
        }

        if (null !== $config['api_key'] && \preg_match('/\s/', $config['api_key'])) {
            throw new Exception\InvalidArgumentException('api_key cannot contain whitespace');
        }

        if (!\is_string($config['api_base']) || '' === $config['api_base']) {
            throw new Exception\InvalidArgumentException('api_base is required. Pass the URL of your Zoneless API, for example ["api_base" => "https://api.example.com"].');
        }

        $extraConfigKeys = \array_diff(\array_keys($config), \array_keys(self::DEFAULT_CONFIG));
        if (!empty($extraConfigKeys)) {
            throw new Exception\InvalidArgumentException('Found unknown key(s) in configuration array: ' . "'" . \implode("', '", $extraConfigKeys) . "'");
        }
    }
}
