<?php

namespace Zoneless\Exception;

/**
 * Thrown when an idempotency key is used again with other parameters, or while its first request is still running.
 */
class IdempotencyException extends ApiErrorException {}
