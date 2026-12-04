<?php

namespace Zoneless;

use Zoneless\Util\Util;

/**
 * One page of a list. Iterate over it for the items of the page, or over
 * `autoPagingIterator()` for those of every page.
 *
 * @template TObject of ZonelessObject
 *
 * @template-implements \IteratorAggregate<TObject>
 *
 * @property string $object
 * @property string $url
 * @property bool $has_more
 * @property TObject[] $data
 */
class Collection extends ZonelessObject implements \IteratorAggregate
{
    public const OBJECT_NAME = 'list';

    /** @var array<string, mixed> */
    protected $filters = [];

    /**
     * @return array<string, mixed> the parameters the list was requested with
     */
    public function getFilters()
    {
        return $this->filters;
    }

    /**
     * @param null|array<string, mixed> $filters
     */
    public function setFilters($filters)
    {
        $this->filters = $filters ?: [];
    }

    #[\ReturnTypeWillChange]
    public function offsetGet($k)
    {
        if (\is_string($k)) {
            return parent::offsetGet($k);
        }

        throw new Exception\InvalidArgumentException("You tried to access the {$k} index, but Collection types only support string keys. (HINT: List calls return an object with a `data` (which is the data array). You likely want to call ->data[{$k}])");
    }

    /**
     * Requests the list again, with other parameters.
     *
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return Collection<TObject>
     *
     * @throws Exception\ApiErrorException
     */
    public function all($params = null, $opts = null)
    {
        $path = \parse_url((string) $this->url, \PHP_URL_PATH);
        if (!\is_string($path)) {
            throw new Exception\UnexpectedValueException("Could not parse list url into parts: {$this->url}");
        }

        $opts = $this->_opts->merge($opts);
        $requestor = new ApiRequestor($opts->apiKey, (string) $opts->apiBase);
        list($response, $opts->apiKey) = $requestor->request('get', $path, $params, $opts->headers, $opts->maxNetworkRetries);
        $opts->discardNonPersistentHeaders();

        $obj = Util::convertToZonelessObject($response->json, $opts);
        if (!$obj instanceof self) {
            throw new Exception\UnexpectedValueException('Expected type ' . self::class . ', got "' . \get_debug_type($obj) . '" instead.');
        }
        $obj->setLastResponse($response);
        $obj->setFilters($params);

        return $obj;
    }

    /**
     * @return int the number of items on this page
     */
    #[\ReturnTypeWillChange]
    public function count()
    {
        return \count($this->data);
    }

    /**
     * @return \ArrayIterator<int, TObject> the items of this page
     */
    #[\ReturnTypeWillChange]
    public function getIterator()
    {
        return new \ArrayIterator($this->data);
    }

    /**
     * @return \ArrayIterator<int, TObject> the items of this page, last first
     */
    public function getReverseIterator()
    {
        return new \ArrayIterator(\array_reverse($this->data));
    }

    /**
     * The items of this page and of every page after it, requested as they are
     * needed. A list requested with `ending_before` is walked backwards.
     *
     * @return \Generator<int, TObject>
     */
    public function autoPagingIterator()
    {
        $page = $this;
        $isBackwards = isset($this->filters['ending_before']) && !isset($this->filters['starting_after']);

        while (true) {
            foreach ($isBackwards ? $page->getReverseIterator() : $page as $item) {
                yield $item;
            }
            $page = $isBackwards ? $page->previousPage() : $page->nextPage();

            if ($page->isEmpty()) {
                break;
            }
        }
    }

    /**
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return Collection<TObject> a list with no items
     */
    public static function emptyCollection($opts = null)
    {
        return self::constructFrom(['data' => []], $opts);
    }

    /**
     * @return bool
     */
    public function isEmpty()
    {
        return empty($this->data);
    }

    /**
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return Collection<TObject> the page after this one, empty if this is the last
     */
    public function nextPage($params = null, $opts = null)
    {
        if (!$this->has_more) {
            return static::emptyCollection($opts);
        }

        $params = \array_merge($this->filters, ['starting_after' => $this->last()->id], $params ?: []);

        return $this->all($params, $opts);
    }

    /**
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|Util\RequestOptions $opts
     *
     * @return Collection<TObject> the page before this one, empty if this is the first
     */
    public function previousPage($params = null, $opts = null)
    {
        if (!$this->has_more) {
            return static::emptyCollection($opts);
        }

        $params = \array_merge($this->filters, ['ending_before' => $this->first()->id], $params ?: []);

        return $this->all($params, $opts);
    }

    /**
     * @return null|TObject
     */
    public function first()
    {
        return $this->data[0] ?? null;
    }

    /**
     * @return null|TObject
     */
    public function last()
    {
        return $this->data[\count($this->data) - 1] ?? null;
    }
}
