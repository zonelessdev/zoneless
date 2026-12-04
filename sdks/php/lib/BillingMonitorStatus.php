<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Response from GET /v1/billing/monitor/status. Reports whether the in-process
 * billing monitor is enabled and running.
 *
 * @property bool $enabled True when BILLING_MONITOR_ENABLED is set on the API instance.
 * @property string $object String representing the object's type. Always `billing.monitor_status`.
 * @property string $platform_account Platform account the request was authenticated as.
 * @property int $poll_interval_ms Configured poll interval in milliseconds.
 * @property bool $running True when the in-process monitor loop is active on this API instance.
 */
class BillingMonitorStatus extends ApiResource
{
    public const OBJECT_NAME = 'billing.monitor_status';
}
