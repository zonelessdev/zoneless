<?php

namespace Zoneless\Tests;

use Zoneless\ApiRequestor;
use Zoneless\ZonelessClient;

abstract class TestCase extends \PHPUnit\Framework\TestCase
{
    protected const API_BASE = 'https://api.example.com';

    protected const CUSTOMER = [
        'id' => 'cus_z_1',
        'object' => 'customer',
        'email' => 'ada@example.com',
        'address' => ['city' => 'London', 'country' => 'GB'],
        'metadata' => ['plan' => 'pro'],
    ];

    /** @var FakeHttpClient */
    protected $http;

    /** @var ZonelessClient */
    protected $client;

    protected function setUp(): void
    {
        $this->http = new FakeHttpClient();
        ApiRequestor::setHttpClient($this->http);
        $this->client = new ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => self::API_BASE]);
    }

    protected function tearDown(): void
    {
        ApiRequestor::setHttpClient(null);
    }

    /**
     * @param array<int, array<string, mixed>> $data
     * @param bool $hasMore
     *
     * @return array<string, mixed>
     */
    protected static function page($data, $hasMore = false)
    {
        return ['object' => 'list', 'url' => '/v1/customers', 'has_more' => $hasMore, 'data' => $data];
    }
}
