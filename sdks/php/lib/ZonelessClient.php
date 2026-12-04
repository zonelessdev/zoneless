<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * The client of the Zoneless API. Each of its properties is a service:
 * `$client->customers->create([...])`.
 *
 * @property \Zoneless\Service\CustomerService $customers
 */
class ZonelessClient extends BaseZonelessClient
{
    /** @var null|Service\CoreServiceFactory */
    private $coreServiceFactory;

    /**
     * @param string $name
     *
     * @return null|Service\AbstractService|Service\AbstractServiceFactory
     */
    public function __get($name)
    {
        return $this->getService($name);
    }

    /**
     * @param string $name
     *
     * @return null|Service\AbstractService|Service\AbstractServiceFactory
     */
    public function getService($name)
    {
        if (null === $this->coreServiceFactory) {
            $this->coreServiceFactory = new Service\CoreServiceFactory($this);
        }

        return $this->coreServiceFactory->getService($name);
    }
}
