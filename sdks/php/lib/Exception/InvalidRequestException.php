<?php

namespace Zoneless\Exception;

/**
 * Thrown when a request has a parameter that is missing or not valid, or names
 * something that does not exist.
 */
class InvalidRequestException extends ApiErrorException
{
    /** @var null|string */
    protected $zonelessParam;

    /**
     * @param null|string $message the message of the error
     * @param null|int $httpStatus the status of the response
     * @param null|string $httpBody the body of the response
     * @param null|array<string, mixed> $jsonBody the body of the response, decoded
     * @param null|array<string, string> $httpHeaders the headers of the response, with their names in lowercase
     * @param null|string $zonelessCode the code the API gave the error
     * @param null|string $zonelessParam the parameter the error is about
     *
     * @return static
     */
    public static function factory(
        $message,
        $httpStatus = null,
        $httpBody = null,
        $jsonBody = null,
        $httpHeaders = null,
        $zonelessCode = null,
        $zonelessParam = null
    ) {
        $instance = parent::factory($message, $httpStatus, $httpBody, $jsonBody, $httpHeaders, $zonelessCode);
        $instance->zonelessParam = $zonelessParam;

        return $instance;
    }

    /**
     * @return null|string the parameter the error is about, if it is about one
     */
    public function getZonelessParam()
    {
        return $this->zonelessParam;
    }

    /**
     * The name Stripe's SDK gives `getZonelessParam()`, kept so that code written for it still runs.
     *
     * @return null|string
     */
    public function getStripeParam()
    {
        return $this->zonelessParam;
    }
}
