<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Response from POST /v1/billing/run_for_platform. Summarizes one billing pass
 * for the authenticated platform.
 *
 * @property \Zoneless\ZonelessObject[] $errors Per-subscription failure details from this pass.
 * @property int $failed Subscriptions that failed during processing. See `errors` for details.
 * @property string $object String representing the object's type. Always `billing.run`.
 * @property int $processed Total number of subscriptions considered in this pass (succeeded, failed, and skipped).
 * @property int $skipped Subscriptions skipped in this pass (for example, already claimed by another runner or not due).
 * @property int $succeeded Subscriptions that were successfully invoiced and collected in this pass.
 */
class BillingRun extends ApiResource
{
    public const OBJECT_NAME = 'billing.run';
}
