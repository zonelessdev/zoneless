<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class SubscriptionService extends AbstractService
{
    /**
     * By default, returns a list of subscriptions that have not been canceled.
     * To list canceled subscriptions, specify `status=canceled`.
     *
     * @see https://docs.zoneless.com/subscriptions/list
     *
     * @param null|array{automatic_tax?: array{enabled: bool}, collection_method?: string, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, current_period_end?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, current_period_start?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, customer?: string, customer_account?: string, ending_before?: string, expand?: string[], limit?: int, price?: string, starting_after?: string, status?: string, test_clock?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Subscription>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/subscriptions', $params, $opts);
    }

    /**
     * Cancels a customer's subscription immediately. The customer will not be
     * charged again for the subscription. After cancellation, any outstanding
     * invoices remain open and must be paid separately.
     *
     * @see https://docs.zoneless.com/subscriptions/cancel
     *
     * @param string $id
     * @param null|array{cancellation_details?: array{comment?: string, feedback?: string}, expand?: string[], invoice_now?: bool, prorate?: bool} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/subscriptions/%s', $id), $params, $opts);
    }

    /**
     * Creates a new subscription on an existing customer. Each customer can
     * have up to 500 active or scheduled subscriptions. With
     * `collection_method=charge_automatically`, the first invoice is finalized
     * as part of the request, and `payment_behavior` controls what happens if
     * that initial payment fails.
     *
     * @see https://docs.zoneless.com/subscriptions/create
     *
     * @param null|array{add_invoice_items?: (array{discountable?: bool, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[], metadata?: null|array<string, null|string>, period?: array{end: array{timestamp?: int, type: string}, start: array{timestamp?: int, type: string}}, price?: string, price_data?: array{currency: string, product: string, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, quantity?: int, tax_rates?: string[]})[], application_fee_percent?: null|float, automatic_tax?: array{enabled: bool, liability?: array{account?: string, type: string}}, backdate_start_date?: int, billing_cycle_anchor?: int, billing_cycle_anchor_config?: array{day_of_month: int, hour?: int, minute?: int, month?: int, second?: int}, billing_mode?: array{flexible?: array{proration_discounts?: string}, type: string}, billing_schedules?: array{applies_to?: array{price?: string, type: string}[], bill_until: array{duration?: array{interval: string, interval_count?: int}, timestamp?: int, type: string}, key?: string}[], billing_thresholds?: array{amount_gte?: int, reset_billing_cycle_anchor?: bool}, cancel_at?: null|mixed, cancel_at_period_end?: bool, collection_method?: string, currency?: string, customer?: string, customer_account?: string, days_until_due?: int, default_payment_method?: null|string, default_source?: null|string, default_tax_rates?: string[], description?: null|string, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[], expand?: string[], invoice_settings?: array{account_tax_ids?: string[], custom_fields?: array{name: string, value: string}[], description?: string, footer?: string, issuer?: array{account?: string, type: string}}, items: (array{billing_thresholds?: array{usage_gte: int}|string, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[], metadata?: null|array<string, null|string>, price?: string, price_data?: array{currency: string, product: string, recurring: array{interval: string, interval_count?: int}, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, quantity?: int, tax_rates?: string[]})[], metadata?: null|array<string, null|string>, off_session?: bool, on_behalf_of?: null|string, payment_behavior?: string, payment_settings?: array{payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[], save_default_payment_method?: string}, pending_invoice_item_interval?: null|array{interval: string, interval_count?: int}, proration_behavior?: string, transfer_data?: array{amount_percent?: float, destination: string}, trial_end?: int|string, trial_from_plan?: bool, trial_period_days?: int, trial_settings?: array{end_behavior: array{missing_payment_method?: string}}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/subscriptions', $params, $opts);
    }

    /**
     * Upgrades a subscription's billing mode from classic to flexible.
     *
     * @see https://docs.zoneless.com/subscriptions/migrate
     *
     * @param string $id
     * @param null|array{billing_mode: array{flexible?: array{proration_discounts?: string}, type: string}, expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function migrate($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/subscriptions/%s/migrate', $id), $params, $opts);
    }

    /**
     * Resumes a paused subscription. Only subscriptions with
     * `collection_method=charge_automatically` can be resumed, and the
     * subscription must be in the `paused` status.
     *
     * @see https://docs.zoneless.com/subscriptions/resume
     *
     * @param string $id
     * @param null|array{billing_cycle_anchor?: string, expand?: string[], proration_behavior?: string, proration_date?: int} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function resume($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/subscriptions/%s/resume', $id), $params, $opts);
    }

    /**
     * Retrieves the subscription with the given ID.
     *
     * @see https://docs.zoneless.com/subscriptions/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/subscriptions/%s', $id), $params, $opts);
    }

    /**
     * Updates an existing subscription to match the specified parameters. When
     * changing prices or quantities, prorations are created by default; use
     * `proration_behavior` to control or disable this.
     *
     * @see https://docs.zoneless.com/subscriptions/update
     *
     * @param string $id
     * @param null|array{add_invoice_items?: (array{discountable?: bool, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[], metadata?: null|array<string, null|string>, period?: array{end: array{timestamp?: int, type: string}, start: array{timestamp?: int, type: string}}, price?: string, price_data?: array{currency: string, product: string, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, quantity?: int, tax_rates?: string[]})[], application_fee_percent?: null|float, automatic_tax?: array{enabled: bool, liability?: array{account?: string, type: string}}, billing_cycle_anchor?: string, billing_schedules?: array{applies_to?: array{price?: string, type: string}[], bill_until?: array{duration?: array{interval: string, interval_count?: int}, timestamp?: int, type: string}, key?: string}[], billing_thresholds?: array{amount_gte?: int, reset_billing_cycle_anchor?: bool}|string, cancel_at?: null|mixed, cancel_at_period_end?: bool, cancellation_details?: array{comment?: string, feedback?: string}, collection_method?: string, days_until_due?: int, default_payment_method?: null|string, default_source?: null|string, default_tax_rates?: string|string[], description?: null|string, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[]|string, expand?: string[], invoice_settings?: array{account_tax_ids?: string[], custom_fields?: array{name: string, value: string}[], description?: string, footer?: string, issuer?: array{account?: string, type: string}}, items?: (array{billing_thresholds?: array{usage_gte: int}|string, clear_usage?: bool, deleted?: bool, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[]|string, id?: string, metadata?: null|array<string, null|string>, price?: string, price_data?: array{currency: string, product: string, recurring: array{interval: string, interval_count?: int}, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, quantity?: int, tax_rates?: string|string[]})[], metadata?: null|array<string, null|string>, off_session?: bool, on_behalf_of?: null|string, pause_collection?: array{behavior: string, resumes_at?: int}|string, payment_behavior?: string, payment_settings?: array{payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[], save_default_payment_method?: string}, pending_invoice_item_interval?: null|array{interval: string, interval_count?: int}, proration_behavior?: string, proration_date?: int, transfer_data?: array{amount_percent?: float, destination: string}|string, trial_end?: int|string, trial_from_plan?: bool, trial_settings?: array{end_behavior: array{missing_payment_method?: string}}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Subscription
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/subscriptions/%s', $id), $params, $opts);
    }
}
