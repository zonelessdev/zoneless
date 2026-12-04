<?php

namespace Zoneless\Tests;

use Zoneless\Exception\InvalidArgumentException;

final class CollectionTest extends TestCase
{
    /**
     * @param string[] $ids
     *
     * @return array<int, array<string, string>>
     */
    private static function customers($ids)
    {
        return \array_map(static fn ($id) => ['id' => $id, 'object' => 'customer'], $ids);
    }

    public function testWalksEveryPage(): void
    {
        $this->http->respond(self::page(self::customers(['cus_1', 'cus_2']), true));
        $this->http->respond(self::page(self::customers(['cus_3', 'cus_4']), true));
        $this->http->respond(self::page(self::customers(['cus_5'])));

        $customers = $this->client->customers->all(['limit' => 2, 'email' => 'ada@example.com'], ['zoneless_account' => 'acct_z_1', 'idempotency_key' => 'key_1']);
        $ids = [];
        foreach ($customers->autoPagingIterator() as $customer) {
            $ids[] = $customer->id;
        }

        self::assertSame(['cus_1', 'cus_2', 'cus_3', 'cus_4', 'cus_5'], $ids);
        self::assertSame(
            [
                ['limit' => '2', 'email' => 'ada@example.com'],
                ['limit' => '2', 'email' => 'ada@example.com', 'starting_after' => 'cus_2'],
                ['limit' => '2', 'email' => 'ada@example.com', 'starting_after' => 'cus_4'],
            ],
            \array_column($this->http->requests, 'query')
        );
        foreach ($this->http->requests as $request) {
            self::assertSame('/v1/customers', $request['path']);
            self::assertSame('sk_test_z_key', $request['headers']['x-api-key']);
            self::assertSame('acct_z_1', $request['headers']['Zoneless-Account']);
        }
        self::assertArrayNotHasKey('Idempotency-Key', $this->http->requests[1]['headers']);
    }

    public function testWalksBackwardsFromEndingBefore(): void
    {
        $this->http->respond(self::page(self::customers(['cus_3', 'cus_4']), true));
        $this->http->respond(self::page(self::customers(['cus_1', 'cus_2'])));

        $customers = $this->client->customers->all(['ending_before' => 'cus_5']);
        $ids = \array_map(static fn ($customer) => $customer->id, \iterator_to_array($customers->autoPagingIterator(), false));

        self::assertSame(['cus_4', 'cus_3', 'cus_2', 'cus_1'], $ids);
        self::assertSame(['ending_before' => 'cus_3'], $this->http->last()['query']);
    }

    public function testRequestsNoPageAfterTheLast(): void
    {
        $this->http->respond(self::page(self::customers(['cus_1'])));

        $customers = $this->client->customers->all();

        self::assertTrue($customers->nextPage()->isEmpty());
        self::assertTrue($customers->previousPage()->isEmpty());
        self::assertCount(1, $this->http->requests);
    }

    public function testGivesTheFirstAndTheLastItemOfAPage(): void
    {
        $this->http->respond(self::page(self::customers(['cus_1', 'cus_2'])));

        $customers = $this->client->customers->all();

        self::assertSame('cus_1', $customers->first()->id);
        self::assertSame('cus_2', $customers->last()->id);
        self::assertFalse($customers->isEmpty());
        self::assertSame('/v1/customers', $customers['url']);
    }

    public function testPointsToItsDataWhenReadByIndex(): void
    {
        $this->http->respond(self::page(self::customers(['cus_1'])));
        $customers = $this->client->customers->all();

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('->data[0]');

        $customers[0];
    }
}
