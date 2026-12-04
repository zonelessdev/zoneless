<?php

namespace Zoneless\Exception;

/**
 * Thrown when the signature of a webhook does not match its payload.
 */
class SignatureVerificationException extends \Exception implements ExceptionInterface
{
    /** @var null|string */
    protected $httpBody;

    /** @var null|string */
    protected $sigHeader;

    /**
     * @param string $message the message of the error
     * @param null|string $httpBody the body of the webhook
     * @param null|string $sigHeader the value of its `Zoneless-Signature` header
     *
     * @return static
     */
    public static function factory($message, $httpBody = null, $sigHeader = null)
    {
        $instance = new static($message);
        $instance->httpBody = $httpBody;
        $instance->sigHeader = $sigHeader;

        return $instance;
    }

    /**
     * @return null|string the body of the webhook
     */
    public function getHttpBody()
    {
        return $this->httpBody;
    }

    /**
     * @return null|string the value of the webhook's `Zoneless-Signature` header
     */
    public function getSigHeader()
    {
        return $this->sigHeader;
    }
}
