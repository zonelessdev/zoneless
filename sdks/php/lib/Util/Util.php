<?php

namespace Zoneless\Util;

use Zoneless\ZonelessObject;

abstract class Util
{
    /**
     * Turns the data of a response into objects: an array with an `object`
     * field becomes the class for it, and any other map a ZonelessObject.
     *
     * @param mixed $resp
     * @param null|array<string, mixed>|RequestOptions $opts
     *
     * @return mixed
     */
    public static function convertToZonelessObject($resp, $opts)
    {
        if (!\is_array($resp)) {
            return $resp;
        }

        if (\array_is_list($resp)) {
            return \array_map(static function ($item) use ($opts) {
                return self::convertToZonelessObject($item, $opts);
            }, $resp);
        }

        $object = $resp['object'] ?? null;
        $class = \is_string($object) && isset(ObjectTypes::MAPPING[$object])
            ? ObjectTypes::MAPPING[$object]
            : ZonelessObject::class;

        return $class::constructFrom($resp, $opts);
    }

    /**
     * Encodes query parameters the way the API reads them: a nested array as
     * `created[gte]=1`, and a list separated by commas, or as `types[]=a` for
     * each item where the route reads it so.
     *
     * @param array<string, mixed> $params
     * @param string[] $bracketed the parameters whose list the route reads in brackets
     *
     * @return string
     */
    public static function encodeParameters($params, $bracketed = [])
    {
        $pairs = [];
        foreach ($params as $key => $value) {
            if (\is_array($value) && \array_is_list($value) && \in_array($key, $bracketed, true)) {
                foreach ($value as $item) {
                    $pairs[] = \urlencode("{$key}[]") . '=' . \urlencode(self::scalar($item));
                }

                continue;
            }
            self::flattenParameter($value, (string) $key, $pairs);
        }

        return \implode('&', $pairs);
    }

    /**
     * Compares two strings in a time that does not depend on where they differ.
     *
     * @param string $a
     * @param string $b
     *
     * @return bool
     */
    public static function secureCompare($a, $b)
    {
        return \hash_equals($a, $b);
    }

    /**
     * @param mixed $value
     * @param string $key
     * @param string[] $pairs
     */
    private static function flattenParameter($value, $key, &$pairs)
    {
        if (null === $value) {
            return;
        }

        if (\is_array($value) && \array_is_list($value)) {
            $pairs[] = \urlencode($key) . '=' . \urlencode(\implode(',', \array_map([self::class, 'scalar'], $value)));

            return;
        }

        if (\is_array($value)) {
            foreach ($value as $childKey => $child) {
                self::flattenParameter($child, "{$key}[{$childKey}]", $pairs);
            }

            return;
        }

        $pairs[] = \urlencode($key) . '=' . \urlencode(self::scalar($value));
    }

    /**
     * @param mixed $value
     *
     * @return string
     */
    private static function scalar($value)
    {
        if (\is_bool($value)) {
            return $value ? 'true' : 'false';
        }

        return (string) $value;
    }
}
