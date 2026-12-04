<?php

namespace Zoneless\Tests;

use Zoneless\Event;
use Zoneless\Exception\SignatureVerificationException;
use Zoneless\Exception\UnexpectedValueException;
use Zoneless\Webhook;

final class WebhookTest extends TestCase
{
    private const SECRET = 'whsec_test';

    private const PAYLOAD = '{"id":"evt_z_1","object":"event","type":"customer.created","data":{"object":{"id":"cus_z_1","object":"customer"}}}';

    private static function header(string $payload, int $timestamp, string $secret = self::SECRET): string
    {
        return "t={$timestamp},v1=" . \hash_hmac('sha256', "{$timestamp}.{$payload}", $secret);
    }

    public function testConstructsTheEventOfAVerifiedWebhook(): void
    {
        $event = Webhook::constructEvent(self::PAYLOAD, self::header(self::PAYLOAD, \time()), self::SECRET);

        self::assertInstanceOf(Event::class, $event);
        self::assertSame('customer.created', $event->type);
        self::assertInstanceOf(\Zoneless\Customer::class, $event->data->object);
    }

    public function testAcceptsAHeaderWithMoreThanOneSignature(): void
    {
        $header = self::header(self::PAYLOAD, \time(), 'whsec_old') . ',v1=' . \hash_hmac('sha256', \time() . '.' . self::PAYLOAD, self::SECRET);

        self::assertInstanceOf(Event::class, Webhook::constructEvent(self::PAYLOAD, $header, self::SECRET));
    }

    public function testRefusesASignatureMadeWithAnotherSecret(): void
    {
        $header = self::header(self::PAYLOAD, \time(), 'whsec_other');

        try {
            Webhook::constructEvent(self::PAYLOAD, $header, self::SECRET);
            self::fail('The webhook was accepted');
        } catch (SignatureVerificationException $error) {
            self::assertSame('No signatures found matching the expected signature for payload', $error->getMessage());
            self::assertSame(self::PAYLOAD, $error->getHttpBody());
            self::assertSame($header, $error->getSigHeader());
        }
    }

    public function testRefusesAPayloadThatWasChanged(): void
    {
        $this->expectException(SignatureVerificationException::class);

        Webhook::constructEvent(self::PAYLOAD . ' ', self::header(self::PAYLOAD, \time()), self::SECRET);
    }

    public function testRefusesAnOldSignature(): void
    {
        $this->expectException(SignatureVerificationException::class);
        $this->expectExceptionMessage('Timestamp outside the tolerance zone');

        Webhook::constructEvent(self::PAYLOAD, self::header(self::PAYLOAD, \time() - 301), self::SECRET);
    }

    public function testAcceptsAnOldSignatureWhenToldTo(): void
    {
        $header = self::header(self::PAYLOAD, \time() - 301);

        self::assertInstanceOf(Event::class, Webhook::constructEvent(self::PAYLOAD, $header, self::SECRET, 600));
        self::assertInstanceOf(Event::class, Webhook::constructEvent(self::PAYLOAD, $header, self::SECRET, 0));
    }

    public function testRefusesAHeaderItCannotRead(): void
    {
        $this->expectException(SignatureVerificationException::class);
        $this->expectExceptionMessage('Unable to extract timestamp and signatures from header');

        Webhook::constructEvent(self::PAYLOAD, 'nonsense', self::SECRET);
    }

    public function testRefusesAPayloadThatIsNotJson(): void
    {
        $this->expectException(UnexpectedValueException::class);

        Webhook::constructEvent('not json', self::header('not json', \time()), self::SECRET);
    }
}
