<?php

namespace Zoneless\Tests;

/**
 * Calls every method of every service and compares the requests they send
 * with the operations of the OpenAPI spec.
 */
final class SpecTest extends TestCase
{
    public function testThereIsOneMethodForEachOperationOfAService(): void
    {
        foreach (Services::methods() as $call => $method) {
            $names = \explode('->', $call);
            $service = \array_reduce(\array_slice($names, 0, -1), static fn ($owner, $name) => $owner->{$name}, $this->client);
            $method->invoke($service, ...Services::arguments($method));
        }

        $requested = \array_map(static fn ($request) => "{$request['method']} {$request['path']}", $this->http->requests);
        // The spec has operations for services the library does not have yet.
        $roots = \array_unique(\array_map(static fn ($line) => \explode('/', $line)[2], $requested));
        $expected = \array_filter(\array_keys(Services::operations()), static fn ($line) => \in_array(\explode('/', $line)[2], $roots, true));

        \sort($requested);
        \sort($expected);
        self::assertNotEmpty($requested);
        self::assertSame($expected, $requested);
    }
}
