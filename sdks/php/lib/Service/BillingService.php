<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class BillingService extends AbstractService
{
    /**
     * Returns whether the optional in-process billing monitor is enabled and
     * running on this API instance, along with its poll interval.
     *
     * When enabled, the API starts a loop that periodically runs the same
     * billing pass as `run_for_platform`, across all platforms on that
     * instance. Enable it with `BILLING_MONITOR_ENABLED=true` (the value must
     * be exactly `true`), and set the poll interval in milliseconds with
     * `BILLING_POLL_INTERVAL_MS` (default `60000`).
     *
     * @see https://docs.zoneless.com/billing/monitor-status
     *
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\BillingMonitorStatus
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function monitorStatus($params = null, $opts = null)
    {
        return $this->request('get', '/v1/billing/monitor/status', $params, $opts);
    }

    /**
     * Runs one billing pass for the authenticated platform: retries open
     * subscription invoices that are due for another attempt, then creates and
     * collects cycle invoices for subscriptions whose current period has ended.
     * Schedule this endpoint from your host, for example with cron.
     *
     * Each subscription is claimed with a short `billing_lock_until` window so
     * overlapping runners do not create duplicate cycle invoices. Failed
     * automatic payments move the subscription toward `past_due` and `unpaid`
     * after repeated attempts.
     *
     * @see https://docs.zoneless.com/billing/run_for_platform
     *
     * @param null|array{batch_size?: int} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\BillingRun
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function runForPlatform($params = null, $opts = null)
    {
        return $this->request('post', '/v1/billing/run_for_platform', $params, $opts);
    }
}
