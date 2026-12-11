<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class PaymentIntentService extends AbstractService
{
    /**
     * Returns a list of PaymentIntents.
     *
     * @see https://docs.zoneless.com/payment-intents/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, customer?: string, customer_account?: string, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\PaymentIntent>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/payment_intents', $params, $opts);
    }

    /**
     * Lists all line items under `amount_details` for a given PaymentIntent.
     *
     * @see https://docs.zoneless.com/payment-intents/amount-details-line-items
     *
     * @param string $parentId
     * @param null|array{ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\PaymentIntentAmountDetailsLineItem>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function allAmountDetailsLineItems($parentId, $params = null, $opts = null)
    {
        return $this->requestCollection('get', $this->buildPath('/v1/payment_intents/%s/amount_details_line_items', $parentId), $params, $opts);
    }

    /**
     * Cancels a PaymentIntent whose status is `requires_payment_method`,
     * `requires_capture`, `requires_confirmation`, `requires_action`, or (in
     * rare cases) `processing`. After cancellation, no additional charges are
     * made and operations on the PaymentIntent fail with an error.
     *
     * @see https://docs.zoneless.com/payment-intents/cancel
     *
     * @param string $id
     * @param null|array{cancellation_reason?: string, expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PaymentIntent
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/payment_intents/%s/cancel', $id), $params, $opts);
    }

    /**
     * Creates a PaymentIntent object. After creation, attach a payment method
     * and confirm the PaymentIntent to continue the payment. Create exactly one
     * PaymentIntent per order or checkout session.
     *
     * @see https://docs.zoneless.com/payment-intents/create
     *
     * @param null|array{amount: int, amount_details?: array{discount_amount?: int, enforce_arithmetic_validation?: bool, line_items?: array{discount_amount?: int, product_code?: string, product_name: string, quantity: int, tax?: array{total_tax_amount: int}, unit_cost: int, unit_of_measure?: string}[], shipping?: array{amount?: int, from_postal_code?: string, to_postal_code?: string}, tax?: array{total_tax_amount: int}}, application_fee_amount?: null|int, automatic_payment_methods?: array{allow_redirects?: string, enabled: bool}, capture_method?: string, confirm?: bool, confirmation_method?: string, confirmation_token?: string, currency?: string, customer?: string, customer_account?: string, description?: null|string, error_on_requires_action?: bool, excluded_payment_method_types?: string[], expand?: string[], hooks?: array{inputs?: array{tax?: array{calculation: string}}}, mandate?: string, mandate_data?: array{customer_acceptance: array{accepted_at?: int, offline?: array<string, mixed>, online?: array{ip_address: string, user_agent: string}, type: string}}, metadata?: null|array<string, null|string>, off_session?: bool|string, on_behalf_of?: string, payment_details?: array{customer_reference?: string, order_reference?: string}, payment_method?: string, payment_method_configuration?: string, payment_method_data?: array{allow_redisplay?: string, billing_details?: array{address?: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, email?: string, name?: string, phone?: string, tax_id?: string}, crypto?: array<string, mixed>, metadata?: null|array<string, null|string>, shared_payment_granted_token?: string, type?: string}, payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[], radar_options?: array{session?: string}, receipt_email?: null|string, return_url?: string, setup_future_usage?: null|string, shipping?: null|array{address: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, carrier?: string, name: string, phone?: string, tracking_number?: string}, statement_descriptor?: null|string, statement_descriptor_suffix?: null|string, transfer_data?: array{amount?: int, description?: string, destination: string, metadata?: array<string, string>, payment_data?: array{description?: string, metadata?: array<string, string>}}, transfer_group?: string, use_stripe_sdk?: bool} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PaymentIntent
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/payment_intents', $params, $opts);
    }

    /**
     * Retrieves the details of a PaymentIntent that has previously been
     * created.
     *
     * @see https://docs.zoneless.com/payment-intents/retrieve
     *
     * @param string $id
     * @param null|array{client_secret?: string, expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PaymentIntent
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/payment_intents/%s', $id), $params, $opts);
    }

    /**
     * Updates properties on a PaymentIntent object without confirming. A
     * PaymentIntent can only be updated while its status is
     * `requires_payment_method`, `requires_confirmation`, or `requires_action`.
     *
     * @see https://docs.zoneless.com/payment-intents/update
     *
     * @param string $id
     * @param null|array{amount?: int, amount_details?: array{discount_amount?: int, enforce_arithmetic_validation?: bool, line_items?: array{discount_amount?: int, product_code?: string, product_name: string, quantity: int, tax?: array{total_tax_amount: int}, unit_cost: int, unit_of_measure?: string}[], shipping?: array{amount?: int, from_postal_code?: string, to_postal_code?: string}, tax?: array{total_tax_amount: int}}, application_fee_amount?: null|int, capture_method?: string, currency?: string, customer?: string, customer_account?: string, description?: null|string, excluded_payment_method_types?: string[], expand?: string[], hooks?: array{inputs?: array{tax?: array{calculation: string}}}, metadata?: null|array<string, null|string>, payment_details?: array{customer_reference?: string, order_reference?: string}, payment_method?: string, payment_method_configuration?: string, payment_method_data?: array{allow_redisplay?: string, billing_details?: array{address?: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, email?: string, name?: string, phone?: string, tax_id?: string}, crypto?: array<string, mixed>, metadata?: null|array<string, null|string>, shared_payment_granted_token?: string, type?: string}, payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[], receipt_email?: null|string, setup_future_usage?: null|string, shipping?: null|array{address: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, carrier?: string, name: string, phone?: string, tracking_number?: string}, statement_descriptor?: null|string, statement_descriptor_suffix?: null|string, transfer_data?: array{amount?: int, description?: string, metadata?: array<string, string>, payment_data?: array{description?: string, metadata?: array<string, string>}}, transfer_group?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PaymentIntent
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/payment_intents/%s', $id), $params, $opts);
    }
}
