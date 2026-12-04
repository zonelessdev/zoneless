<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Util;

use Zoneless\Exception;

class ErrorRules
{
    /**
     * Which exception a response is, by its status and the type of its error:
     * [status, type, class]. Null stands for any status or any type. The first
     * rule that matches a response says so.
     */
    public const RULES = [
        [401, null, Exception\AuthenticationException::class],
        [403, null, Exception\PermissionException::class],
        [429, null, Exception\RateLimitException::class],
        [null, 'invalid_request_error', Exception\InvalidRequestException::class],
        [null, 'validation_error', Exception\InvalidRequestException::class],
        [null, 'idempotency_error', Exception\IdempotencyException::class],
        [400, null, Exception\InvalidRequestException::class],
        [404, null, Exception\InvalidRequestException::class],
    ];

    /** The exception for a response that no rule matches. */
    public const FALLBACK = Exception\UnknownApiErrorException::class;
}
