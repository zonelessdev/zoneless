<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Response from POST /v1/topups/check-deposits Returns the result of checking
 * the blockchain for new deposits.
 *
 * @property int $errors Number of errors encountered during processing.
 * @property string $message A human-readable message describing the result.
 * @property string $object String representing the object's type. Always `check_deposits_result`.
 * @property int $processed Number of new deposits successfully processed.
 * @property \Zoneless\Topup[] $topups Array of newly created `Top-up` objects for the detected deposits.
 */
class CheckDepositsResponse extends ApiResource
{
    public const OBJECT_NAME = 'check_deposits_result';
}
