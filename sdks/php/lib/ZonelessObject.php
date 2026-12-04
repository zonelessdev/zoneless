<?php

namespace Zoneless;

use Zoneless\Util\RequestOptions;
use Zoneless\Util\Util;

/**
 * An object of the API. Its fields are read as properties (`$customer->email`)
 * or as array items (`$customer['email']`).
 *
 * @implements \ArrayAccess<string, mixed>
 */
class ZonelessObject implements \ArrayAccess, \Countable, \JsonSerializable
{
    /** @var RequestOptions */
    protected $_opts;

    /** @var array<string, mixed> */
    protected $_values = [];

    /** @var null|ApiResponse */
    protected $_lastResponse;

    /**
     * @param null|string $id
     * @param null|array<string, mixed>|RequestOptions $opts
     */
    public function __construct($id = null, $opts = null)
    {
        $this->_opts = RequestOptions::parse($opts);
        if (null !== $id) {
            $this->_values['id'] = $id;
        }
    }

    /**
     * @param string $k
     * @param mixed $v
     */
    public function __set($k, $v)
    {
        $this->_values[$k] = Util::convertToZonelessObject($v, $this->_opts);
    }

    /**
     * @param string $k
     *
     * @return bool
     */
    public function __isset($k)
    {
        return isset($this->_values[$k]);
    }

    /**
     * @param string $k
     */
    public function __unset($k)
    {
        unset($this->_values[$k]);
    }

    /**
     * @param string $k
     *
     * @return mixed the value of the field, or null if the object has no such field
     */
    public function &__get($k)
    {
        // The method returns a reference, and so needs a variable to refer to.
        $missing = null;
        if (\array_key_exists($k, $this->_values)) {
            return $this->_values[$k];
        }

        return $missing;
    }

    /**
     * @return array<string, mixed>
     */
    public function __debugInfo()
    {
        return $this->_values;
    }

    /**
     * @return string
     */
    public function __toString()
    {
        return static::class . ' JSON: ' . $this->toJSON();
    }

    /**
     * @param mixed $k
     * @param mixed $v
     */
    #[\ReturnTypeWillChange]
    public function offsetSet($k, $v)
    {
        $this->{$k} = $v;
    }

    /**
     * @param mixed $k
     *
     * @return bool
     */
    #[\ReturnTypeWillChange]
    public function offsetExists($k)
    {
        return \array_key_exists($k, $this->_values);
    }

    /**
     * @param mixed $k
     */
    #[\ReturnTypeWillChange]
    public function offsetUnset($k)
    {
        unset($this->{$k});
    }

    /**
     * @param mixed $k
     *
     * @return mixed
     */
    #[\ReturnTypeWillChange]
    public function offsetGet($k)
    {
        return $this->_values[$k] ?? null;
    }

    /**
     * @return int
     */
    #[\ReturnTypeWillChange]
    public function count()
    {
        return \count($this->_values);
    }

    /**
     * @return string[]
     */
    public function keys()
    {
        return \array_keys($this->_values);
    }

    /**
     * @return mixed[]
     */
    public function values()
    {
        return \array_values($this->_values);
    }

    /**
     * Builds an object from the data of a response.
     *
     * @param array<string, mixed> $values
     * @param null|array<string, mixed>|RequestOptions|string $opts
     *
     * @return static
     */
    public static function constructFrom($values, $opts = null)
    {
        $obj = new static($values['id'] ?? null);
        $obj->refreshFrom($values, $opts);

        return $obj;
    }

    /**
     * Replaces the fields of the object with the data of a response.
     *
     * @param array<string, mixed> $values
     * @param null|array<string, mixed>|RequestOptions|string $opts
     */
    public function refreshFrom($values, $opts)
    {
        $this->_opts = RequestOptions::parse($opts);
        $this->_values = [];
        foreach ($values as $k => $v) {
            $this->_values[$k] = Util::convertToZonelessObject($v, $this->_opts);
        }
    }

    /**
     * @return array<string, mixed>
     */
    #[\ReturnTypeWillChange]
    public function jsonSerialize()
    {
        return $this->toArray();
    }

    /**
     * The object as plain arrays, with the objects inside it converted too.
     *
     * @return array<string, mixed>
     */
    public function toArray()
    {
        $toArray = static function ($value) use (&$toArray) {
            if ($value instanceof self) {
                return $value->toArray();
            }

            return \is_array($value) ? \array_map($toArray, $value) : $value;
        };

        return \array_map($toArray, $this->_values);
    }

    /**
     * @return string the object as formatted JSON
     */
    public function toJSON()
    {
        return \json_encode($this->toArray(), \JSON_PRETTY_PRINT);
    }

    /**
     * @return null|ApiResponse the response of the request that returned the object
     */
    public function getLastResponse()
    {
        return $this->_lastResponse;
    }

    /**
     * @param ApiResponse $resp
     */
    public function setLastResponse($resp)
    {
        $this->_lastResponse = $resp;
    }

    /**
     * @return bool whether the API answered that the object is deleted
     */
    public function isDeleted()
    {
        return true === ($this->_values['deleted'] ?? false);
    }
}
