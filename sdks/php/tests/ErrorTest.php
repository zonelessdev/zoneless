<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use Zoneless\ApiRequestor;
use Zoneless\Exception;

final class ErrorTest extends TestCase
{
    /**
     * @return array<string, array{0: int, 1: string, 2: class-string}>
     */
    public static function failures(): array
    {
        return [
            'a parameter that is not valid' => [400, 'invalid_request_error', Exception\InvalidRequestException::class],
            'an object that is missing' => [404, 'invalid_request_error', Exception\InvalidRequestException::class],
            'a key that is wrong' => [401, 'invalid_request_error', Exception\AuthenticationException::class],
            'a key that may not' => [403, 'invalid_request_error', Exception\PermissionException::class],
            'too many requests' => [429, 'invalid_request_error', Exception\RateLimitException::class],
            'an idempotency key used with other parameters' => [400, 'idempotency_error', Exception\IdempotencyException::class],
            'an idempotency key still in use' => [409, 'invalid_request_error', Exception\InvalidRequestException::class],
            'a link that was used' => [410, 'invalid_request_error', Exception\InvalidRequestException::class],
            'a payment that failed' => [402, 'card_error', Exception\UnknownApiErrorException::class],
            'an error of the API' => [500, 'api_error', Exception\UnknownApiErrorException::class],
        ];
    }

    /**
     * @param class-string $expected
     */
    #[DataProvider('failures')]
    public function testThrowsAClassForEachKindOfError(int $status, string $type, string $expected): void
    {
        $this->http->respond(['error' => ['type' => $type, 'message' => 'Not this time']], $status);

        try {
            $this->client->customers->retrieve('cus_z_1');
            self::fail('The request did not throw');
        } catch (Exception\ApiErrorException $error) {
            self::assertSame($expected, \get_class($error));
            self::assertInstanceOf(Exception\ExceptionInterface::class, $error);
            self::assertSame('Not this time', $error->getMessage());
            self::assertSame($status, $error->getHttpStatus());
            self::assertSame($type, $error->getError()->type);
        }
    }

    public function testKeepsWhatTheApiSaidOfTheError(): void
    {
        $body = ['error' => ['type' => 'invalid_request_error', 'message' => 'Email is required', 'code' => 'parameter_missing', 'param' => 'email']];
        $this->http->respond($body, 400, ['x-request-id' => 'req_z_1']);

        try {
            $this->client->customers->create([]);
            self::fail('The request did not throw');
        } catch (Exception\InvalidRequestException $error) {
            self::assertSame('parameter_missing', $error->getZonelessCode());
            self::assertSame('parameter_missing', $error->getStripeCode());
            self::assertSame('email', $error->getZonelessParam());
            self::assertSame('email', $error->getStripeParam());
            self::assertSame('req_z_1', $error->getRequestId());
            self::assertSame($body, $error->getJsonBody());
            self::assertSame(\json_encode($body), $error->getHttpBody());
            self::assertSame(['x-request-id' => 'req_z_1'], $error->getHttpHeaders());
            self::assertStringContainsString('(Status 400) (Request req_z_1) Email is required', (string) $error);
        }
    }

    public function testRefusesAResponseThatIsNotJson(): void
    {
        $this->http->respond('<html>Bad gateway</html>', 502);

        $this->expectException(Exception\UnexpectedValueException::class);
        $this->expectExceptionMessage('HTTP response code was 502');

        $this->client->customers->all();
    }

    public function testRefusesAFailureWithNoErrorObject(): void
    {
        $this->http->respond(['message' => 'Nope'], 500);

        $this->expectException(Exception\UnexpectedValueException::class);

        $this->client->customers->all();
    }

    public function testThrowsWhenNoResponseArrives(): void
    {
        ApiRequestor::setHttpClient(null);
        $client = new \Zoneless\ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => 'http://127.0.0.1:9']);

        $this->expectException(Exception\ApiConnectionException::class);
        $this->expectExceptionMessage('Could not connect to the Zoneless API');

        $client->customers->all();
    }

    public function testAsksForAnApiKey(): void
    {
        $client = new \Zoneless\ZonelessClient(['api_base' => self::API_BASE]);

        $this->expectException(Exception\AuthenticationException::class);

        $client->customers->all();
    }
}
