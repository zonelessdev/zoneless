<?php

namespace Zoneless\Exception;

/**
 * The exception every failed request throws, as one of its subclasses.
 */
abstract class ApiErrorException extends \Exception implements ExceptionInterface
{
    /** @var null|\Zoneless\ErrorObject */
    protected $error;

    /** @var null|string */
    protected $httpBody;

    /** @var null|array<string, string> */
    protected $httpHeaders;

    /** @var null|int */
    protected $httpStatus;

    /** @var null|array<string, mixed> */
    protected $jsonBody;

    /** @var null|string */
    protected $requestId;

    /** @var null|string */
    protected $zonelessCode;

    /**
     * @param null|string $message the message of the error
     * @param null|int $httpStatus the status of the response
     * @param null|string $httpBody the body of the response
     * @param null|array<string, mixed> $jsonBody the body of the response, decoded
     * @param null|array<string, string> $httpHeaders the headers of the response, with their names in lowercase
     * @param null|string $zonelessCode the code the API gave the error
     *
     * @return static
     */
    public static function factory(
        $message,
        $httpStatus = null,
        $httpBody = null,
        $jsonBody = null,
        $httpHeaders = null,
        $zonelessCode = null
    ) {
        $instance = new static((string) $message);
        $instance->httpStatus = $httpStatus;
        $instance->httpBody = $httpBody;
        $instance->jsonBody = $jsonBody;
        $instance->httpHeaders = $httpHeaders;
        $instance->zonelessCode = $zonelessCode;
        $instance->requestId = $httpHeaders['x-request-id'] ?? null;
        $instance->error = \is_array($jsonBody['error'] ?? null)
            ? \Zoneless\ErrorObject::constructFrom($jsonBody['error'])
            : null;

        return $instance;
    }

    /**
     * @return null|\Zoneless\ErrorObject the `error` object of the response
     */
    public function getError()
    {
        return $this->error;
    }

    /**
     * @return null|string
     */
    public function getHttpBody()
    {
        return $this->httpBody;
    }

    /**
     * @return null|array<string, string> the headers of the response, with their names in lowercase
     */
    public function getHttpHeaders()
    {
        return $this->httpHeaders;
    }

    /**
     * @return null|int
     */
    public function getHttpStatus()
    {
        return $this->httpStatus;
    }

    /**
     * @return null|array<string, mixed>
     */
    public function getJsonBody()
    {
        return $this->jsonBody;
    }

    /**
     * @return null|string the ID of the request, from the `X-Request-Id` header
     */
    public function getRequestId()
    {
        return $this->requestId;
    }

    /**
     * @return null|string the code the API gave the error
     */
    public function getZonelessCode()
    {
        return $this->zonelessCode;
    }

    /**
     * The name Stripe's SDK gives `getZonelessCode()`, kept so that code written for it still runs.
     *
     * @return null|string
     */
    public function getStripeCode()
    {
        return $this->zonelessCode;
    }

    /**
     * @return string
     */
    public function __toString()
    {
        $status = null === $this->httpStatus ? '' : "(Status {$this->httpStatus}) ";
        $id = null === $this->requestId ? '' : "(Request {$this->requestId}) ";

        return "Error sending request to Zoneless: {$status}{$id}{$this->getMessage()}\n" . parent::__toString();
    }
}
