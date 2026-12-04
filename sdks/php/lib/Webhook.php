<?php

namespace Zoneless;

abstract class Webhook
{
    public const DEFAULT_TOLERANCE = 300;

    /**
     * Returns the event a webhook delivered, once its signature is verified.
     *
     * @param string $payload the body of the request, as it arrived
     * @param string $sigHeader the value of the `Zoneless-Signature` header
     * @param string $secret the signing secret of the webhook endpoint
     * @param int $tolerance how old the signature may be, in seconds
     *
     * @return Event
     *
     * @throws Exception\SignatureVerificationException if the signature does not match
     * @throws Exception\UnexpectedValueException if the payload is not valid JSON
     */
    public static function constructEvent($payload, $sigHeader, $secret, $tolerance = self::DEFAULT_TOLERANCE)
    {
        WebhookSignature::verifyHeader($payload, $sigHeader, $secret, $tolerance);

        $data = \json_decode($payload, true);
        if (\JSON_ERROR_NONE !== \json_last_error()) {
            throw new Exception\UnexpectedValueException('Invalid JSON payload: ' . \json_last_error_msg());
        }

        return Event::constructFrom($data);
    }
}
