<?php

namespace Zoneless\Tests;

use Zoneless\Exception\ApiConnectionException;
use Zoneless\HttpClient\CurlClient;

/**
 * Sends real requests with cURL to a server PHP runs for the test, which
 * answers each with what it received.
 */
final class CurlClientTest extends \PHPUnit\Framework\TestCase
{
    /** @var resource */
    private static $server;

    /** @var string */
    private static $base;

    public static function setUpBeforeClass(): void
    {
        $socket = \stream_socket_server('tcp://127.0.0.1:0');
        $port = (int) \substr(\strrchr((string) \stream_socket_get_name($socket, false), ':'), 1);
        \fclose($socket);

        self::$base = "http://127.0.0.1:{$port}";
        self::$server = \proc_open(
            [\PHP_BINARY, '-S', "127.0.0.1:{$port}", __DIR__ . '/fixtures/echo.php'],
            [['pipe', 'r'], ['file', '/dev/null', 'w'], ['file', '/dev/null', 'w']],
            $pipes
        );

        $deadline = \microtime(true) + 5;
        while (!@\fsockopen('127.0.0.1', $port) && \microtime(true) < $deadline) {
            \usleep(20000);
        }
    }

    public static function tearDownAfterClass(): void
    {
        \proc_terminate(self::$server);
        \proc_close(self::$server);
    }

    public function testSendsAPostWithItsHeadersAndBody(): void
    {
        list($rbody, $rcode, $rheaders) = (new CurlClient())->request(
            'post',
            self::$base . '/v1/customers',
            ['x-api-key' => 'sk_test_z_key', 'Content-Type' => 'application/json', 'Idempotency-Key' => 'key_1'],
            '{"email":"ada@example.com"}'
        );

        $received = \json_decode($rbody, true);
        self::assertSame(200, $rcode);
        self::assertSame('POST', $received['method']);
        self::assertSame('/v1/customers', $received['path']);
        self::assertSame('{"email":"ada@example.com"}', $received['body']);
        self::assertSame('sk_test_z_key', $received['headers']['x-api-key']);
        self::assertSame('application/json', $received['headers']['content-type']);
        self::assertSame('key_1', $received['headers']['idempotency-key']);
        self::assertSame('req_z_echo', $rheaders['x-request-id']);
    }

    public function testSendsAGetAndADeleteWithNoBody(): void
    {
        $client = new CurlClient();

        $get = \json_decode($client->request('get', self::$base . '/v1/customers?limit=3&created%5Bgte%5D=10', [], null)[0], true);
        $delete = \json_decode($client->request('delete', self::$base . '/v1/customers/cus_z_1', [], null)[0], true);

        self::assertSame(['GET', ['limit' => '3', 'created' => ['gte' => '10']], ''], [$get['method'], $get['query'], $get['body']]);
        self::assertSame(['DELETE', '/v1/customers/cus_z_1', ''], [$delete['method'], $delete['path'], $delete['body']]);
    }

    public function testReturnsTheStatusOfAFailure(): void
    {
        list(, $rcode) = (new CurlClient())->request('get', self::$base . '/v1/customers?status=404', [], null);

        self::assertSame(404, $rcode);
    }

    public function testThrowsWhenTheResponseTakesTooLong(): void
    {
        $client = (new CurlClient())->setConnectTimeout(1)->setTimeout(1);
        self::assertSame([1, 1], [$client->getConnectTimeout(), $client->getTimeout()]);

        $this->expectException(ApiConnectionException::class);

        // Nothing answers at this address, so connecting runs out of time.
        $client->request('get', 'http://10.255.255.1/v1/customers', [], null);
    }
}
