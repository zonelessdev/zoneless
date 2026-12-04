<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use Zoneless\ApiRequestor;
use Zoneless\Exception;
use Zoneless\ZonelessClient;

/**
 * Answers the requests of the library with one failure after another and
 * counts the attempts it makes.
 */
final class RetryTest extends TestCase
{
    private const FAILED = ['error' => ['type' => 'api_error', 'message' => 'Not this time']];

    /** @var float[] the pauses between the attempts, in seconds */
    private $pauses = [];

    protected function setUp(): void
    {
        parent::setUp();
        $this->client = self::clientWith(2);
        ApiRequestor::setSleeper(function ($seconds) {
            $this->pauses[] = $seconds;
        });
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        ApiRequestor::setSleeper(null);
    }

    private static function clientWith(?int $retries): ZonelessClient
    {
        return new ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => self::API_BASE] + (null === $retries ? [] : ['max_network_retries' => $retries]));
    }

    /**
     * Queues the answers to the attempts of a request: a status, or null for
     * an attempt that does not arrive.
     *
     * @param array<int, null|int> $answers
     */
    private function answer(array $answers): void
    {
        foreach ($answers as $status) {
            if (null === $status) {
                $this->http->failToConnect();
            } else {
                $this->http->respond($status < 300 ? self::CUSTOMER : self::FAILED, $status);
            }
        }
    }

    /**
     * @return array<string, array{0: array<int, null|int>, 1: int}>
     */
    public static function failures(): array
    {
        return [
            'an error of the API' => [[500, 503, 200], 3],
            'a conflict' => [[409, 200], 2],
            'a request that does not arrive' => [[null, 200], 2],
            'an error that goes on' => [[500, 500, 500, 500], 3],
            'a connection that stays down' => [[null, null, null, null], 3],
            'a request that is not valid' => [[400, 200], 1],
            'an object that is missing' => [[404, 200], 1],
            'a key that is wrong' => [[401, 200], 1],
            'too many requests' => [[429, 200], 1],
        ];
    }

    /**
     * @param array<int, null|int> $answers
     */
    #[DataProvider('failures')]
    public function testRetriesWhatAnotherAttemptMayMend(array $answers, int $attempts): void
    {
        $this->answer($answers);

        try {
            $this->client->customers->retrieve('cus_z_1');
        } catch (Exception\ApiErrorException $error) {
        }

        self::assertCount($attempts, $this->http->requests);
        self::assertCount($attempts - 1, $this->pauses);
    }

    public function testSendsARequestOnceUnlessAskedForMore(): void
    {
        $client = self::clientWith(null);
        $this->answer([500, 200]);

        $this->expectException(Exception\UnknownApiErrorException::class);

        try {
            $client->customers->retrieve('cus_z_1');
        } finally {
            self::assertSame(0, $client->getMaxNetworkRetries());
            self::assertCount(1, $this->http->requests);
        }
    }

    public function testTakesTheNumberForOneRequest(): void
    {
        $this->answer([500]);
        try {
            $this->client->customers->retrieve('cus_z_1', [], ['max_network_retries' => 0]);
        } catch (Exception\ApiErrorException $error) {
        }
        self::assertCount(1, $this->http->requests);

        $this->answer([500, 200]);
        $customer = self::clientWith(0)->customers->create([], ['max_network_retries' => 1]);
        self::assertCount(3, $this->http->requests);
        self::assertSame('cus_z_1', $customer->id);
    }

    public function testReturnsWhatTheAttemptThatWorkedWasAnswered(): void
    {
        $this->answer([500, 200]);

        self::assertSame('cus_z_1', $this->client->customers->retrieve('cus_z_1')->id);
    }

    public function testThrowsTheErrorOfTheLastAttempt(): void
    {
        $this->answer([500, 500, 503]);
        try {
            $this->client->customers->retrieve('cus_z_1');
            self::fail('Nothing was thrown');
        } catch (Exception\UnknownApiErrorException $error) {
            self::assertSame(503, $error->getHttpStatus());
        }

        $this->answer([null, null, null]);
        $this->expectException(Exception\ApiConnectionException::class);
        $this->expectExceptionMessage('Request was retried 2 times.');

        $this->client->customers->retrieve('cus_z_1');
    }

    public function testSendsOneIdempotencyKeyWithEveryAttemptOfAPost(): void
    {
        $this->answer([500, 500, 200]);

        $this->client->customers->create(['email' => 'ada@example.com']);

        $keys = \array_map(static fn ($request) => $request['headers']['Idempotency-Key'], $this->http->requests);
        self::assertMatchesRegularExpression('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/', $keys[0]);
        self::assertSame([$keys[0], $keys[0], $keys[0]], $keys);
    }

    public function testMakesUpAKeyForEachRequest(): void
    {
        $this->client->customers->create([]);
        $this->client->customers->create([]);

        self::assertNotSame($this->http->requests[0]['headers']['Idempotency-Key'], $this->http->requests[1]['headers']['Idempotency-Key']);
    }

    public function testKeepsTheIdempotencyKeyItIsGiven(): void
    {
        $this->answer([500, 200]);

        $this->client->customers->create([], ['idempotency_key' => 'key_1']);

        self::assertSame(['key_1', 'key_1'], \array_map(static fn ($request) => $request['headers']['Idempotency-Key'], $this->http->requests));
    }

    public function testAddsNoKeyToARequestItCannotRetryOrToAGet(): void
    {
        self::clientWith(0)->customers->create([]);
        self::assertArrayNotHasKey('Idempotency-Key', $this->http->last()['headers']);

        $this->client->customers->retrieve('cus_z_1');
        self::assertArrayNotHasKey('Idempotency-Key', $this->http->last()['headers']);
    }

    public function testWaitsLongerBeforeEachAttemptUpToTwoSeconds(): void
    {
        $this->answer([500, 500, 500, 500, 500, 500]);

        try {
            self::clientWith(5)->customers->retrieve('cus_z_1');
        } catch (Exception\ApiErrorException $error) {
        }

        $limits = [0.5, 1.0, 2.0, 2.0, 2.0];
        self::assertCount(\count($limits), $this->pauses);
        foreach ($this->pauses as $index => $pause) {
            self::assertGreaterThanOrEqual(\max(0.5, $limits[$index] / 2), $pause);
            self::assertLessThanOrEqual($limits[$index], $pause);
        }
    }

    public function testRetriesThePagesOfAList(): void
    {
        $this->http->respond(self::page([self::CUSTOMER], true));
        $this->answer([503]);
        $this->http->respond(self::page([]));

        $customers = $this->client->customers->all();
        self::assertTrue($customers->nextPage()->isEmpty());

        self::assertCount(3, $this->http->requests);
        self::assertSame($this->http->requests[1]['url'], $this->http->requests[2]['url']);
    }

    public function testRefusesANumberThatIsNoInteger(): void
    {
        $this->expectException(Exception\InvalidArgumentException::class);
        $this->expectExceptionMessage('max_network_retries must be an integer');

        new ZonelessClient(['api_base' => self::API_BASE, 'max_network_retries' => '2']);
    }
}
