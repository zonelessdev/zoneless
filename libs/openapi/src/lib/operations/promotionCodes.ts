import {
  CreatePromotionCodeSchema,
  ListPromotionCodesSchema,
  UpdatePromotionCodeSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { COUPON_EXAMPLE } from '../resources/coupons';
import { PROMOTION_CODE_EXAMPLE } from '../resources/promotionCodes';

const TAG = 'Promotion Codes';
const PROMOTION_CODE = { promotion_code: PROMOTION_CODE_EXAMPLE.id };

export const PROMOTION_CODE_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/promotion_codes',
    tag: TAG,
    summary: 'Create a promotion code',
    description:
      'Creates a promotion code for a coupon. What you leave out has no limit, except that a code expires when its coupon does.',
    body: CreatePromotionCodeSchema,
    response: { type: 'PromotionCode' },
    example: {
      params: {
        promotion: { type: 'coupon', coupon: COUPON_EXAMPLE.id },
        code: PROMOTION_CODE_EXAMPLE.code,
      },
    },
    returns: 'Returns the `Promotion Code` object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/create',
  },
  {
    method: 'post',
    path: '/v1/promotion_codes/{promotion_code}',
    tag: TAG,
    summary: 'Update a promotion code',
    description:
      'Turns a promotion code off or on, or updates its metadata. Nothing else of it can be changed. A code that is off cannot be entered at checkout; a discount that was given with it stays.',
    body: UpdatePromotionCodeSchema,
    response: { type: 'PromotionCode' },
    example: { path: PROMOTION_CODE, params: { active: false } },
    returns: 'Returns the `Promotion Code` object if the update succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/update',
  },
  {
    method: 'get',
    path: '/v1/promotion_codes/{promotion_code}',
    tag: TAG,
    summary: 'Retrieve a promotion code',
    description:
      'Retrieves the promotion code with the given ID. To find one by the code a customer enters, [list the promotion codes](https://docs.zoneless.com/promotion-codes/list) with that `code`.',
    response: { type: 'PromotionCode' },
    example: { path: PROMOTION_CODE },
    returns:
      'Returns a `Promotion Code` object if a valid identifier was provided. Raises [an error](https://docs.zoneless.com/errors) otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/retrieve',
  },
  {
    method: 'get',
    path: '/v1/promotion_codes',
    tag: TAG,
    summary: 'List all promotion codes',
    description: 'Returns a list of your promotion codes, the newest first.',
    query: ListPromotionCodesSchema,
    response: { list: 'PromotionCode' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` promotion codes. If no more promotion codes are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/list',
  },
];
