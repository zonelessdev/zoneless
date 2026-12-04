<?php

namespace Zoneless\Tests;

use Zoneless\Collection;
use Zoneless\Customer;
use Zoneless\Exception\InvalidArgumentException;
use Zoneless\ZonelessClient;
use Zoneless\ZonelessObject;

final class CustomerServiceTest extends TestCase
{
    public function testCreatesACustomer(): void
    {
        $this->http->respond(self::CUSTOMER);

        $customer = $this->client->customers->create(['email' => 'ada@example.com', 'metadata' => ['plan' => 'pro']]);

        $request = $this->http->last();
        self::assertSame('post', $request['method']);
        self::assertSame(self::API_BASE . '/v1/customers', $request['url']);
        self::assertSame(['email' => 'ada@example.com', 'metadata' => ['plan' => 'pro']], $request['body']);
        self::assertSame('sk_test_z_key', $request['headers']['x-api-key']);
        self::assertSame('application/json', $request['headers']['Content-Type']);
        self::assertStringStartsWith('Zoneless/v1 PhpBindings/', $request['headers']['User-Agent']);
        self::assertInstanceOf(Customer::class, $customer);
        self::assertSame('cus_z_1', $customer->id);
    }

    public function testRetrievesACustomer(): void
    {
        $this->http->respond(self::CUSTOMER);

        $customer = $this->client->customers->retrieve('cus_z_1', ['expand' => ['subscriptions', 'tax']]);

        $request = $this->http->last();
        self::assertSame('get', $request['method']);
        self::assertSame('/v1/customers/cus_z_1', $request['path']);
        self::assertSame(['expand' => 'subscriptions,tax'], $request['query']);
        self::assertNull($request['body']);
        self::assertSame('ada@example.com', $customer->email);
    }

    public function testUpdatesACustomer(): void
    {
        $this->client->customers->update('cus_z_1', ['name' => 'Ada Lovelace']);

        $request = $this->http->last();
        self::assertSame('post', $request['method']);
        self::assertSame('/v1/customers/cus_z_1', $request['path']);
        self::assertSame(['name' => 'Ada Lovelace'], $request['body']);
    }

    public function testDeletesACustomer(): void
    {
        $this->http->respond(['id' => 'cus_z_1', 'object' => 'customer', 'deleted' => true]);

        $customer = $this->client->customers->delete('cus_z_1');

        $request = $this->http->last();
        self::assertSame('delete', $request['method']);
        self::assertSame('/v1/customers/cus_z_1', $request['path']);
        self::assertNull($request['body']);
        self::assertInstanceOf(Customer::class, $customer);
        self::assertTrue($customer->isDeleted());
    }

    public function testListsCustomers(): void
    {
        $this->http->respond(self::page([self::CUSTOMER]));

        $customers = $this->client->customers->all(['limit' => 3, 'created' => ['gte' => 10, 'lt' => 20], 'email' => 'ada+1@example.com']);

        $request = $this->http->last();
        self::assertSame('get', $request['method']);
        self::assertSame('/v1/customers', $request['path']);
        self::assertSame(['limit' => '3', 'created' => ['gte' => '10', 'lt' => '20'], 'email' => 'ada+1@example.com'], $request['query']);
        self::assertInstanceOf(Collection::class, $customers);
        self::assertCount(1, $customers);
        self::assertInstanceOf(Customer::class, $customers->data[0]);
        self::assertSame(['cus_z_1'], \array_map(static fn ($customer) => $customer->id, \iterator_to_array($customers)));
    }

    public function testTurnsTheObjectsInsideAnObjectIntoObjects(): void
    {
        $this->http->respond(self::CUSTOMER);

        $customer = $this->client->customers->retrieve('cus_z_1');

        self::assertInstanceOf(ZonelessObject::class, $customer->address);
        self::assertSame('London', $customer->address->city);
        self::assertSame('pro', $customer->metadata['plan']);
        self::assertSame(self::CUSTOMER, $customer->toArray());
        self::assertSame(200, $customer->getLastResponse()->code);
    }

    public function testSendsTheOptionsOfARequestAsHeaders(): void
    {
        $this->client->customers->create(['email' => 'ada@example.com'], [
            'idempotency_key' => 'key_1',
            'zoneless_account' => 'acct_z_1',
            'api_key' => 'sk_test_z_other',
            'headers' => ['X-Trace' => 'abc'],
        ]);

        $headers = $this->http->last()['headers'];
        self::assertSame('key_1', $headers['Idempotency-Key']);
        self::assertSame('acct_z_1', $headers['Zoneless-Account']);
        self::assertSame('sk_test_z_other', $headers['x-api-key']);
        self::assertSame('abc', $headers['X-Trace']);
    }

    public function testTakesTheNameStripeGivesTheConnectedAccount(): void
    {
        $this->client->customers->all(null, ['stripe_account' => 'acct_z_1']);

        self::assertSame('acct_z_1', $this->http->last()['headers']['Zoneless-Account']);
    }

    public function testMakesEveryRequestAsTheAccountOfTheClient(): void
    {
        $client = new ZonelessClient(['api_key' => 'sk_test_z_key', 'api_base' => self::API_BASE, 'stripe_account' => 'acct_z_1']);

        $client->customers->all();
        self::assertSame('acct_z_1', $this->http->last()['headers']['Zoneless-Account']);

        $client->customers->all(null, ['zoneless_account' => 'acct_z_2']);
        self::assertSame('acct_z_2', $this->http->last()['headers']['Zoneless-Account']);

        $client->customers->all(null, ['zoneless_account' => null]);
        self::assertArrayNotHasKey('Zoneless-Account', $this->http->last()['headers']);
    }

    public function testSendsARequestToTheBaseOfItsOptions(): void
    {
        $this->client->customers->all(null, ['api_base' => 'https://other.example.com/']);

        self::assertSame('https://other.example.com/v1/customers', $this->http->last()['url']);
    }

    public function testRefusesAnOptionItDoesNotKnow(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Got unexpected keys in options array: idempotencyKey');

        $this->client->customers->create([], ['idempotencyKey' => 'key_1']);
    }

    public function testRefusesAnEmptyId(): void
    {
        $this->expectException(InvalidArgumentException::class);

        $this->client->customers->retrieve(' ');
    }

    public function testEncodesAnIdInThePath(): void
    {
        $this->client->customers->retrieve('cus/1 2');

        self::assertSame(self::API_BASE . '/v1/customers/cus%2F1+2', $this->http->last()['url']);
    }
}
