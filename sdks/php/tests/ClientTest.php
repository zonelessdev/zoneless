<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use Zoneless\Exception\InvalidArgumentException;
use Zoneless\Service\CustomerService;
use Zoneless\ZonelessClient;

final class ClientTest extends TestCase
{
    public function testGivesOutEachServiceOnce(): void
    {
        self::assertInstanceOf(CustomerService::class, $this->client->customers);
        self::assertSame($this->client->customers, $this->client->customers);
        self::assertSame($this->client, $this->client->customers->getClient());
    }

    public function testKeepsItsSettings(): void
    {
        $client = new ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => self::API_BASE, 'zoneless_account' => 'acct_z_1']);

        self::assertSame('sk_test_z_key', $client->getApiKey());
        self::assertSame(self::API_BASE, $client->getApiBase());
        self::assertSame('acct_z_1', $client->getZonelessAccount());
    }

    /**
     * @return array<string, array{0: mixed, 1: string}>
     */
    public static function badConfigs(): array
    {
        return [
            'no base' => [['api_key' => 'sk_test_z_key'], 'api_base is required'],
            'a key alone' => ['sk_test_z_key', '$config must be an array'],
            'an empty key' => [['api_key' => '', 'api_base' => self::API_BASE], 'api_key cannot be the empty string'],
            'a key with a space' => [['api_key' => 'sk test', 'api_base' => self::API_BASE], 'api_key cannot contain whitespace'],
            'an account that is no string' => [['api_base' => self::API_BASE, 'zoneless_account' => 12], 'zoneless_account must be null or a string'],
            'an unknown key' => [['api_base' => self::API_BASE, 'apiKey' => 'sk_test_z_key'], "Found unknown key(s) in configuration array: 'apiKey'"],
        ];
    }

    /**
     * @param mixed $config
     */
    #[DataProvider('badConfigs')]
    public function testRefusesSettingsItCannotUse($config, string $message): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage($message);

        new ZonelessClient($config);
    }
}
