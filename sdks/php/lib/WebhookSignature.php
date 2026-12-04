<?php

namespace Zoneless;

abstract class WebhookSignature
{
    public const EXPECTED_SCHEME = 'v1';

    /**
     * Checks that a webhook was signed with the secret of its endpoint.
     *
     * @param string $payload the body of the request, as it arrived
     * @param string $header the value of the `Zoneless-Signature` header
     * @param string $secret the signing secret of the webhook endpoint
     * @param null|int $tolerance how old the signature may be, in seconds
     *
     * @return bool
     *
     * @throws Exception\SignatureVerificationException if the check fails
     */
    public static function verifyHeader($payload, $header, $secret, $tolerance = null)
    {
        $timestamp = self::getTimestamp($header);
        $signatures = self::getSignatures($header, self::EXPECTED_SCHEME);

        if (-1 === $timestamp) {
            throw Exception\SignatureVerificationException::factory('Unable to extract timestamp and signatures from header', $payload, $header);
        }
        if (empty($signatures)) {
            throw Exception\SignatureVerificationException::factory('No signatures found with expected scheme', $payload, $header);
        }
        if ('' === \trim((string) $secret)) {
            throw Exception\SignatureVerificationException::factory('No webhook secret value was provided. It should start with `whsec_`', $payload, $header);
        }

        $expected = self::computeSignature("{$timestamp}.{$payload}", $secret);
        $matching = \array_filter($signatures, static function ($signature) use ($expected) {
            return Util\Util::secureCompare($expected, $signature);
        });
        if (empty($matching)) {
            throw Exception\SignatureVerificationException::factory('No signatures found matching the expected signature for payload', $payload, $header);
        }

        if ($tolerance > 0 && \abs(\time() - $timestamp) > $tolerance) {
            throw Exception\SignatureVerificationException::factory('Timestamp outside the tolerance zone', $payload, $header);
        }

        return true;
    }

    /**
     * @param string $header
     *
     * @return int the time the header was signed at, or -1 if it does not say
     */
    private static function getTimestamp($header)
    {
        foreach (\explode(',', (string) $header) as $item) {
            $parts = \explode('=', $item, 2);
            if ('t' === $parts[0] && \is_numeric($parts[1] ?? null)) {
                return (int) $parts[1];
            }
        }

        return -1;
    }

    /**
     * @param string $header
     * @param string $scheme
     *
     * @return string[] the signatures of the header made with the scheme
     */
    private static function getSignatures($header, $scheme)
    {
        $signatures = [];
        foreach (\explode(',', (string) $header) as $item) {
            $parts = \explode('=', $item, 2);
            if (\trim($parts[0]) === $scheme && isset($parts[1])) {
                $signatures[] = $parts[1];
            }
        }

        return $signatures;
    }

    /**
     * @param string $payload
     * @param string $secret
     *
     * @return string
     */
    private static function computeSignature($payload, $secret)
    {
        return \hash_hmac('sha256', $payload, $secret);
    }
}
