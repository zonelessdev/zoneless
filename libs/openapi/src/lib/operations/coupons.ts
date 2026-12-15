import {
  CreateCouponSchema,
  ListCouponsSchema,
  UpdateCouponSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { COUPON_EXAMPLE } from '../resources/coupons';

const TAG = 'Coupons';
const COUPON = { coupon: COUPON_EXAMPLE.id };

export const COUPON_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/coupons',
    tag: TAG,
    summary: 'Create a coupon',
    description:
      'Creates a coupon that takes off a percentage, in `percent_off`, or an amount, in `amount_off` and `currency`. What it takes off cannot be changed afterwards. A percentage is rounded to the nearest cent, and an amount that is more than the total makes it zero.',
    body: CreateCouponSchema,
    response: { type: 'Coupon' },
    example: { params: { percent_off: 15, name: 'Harvest sale' } },
    returns: 'Returns the `Coupon` object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/create',
  },
  {
    method: 'post',
    path: '/v1/coupons/{coupon}',
    tag: TAG,
    summary: 'Update a coupon',
    description:
      'Updates the name or the metadata of a coupon. What it takes off, and its limits, cannot be changed.',
    body: UpdateCouponSchema,
    response: { type: 'Coupon' },
    example: { path: COUPON, params: { name: 'Late harvest sale' } },
    returns: 'Returns the `Coupon` object if the update succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/update',
  },
  {
    method: 'get',
    path: '/v1/coupons/{coupon}',
    tag: TAG,
    summary: 'Retrieve a coupon',
    description: 'Retrieves the coupon with the given ID.',
    response: { type: 'Coupon' },
    example: { path: COUPON },
    returns:
      'Returns a `Coupon` object if a valid identifier was provided. Raises [an error](https://docs.zoneless.com/errors) otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/retrieve',
  },
  {
    method: 'get',
    path: '/v1/coupons',
    tag: TAG,
    summary: 'List all coupons',
    description: 'Returns a list of your coupons, the newest first.',
    query: ListCouponsSchema,
    response: { list: 'Coupon' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` coupons. If no more coupons are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/list',
  },
  {
    method: 'delete',
    path: '/v1/coupons/{coupon}',
    tag: TAG,
    summary: 'Delete a coupon',
    description:
      'Deletes a coupon and turns its promotion codes off. No new discount can be given with it. One that was given stays, on a Checkout Session that is still open too. Once a coupon is deleted, its ID can be used for a new one.',
    response: { type: 'CouponDeleted' },
    example: { path: COUPON },
    returns:
      'Returns an object with a `deleted` parameter on success. If the coupon does not exist, this call raises [an error](https://docs.zoneless.com/errors).',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/delete',
  },
];
