<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service\Checkout;

/**
 * Gives out the services below `checkout`.
 *
 * @property SessionService $sessions
 */
class CheckoutServiceFactory extends \Zoneless\Service\AbstractServiceFactory
{
    private const CLASS_MAP = [
        'sessions' => SessionService::class,
    ];

    protected function getServiceClass($name)
    {
        return self::CLASS_MAP[$name] ?? null;
    }
}
