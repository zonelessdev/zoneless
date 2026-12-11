<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class InvoiceItemService extends AbstractService
{
    /**
     * Returns a list of your invoice items. Invoice items are returned sorted
     * by creation date, with the most recently created invoice items appearing
     * first.
     *
     * @see https://docs.zoneless.com/invoiceitems/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, customer?: string, customer_account?: string, ending_before?: string, expand?: string[], invoice?: string, limit?: int, pending?: bool, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\InvoiceItem>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/invoiceitems', $params, $opts);
    }

    /**
     * Creates an item to be added to a draft invoice (up to 250 items per
     * invoice). If no invoice is specified, the item will be on the next
     * invoice created for the customer specified.
     *
     * @see https://docs.zoneless.com/invoiceitems/create
     *
     * @param null|array{amount?: int, currency?: string, customer?: string, customer_account?: string, description?: null|string, discountable?: bool, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[], expand?: string[], invoice?: string, metadata?: null|array<string, null|string>, period?: array{end: int, start: int}, price_data?: array{currency: string, product: string, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, pricing?: array{price?: string}, quantity?: int, quantity_decimal?: string, subscription?: string, tax_behavior?: string, tax_code?: null|string, tax_rates?: string[], unit_amount_decimal?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\InvoiceItem
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/invoiceitems', $params, $opts);
    }

    /**
     * Deletes an invoice item, removing it from an invoice. Deleting invoice
     * items is only possible when they're not attached to invoices, or if
     * they're attached to a draft invoice.
     *
     * @see https://docs.zoneless.com/invoiceitems/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\InvoiceItem
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/invoiceitems/%s', $id), $params, $opts);
    }

    /**
     * Retrieves the invoice item with the given ID.
     *
     * @see https://docs.zoneless.com/invoiceitems/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\InvoiceItem
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/invoiceitems/%s', $id), $params, $opts);
    }

    /**
     * Updates the amount or description of an invoice item on an upcoming
     * invoice. Updating an invoice item is only possible before the invoice
     * it's attached to is closed.
     *
     * @see https://docs.zoneless.com/invoiceitems/update
     *
     * @param string $id
     * @param null|array{amount?: int, description?: null|string, discountable?: bool, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[]|string, expand?: string[], metadata?: null|array<string, null|string>, period?: array{end: int, start: int}, price_data?: array{currency: string, product: string, tax_behavior?: string, unit_amount?: int, unit_amount_decimal?: string}, pricing?: array{price?: string}, quantity?: int, quantity_decimal?: string, tax_behavior?: string, tax_code?: null|string, tax_rates?: string|string[], unit_amount_decimal?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\InvoiceItem
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoiceitems/%s', $id), $params, $opts);
    }
}
