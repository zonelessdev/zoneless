<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class PriceService extends AbstractService
{
    /**
     * Returns a list of your prices. The prices are returned sorted by creation
     * date, with the most recently created prices appearing first.
     *
     * @see https://docs.zoneless.com/prices/list
     *
     * @param null|array{active?: bool, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, currency?: string, ending_before?: string, expand?: string[], limit?: int, lookup_keys?: string[], product?: string, recurring?: array{interval?: string, meter?: string, usage_type?: string}, starting_after?: string, type?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Price>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/prices', $params, $opts);
    }

    /**
     * Creates a new price for an existing product.
     *
     * @see https://docs.zoneless.com/prices/create
     *
     * @param null|array{active?: bool, billing_scheme?: string, currency: string, currency_options?: array<string, array{custom_unit_amount?: array{enabled?: bool, maximum?: int, minimum?: int, preset?: int}, tax_behavior?: string, tiers?: array{flat_amount?: int, flat_amount_decimal?: string, unit_amount?: int, unit_amount_decimal?: string, up_to: int}[], unit_amount?: int, unit_amount_decimal?: string}>, custom_unit_amount?: array{enabled?: bool, maximum?: int, minimum?: int, preset?: int}, expand?: string[], lookup_key?: null|string, metadata?: null|array<string, null|string>, nickname?: null|string, product?: string, product_data?: array{active?: bool, metadata?: null|array<string, null|string>, name: string, statement_descriptor?: string, tax_code?: string, tax_details?: array{performance_location?: string, tax_code?: string}, unit_label?: string}, recurring?: array{interval: string, interval_count?: int, meter?: string, trial_period_days?: int, usage_type?: string}, tax_behavior?: string, tiers?: array{flat_amount?: int, flat_amount_decimal?: string, unit_amount?: int, unit_amount_decimal?: string, up_to: int}[], tiers_mode?: string, transfer_lookup_key?: bool, transform_quantity?: array{divide_by: int, round: string}, unit_amount?: int, unit_amount_decimal?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Price
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/prices', $params, $opts);
    }

    /**
     * Retrieves the price with the given ID.
     *
     * @see https://docs.zoneless.com/prices/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Price
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/prices/%s', $id), $params, $opts);
    }

    /**
     * Updates the specified price by setting the values of the parameters
     * passed. Any parameters not provided are left unchanged.
     *
     * @see https://docs.zoneless.com/prices/update
     *
     * @param string $id
     * @param null|array{active?: bool, currency_options?: array<string, array{custom_unit_amount?: array{enabled?: bool, maximum?: int, minimum?: int, preset?: int}, tax_behavior?: string, tiers?: array{flat_amount?: int, flat_amount_decimal?: string, unit_amount?: int, unit_amount_decimal?: string, up_to: int}[], unit_amount?: int, unit_amount_decimal?: string}>, expand?: string[], lookup_key?: null|string, metadata?: null|array<string, null|string>, nickname?: null|string, tax_behavior?: string, transfer_lookup_key?: bool} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Price
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/prices/%s', $id), $params, $opts);
    }
}
