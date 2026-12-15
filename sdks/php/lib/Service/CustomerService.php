<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class CustomerService extends AbstractService
{
    /**
     * Returns a list of your customers. The customers are returned sorted by
     * creation date, with the most recent customers appearing first.
     *
     * @see https://docs.zoneless.com/customers/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, email?: string, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, test_clock?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Customer>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/customers', $params, $opts);
    }

    /**
     * Returns a list of the tax IDs of a customer, in the order they were
     * added.
     *
     * @see https://docs.zoneless.com/tax-ids/list
     *
     * @param string $parentId
     * @param null|array{ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\TaxId>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function allTaxIds($parentId, $params = null, $opts = null)
    {
        return $this->requestCollection('get', $this->buildPath('/v1/customers/%s/tax_ids', $parentId), $params, $opts);
    }

    /**
     * Creates a new customer object.
     *
     * @see https://docs.zoneless.com/customers/create
     *
     * @param null|array{address?: null|array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, balance?: int, business_name?: null|string, cash_balance?: array{settings?: array{reconciliation_mode?: string}}, description?: null|string, email?: null|string, expand?: string[], individual_name?: null|string, invoice_prefix?: string, invoice_settings?: array{custom_fields?: null|array{name: string, value: string}[], default_payment_method?: null|string, footer?: null|string, rendering_options?: null|array{amount_tax_display?: null|string, template?: null|string}}, metadata?: null|array<string, null|string>, name?: null|string, next_invoice_sequence?: int, payment_method?: string, phone?: null|string, preferred_locales?: string[], shipping?: null|array{address: array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, name: string, phone?: null|string}, source?: string, tax?: array{ip_address?: null|string, validate_location?: string}, tax_exempt?: null|string, tax_id_data?: array{type: string, value: string}[], test_clock?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Customer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/customers', $params, $opts);
    }

    /**
     * Creates a new tax ID for a customer, who can have up to five. A tax ID
     * cannot be changed: to correct one, delete it and create another.
     *
     * @see https://docs.zoneless.com/tax-ids/create
     *
     * @param string $parentId
     * @param null|array{expand?: string[], type: string, value: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TaxId
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function createTaxId($parentId, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/customers/%s/tax_ids', $parentId), $params, $opts);
    }

    /**
     * Permanently deletes a customer. It cannot be undone. Also immediately
     * cancels any active subscriptions on the customer.
     *
     * @see https://docs.zoneless.com/customers/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Customer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/customers/%s', $id), $params, $opts);
    }

    /**
     * Deletes a tax ID of a customer. The invoices it was copied onto keep it.
     *
     * @see https://docs.zoneless.com/tax-ids/delete
     *
     * @param string $parentId
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TaxId
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function deleteTaxId($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/customers/%s/tax_ids/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Retrieves a Customer object.
     *
     * @see https://docs.zoneless.com/customers/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Customer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/customers/%s', $id), $params, $opts);
    }

    /**
     * Retrieves the tax ID of a customer with the given ID.
     *
     * @see https://docs.zoneless.com/tax-ids/retrieve
     *
     * @param string $parentId
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\TaxId
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieveTaxId($parentId, $id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/customers/%s/tax_ids/%s', $parentId, $id), $params, $opts);
    }

    /**
     * Updates the specified customer by setting the values of the parameters
     * passed. Any parameters not provided are left unchanged.
     *
     * @see https://docs.zoneless.com/customers/update
     *
     * @param string $id
     * @param null|array{address?: null|array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, balance?: int, business_name?: null|string, cash_balance?: array{settings?: array{reconciliation_mode?: string}}, default_source?: string, description?: null|string, email?: null|string, expand?: string[], individual_name?: null|string, invoice_prefix?: string, invoice_settings?: array{custom_fields?: null|array{name: string, value: string}[], default_payment_method?: null|string, footer?: null|string, rendering_options?: null|array{amount_tax_display?: null|string, template?: null|string}}, metadata?: null|array<string, null|string>, name?: null|string, next_invoice_sequence?: int, phone?: null|string, preferred_locales?: string[], shipping?: null|array{address: array{city?: null|string, country?: null|string, line1?: null|string, line2?: null|string, postal_code?: null|string, state?: null|string}, name: string, phone?: null|string}, source?: string, tax?: array{ip_address?: null|string, validate_location?: string}, tax_exempt?: null|string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Customer
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/customers/%s', $id), $params, $opts);
    }
}
