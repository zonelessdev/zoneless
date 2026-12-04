<?php

namespace Zoneless\HttpClient;

use Zoneless\Exception\ApiConnectionException;

/**
 * Sends requests with PHP's cURL extension.
 */
class CurlClient implements ClientInterface
{
    public const DEFAULT_TIMEOUT = 80;

    public const DEFAULT_CONNECT_TIMEOUT = 30;

    /** @var null|self */
    private static $instance;

    /** @var int */
    private $timeout = self::DEFAULT_TIMEOUT;

    /** @var int */
    private $connectTimeout = self::DEFAULT_CONNECT_TIMEOUT;

    /**
     * @return self
     */
    public static function instance()
    {
        if (null === self::$instance) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    /**
     * @param int $seconds how long a request may take
     *
     * @return $this
     */
    public function setTimeout($seconds)
    {
        $this->timeout = (int) \max($seconds, 0);

        return $this;
    }

    /**
     * @param int $seconds how long connecting may take
     *
     * @return $this
     */
    public function setConnectTimeout($seconds)
    {
        $this->connectTimeout = (int) \max($seconds, 0);

        return $this;
    }

    /**
     * @return int
     */
    public function getTimeout()
    {
        return $this->timeout;
    }

    /**
     * @return int
     */
    public function getConnectTimeout()
    {
        return $this->connectTimeout;
    }

    public function request($method, $absUrl, $headers, $body)
    {
        $rheaders = [];
        $options = [
            \CURLOPT_URL => $absUrl,
            \CURLOPT_CUSTOMREQUEST => \strtoupper($method),
            \CURLOPT_RETURNTRANSFER => true,
            \CURLOPT_CONNECTTIMEOUT => $this->connectTimeout,
            \CURLOPT_TIMEOUT => $this->timeout,
            \CURLOPT_HTTPHEADER => \array_map(
                static function ($name, $value) {
                    return "{$name}: {$value}";
                },
                \array_keys($headers),
                $headers
            ),
            \CURLOPT_HEADERFUNCTION => static function ($curl, $line) use (&$rheaders) {
                if (false !== \strpos($line, ':')) {
                    list($name, $value) = \explode(':', \trim($line), 2);
                    $rheaders[\strtolower(\trim($name))] = \trim($value);
                }

                return \strlen($line);
            },
        ];
        if (null !== $body) {
            $options[\CURLOPT_POSTFIELDS] = $body;
        }

        $curl = \curl_init();
        \curl_setopt_array($curl, $options);
        $rbody = \curl_exec($curl);

        if (false === $rbody) {
            $message = \curl_error($curl);
            $errno = \curl_errno($curl);

            throw ApiConnectionException::factory("Could not connect to the Zoneless API at {$absUrl}: {$message} (cURL error {$errno}).");
        }

        return [$rbody, \curl_getinfo($curl, \CURLINFO_HTTP_CODE), $rheaders];
    }
}
