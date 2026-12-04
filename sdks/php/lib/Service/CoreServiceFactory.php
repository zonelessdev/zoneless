<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * Gives out the services of the client.
 *
 * @property CustomerService $customers
 */
class CoreServiceFactory extends AbstractServiceFactory
{
    private const CLASS_MAP = [
        'customers' => CustomerService::class,
    ];

    protected function getServiceClass($name)
    {
        return self::CLASS_MAP[$name] ?? null;
    }
}
