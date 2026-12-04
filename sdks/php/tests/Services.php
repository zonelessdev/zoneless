<?php

namespace Zoneless\Tests;

use Zoneless\Service\AbstractService;
use Zoneless\Service\CoreServiceFactory;

/**
 * Finds the methods of the client's services by reflection, and reads the
 * operations they are for from the OpenAPI spec.
 */
final class Services
{
    /**
     * Every method of every service: `customers->create` and the like.
     *
     * @return array<string, \ReflectionMethod>
     */
    public static function methods(): array
    {
        return self::methodsOf(CoreServiceFactory::class, []);
    }

    /**
     * The arguments an integration calls a method with: its IDs, its
     * parameters and, if given, its options.
     *
     * @param null|array<string, mixed> $opts
     *
     * @return mixed[]
     */
    public static function arguments(\ReflectionMethod $method, $opts = null): array
    {
        $ids = \array_map(static fn ($index) => "id_{$index}", \array_keys(self::ids($method)));

        return [...$ids, [], $opts];
    }

    /**
     * The operations of the spec, by the request each is made with once the
     * IDs of its path are filled in: `get /v1/customers/id_0`.
     *
     * @return array<string, array<string, mixed>>
     */
    public static function operations(): array
    {
        $spec = \json_decode((string) \file_get_contents(__DIR__ . '/../../../libs/openapi/openapi.json'), true);
        $operations = [];
        foreach ($spec['paths'] as $path => $methods) {
            $index = 0;
            $filled = \preg_replace_callback('/\{\w+\}/', static function () use (&$index) {
                return 'id_' . $index++;
            }, $path);
            foreach ($methods as $method => $operation) {
                // A path Stripe also serves an endpoint at has no method of its own.
                if (!isset($operation['x-zoneless-alternative-to'])) {
                    $operations["{$method} {$filled}"] = $operation;
                }
            }
        }

        return $operations;
    }

    /**
     * @return \ReflectionParameter[] the parameters of a method that are IDs
     */
    private static function ids(\ReflectionMethod $method): array
    {
        return \array_filter($method->getParameters(), static fn ($parameter) => !\in_array($parameter->getName(), ['params', 'opts'], true));
    }

    /**
     * @param class-string $factory
     * @param string[] $owner
     *
     * @return array<string, \ReflectionMethod>
     */
    private static function methodsOf(string $factory, array $owner): array
    {
        $methods = [];
        $classes = (new \ReflectionClass($factory))->getConstant('CLASS_MAP');
        foreach ($classes as $name => $class) {
            $chain = [...$owner, $name];
            if (!\is_subclass_of($class, AbstractService::class)) {
                $methods += self::methodsOf($class, $chain);

                continue;
            }
            $reflection = new \ReflectionClass($class);
            foreach ($reflection->getMethods(\ReflectionMethod::IS_PUBLIC) as $method) {
                // A method of a trait is a helper written by hand, not an operation.
                if ($method->getDeclaringClass()->getName() === $class && $method->getFileName() === $reflection->getFileName()) {
                    $methods[\implode('->', [...$chain, $method->getName()])] = $method;
                }
            }
        }

        return $methods;
    }
}
