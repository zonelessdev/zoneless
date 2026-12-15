// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Coupon, CouponDeleted } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateCouponInput,
  ExpandableInput,
  ListCouponsInput,
  UpdateCouponInput,
} from './Inputs';

export class Coupons extends BaseResource {
  /**
   * Creates a coupon that takes off a percentage, in `percent_off`, or an amount, in `amount_off` and `currency`. What it takes off cannot be changed afterwards. A percentage is rounded to the nearest cent, and an amount that is more than the total makes it zero.
   *
   * @see https://docs.zoneless.com/coupons/create
   */
  create(options?: RequestExtraOptions): Promise<Coupon>;
  create(
    params?: CreateCouponInput,
    options?: RequestExtraOptions
  ): Promise<Coupon>;
  create(params?: object, options?: RequestExtraOptions): Promise<Coupon> {
    return this.Send<Coupon>('POST', `/coupons`, params, options);
  }

  /**
   * Returns a list of your coupons, the newest first.
   *
   * @see https://docs.zoneless.com/coupons/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Coupon>;
  list(
    params?: ListCouponsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Coupon>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<Coupon> {
    return this.SendList<Coupon>(`/coupons`, params, options);
  }

  /**
   * Updates the name or the metadata of a coupon. What it takes off, and its limits, cannot be changed.
   *
   * @see https://docs.zoneless.com/coupons/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Coupon>;
  update(
    id: string,
    params?: UpdateCouponInput,
    options?: RequestExtraOptions
  ): Promise<Coupon>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Coupon> {
    return this.Send<Coupon>('POST', `/coupons/${id}`, params, options);
  }

  /**
   * Retrieves the coupon with the given ID.
   *
   * @see https://docs.zoneless.com/coupons/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Coupon>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Coupon>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Coupon> {
    return this.Send<Coupon>('GET', `/coupons/${id}`, params, options);
  }

  /**
   * Deletes a coupon and turns its promotion codes off. No new discount can be given with it. One that was given stays, on a Checkout Session that is still open too. Once a coupon is deleted, its ID can be used for a new one.
   *
   * @see https://docs.zoneless.com/coupons/delete
   */
  del(id: string, options?: RequestExtraOptions): Promise<CouponDeleted>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<CouponDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CouponDeleted> {
    return this.Send<CouponDeleted>(
      'DELETE',
      `/coupons/${id}`,
      params,
      options
    );
  }
}
