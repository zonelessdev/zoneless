<?php

namespace Zoneless\Service;

/**
 * What every service of the client is built on.
 */
abstract class AbstractService
{
    /** @var \Zoneless\ZonelessClientInterface */
    protected $client;

    /**
     * @param \Zoneless\ZonelessClientInterface $client
     */
    public function __construct($client)
    {
        $this->client = $client;
    }

    /**
     * @return \Zoneless\ZonelessClientInterface the client the service sends its requests through
     */
    public function getClient()
    {
        return $this->client;
    }

    /**
     * @param 'delete'|'get'|'post' $method
     * @param string $path
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\ZonelessObject
     */
    protected function request($method, $path, $params, $opts)
    {
        return $this->getClient()->request($method, $path, $params, $opts);
    }

    /**
     * @param 'get' $method
     * @param string $path
     * @param null|array<string, mixed> $params
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\ZonelessObject>
     */
    protected function requestCollection($method, $path, $params, $opts)
    {
        return $this->getClient()->requestCollection($method, $path, $params, $opts);
    }

    /**
     * Fills the `%s` of a path with IDs.
     *
     * @param string $basePath
     * @param string ...$ids
     *
     * @return string
     */
    protected function buildPath($basePath, ...$ids)
    {
        foreach ($ids as $id) {
            if (null === $id || '' === \trim($id)) {
                throw new \Zoneless\Exception\InvalidArgumentException('The resource ID cannot be null or whitespace.');
            }
        }

        return \sprintf($basePath, ...\array_map('\urlencode', $ids));
    }
}
