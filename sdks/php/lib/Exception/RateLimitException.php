<?php

namespace Zoneless\Exception;

/**
 * Thrown when too many requests reach the API too quickly.
 */
class RateLimitException extends InvalidRequestException {}
