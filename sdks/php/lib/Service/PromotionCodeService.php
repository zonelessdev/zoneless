<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class PromotionCodeService extends AbstractService
{
    /**
     * Returns a list of your promotion codes, the newest first.
     *
     * @see https://docs.zoneless.com/promotion-codes/list
     *
     * @param null|array{active?: bool, code?: string, coupon?: string, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, customer?: string, ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\PromotionCode>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/promotion_codes', $params, $opts);
    }

    /**
     * Creates a promotion code for a coupon. What you leave out has no limit,
     * except that a code expires when its coupon does.
     *
     * @see https://docs.zoneless.com/promotion-codes/create
     *
     * @param null|array{active?: bool, code?: string, customer?: string, expand?: string[], expires_at?: int, max_redemptions?: int, metadata?: null|array<string, null|string>, promotion: array{coupon?: string, type: string}, restrictions?: array{first_time_transaction?: bool, minimum_amount?: int, minimum_amount_currency?: string}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PromotionCode
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/promotion_codes', $params, $opts);
    }

    /**
     * Retrieves the promotion code with the given ID. To find one by the code a
     * customer enters, [list the promotion
     * codes](https://docs.zoneless.com/promotion-codes/list) with that `code`.
     *
     * @see https://docs.zoneless.com/promotion-codes/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PromotionCode
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/promotion_codes/%s', $id), $params, $opts);
    }

    /**
     * Turns a promotion code off or on, or updates its metadata. Nothing else
     * of it can be changed. A code that is off cannot be entered at checkout; a
     * discount that was given with it stays.
     *
     * @see https://docs.zoneless.com/promotion-codes/update
     *
     * @param string $id
     * @param null|array{active?: bool, expand?: string[], metadata?: null|array<string, null|string>} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\PromotionCode
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/promotion_codes/%s', $id), $params, $opts);
    }
}
