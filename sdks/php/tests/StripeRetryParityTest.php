<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;

/**
 * Has Stripe's PHP SDK and this one send real requests to a local server
 * that fails them, and compares how many attempts each makes.
 */
final class StripeRetryParityTest extends \PHPUnit\Framework\TestCase
{
    /** @var LocalServer */
    private static $server;

    /** @var string */
    private static $base;

    public static function setUpBeforeClass(): void
    {
        self::$server = LocalServer::echoing();
        self::$base = self::$server->url;
        // Neither library waits between its attempts here.
        \Zoneless\ApiRequestor::setSleeper(static function () {});
        (new \ReflectionClass(\Stripe\Stripe::class))->setStaticPropertyValue('initialNetworkRetryDelay', 0.0);
    }

    public static function tearDownAfterClass(): void
    {
        self::$server->stop();
        \Zoneless\ApiRequestor::setSleeper(null);
        (new \ReflectionClass(\Stripe\Stripe::class))->setStaticPropertyValue('initialNetworkRetryDelay', 0.5);
    }

    /**
     * @return array{0: \Stripe\StripeClient, 1: \Zoneless\ZonelessClient} a client of each library, with the same settings
     */
    private static function clients(?int $retries, ?string $base = null): array
    {
        $settings = null === $retries ? [] : ['max_network_retries' => $retries];

        return [
            new \Stripe\StripeClient(['api_key' => 'sk_test_123', 'api_base' => $base ?? self::$base] + $settings),
            new \Zoneless\ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => $base ?? self::$base] + $settings),
        ];
    }

    /**
     * Has the server answer the attempts of one call with the statuses, and
     * returns the idempotency key of each attempt it received: `-` for none.
     *
     * @param int[] $statuses
     * @param callable(array<string, mixed>): mixed $call given the options to make the call with
     *
     * @return string[]
     */
    private static function attempts(array $statuses, callable $call): array
    {
        $scenario = (string) \tempnam(\sys_get_temp_dir(), 'zoneless-retry-');
        \file_put_contents($scenario, \implode("\n", $statuses));

        try {
            $call(['headers' => ['X-Scenario' => $scenario]]);
        } catch (\Stripe\Exception\ApiErrorException|\Zoneless\Exception\ApiErrorException $error) {
        }

        $keys = \file("{$scenario}.attempts", \FILE_IGNORE_NEW_LINES);
        \unlink($scenario);
        \unlink("{$scenario}.attempts");

        return $keys;
    }

    /**
     * The statuses the server answers with, the retries of the client, those
     * of the request, and the attempts to expect.
     *
     * @return array<string, array{0: int[], 1: null|int, 2: null|int, 3: int}>
     */
    public static function failures(): array
    {
        return [
            'an error of the API' => [[500, 503], 2, null, 3],
            'a conflict' => [[409], 2, null, 2],
            'an error that goes on' => [[500, 500, 500, 500], 2, null, 3],
            'a request that is not valid' => [[400], 2, null, 1],
            'an object that is missing' => [[404], 2, null, 1],
            'a key that is wrong' => [[401], 2, null, 1],
            'too many requests' => [[429], 2, null, 1],
            'a client that was not told to retry' => [[500], null, null, 1],
            'a request told not to retry' => [[500], 2, 0, 1],
            'a request told to retry' => [[500], 0, 1, 2],
        ];
    }

    /**
     * @param int[] $statuses
     */
    #[DataProvider('failures')]
    public function testMakesAsManyAttemptsAsStripesSdk(array $statuses, ?int $ofClient, ?int $ofRequest, int $expected): void
    {
        $counts = [];
        foreach (self::clients($ofClient) as $client) {
            $more = null === $ofRequest ? [] : ['max_network_retries' => $ofRequest];
            $counts[] = \count(self::attempts($statuses, static fn ($opts) => $client->customers->retrieve('cus_1', [], $opts + $more)));
        }

        self::assertSame([$expected, $expected], $counts);
    }

    public function testSendsOneIdempotencyKeyWithEveryAttemptOfAPostAsStripesSdkDoes(): void
    {
        foreach (self::clients(2) as $client) {
            $keys = self::attempts([500, 500], static fn ($opts) => $client->customers->create(['email' => 'ada@example.com'], $opts));

            self::assertCount(3, $keys);
            self::assertCount(1, \array_unique($keys));
            self::assertMatchesRegularExpression('/^[0-9a-f-]{36}$/', $keys[0]);
        }
    }

    public function testSendsNoIdempotencyKeyWithAGetAsStripesSdkDoes(): void
    {
        foreach (self::clients(2) as $client) {
            self::assertSame(['-', '-'], self::attempts([500], static fn ($opts) => $client->customers->retrieve('cus_1', [], $opts)));
        }
    }

    public function testGivesUpOnAConnectionThatStaysDownAsStripesSdkDoes(): void
    {
        $messages = [];
        foreach (self::clients(1, 'http://127.0.0.1:9') as $client) {
            try {
                $client->customers->retrieve('cus_1');
                self::fail('Nothing was thrown');
            } catch (\Stripe\Exception\ApiConnectionException|\Zoneless\Exception\ApiConnectionException $error) {
                $messages[] = $error->getMessage();
            }
        }

        self::assertCount(2, $messages);
        foreach ($messages as $message) {
            self::assertStringContainsString('Request was retried 1 times.', $message);
        }
    }
}
