<?php

namespace Zoneless\Tests;

/**
 * Calls every method of every service and compares the requests they send
 * with the operations of the OpenAPI spec.
 */
final class SpecTest extends TestCase
{
    public function testThereIsOneMethodForEachOperationInTheSpec(): void
    {
        foreach (Services::methods() as $call => $method) {
            $names = \explode('->', $call);
            $service = \array_reduce(\array_slice($names, 0, -1), static fn ($owner, $name) => $owner->{$name}, $this->client);
            $method->invoke($service, ...Services::arguments($method));
        }

        $requested = \array_map(static fn ($request) => "{$request['method']} {$request['path']}", $this->http->requests);
        $expected = \array_keys(Services::operations());

        \sort($requested);
        \sort($expected);
        self::assertSame($expected, $requested);
    }
}
