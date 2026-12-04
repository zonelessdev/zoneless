<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service\Identity;

/**
 * Gives out the services below `identity`.
 *
 * @property VerificationSessionService $verificationSessions
 */
class IdentityServiceFactory extends \Zoneless\Service\AbstractServiceFactory
{
    private const CLASS_MAP = [
        'verificationSessions' => VerificationSessionService::class,
    ];

    protected function getServiceClass($name)
    {
        return self::CLASS_MAP[$name] ?? null;
    }
}
