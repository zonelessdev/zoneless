<?php

namespace Zoneless\Service;

/**
 * Gives out the services below a client or a namespace, each built when it is
 * first asked for.
 */
abstract class AbstractServiceFactory
{
    /** @var \Zoneless\ZonelessClientInterface */
    private $client;

    /** @var array<string, AbstractService|AbstractServiceFactory> */
    private $services = [];

    /**
     * @param \Zoneless\ZonelessClientInterface $client
     */
    public function __construct($client)
    {
        $this->client = $client;
    }

    /**
     * @param string $name
     *
     * @return null|class-string the class of the service with the name, if there is one
     */
    abstract protected function getServiceClass($name);

    /**
     * @param string $name
     *
     * @return null|AbstractService|AbstractServiceFactory
     */
    public function __get($name)
    {
        return $this->getService($name);
    }

    /**
     * @param string $name
     *
     * @return null|AbstractService|AbstractServiceFactory
     */
    public function getService($name)
    {
        $serviceClass = $this->getServiceClass($name);
        if (null === $serviceClass) {
            \trigger_error('Undefined property: ' . static::class . '::$' . $name);

            return null;
        }

        if (!isset($this->services[$name])) {
            $this->services[$name] = new $serviceClass($this->client);
        }

        return $this->services[$name];
    }
}
