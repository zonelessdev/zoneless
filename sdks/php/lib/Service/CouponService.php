<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class CouponService extends AbstractService
{
    /**
     * Returns a list of your coupons, the newest first.
     *
     * @see https://docs.zoneless.com/coupons/list
     *
     * @param null|array{created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, starting_after?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Coupon>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/coupons', $params, $opts);
    }

    /**
     * Creates a coupon that takes off a percentage, in `percent_off`, or an
     * amount, in `amount_off` and `currency`. What it takes off cannot be
     * changed afterwards. A percentage is rounded to the nearest cent, and an
     * amount that is more than the total makes it zero.
     *
     * @see https://docs.zoneless.com/coupons/create
     *
     * @param null|array{amount_off?: int, applies_to?: array{products?: string[]}, currency?: string, duration?: string, duration_in_months?: int, expand?: string[], id?: string, max_redemptions?: int, metadata?: null|array<string, null|string>, name?: string, percent_off?: float, redeem_by?: int} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Coupon
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/coupons', $params, $opts);
    }

    /**
     * Deletes a coupon and turns its promotion codes off. No new discount can
     * be given with it. One that was given stays, on a Checkout Session that is
     * still open too. Once a coupon is deleted, its ID can be used for a new
     * one.
     *
     * @see https://docs.zoneless.com/coupons/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Coupon
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/coupons/%s', $id), $params, $opts);
    }

    /**
     * Retrieves the coupon with the given ID.
     *
     * @see https://docs.zoneless.com/coupons/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Coupon
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/coupons/%s', $id), $params, $opts);
    }

    /**
     * Updates the name or the metadata of a coupon. What it takes off, and its
     * limits, cannot be changed.
     *
     * @see https://docs.zoneless.com/coupons/update
     *
     * @param string $id
     * @param null|array{expand?: string[], metadata?: null|array<string, null|string>, name?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Coupon
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/coupons/%s', $id), $params, $opts);
    }
}
