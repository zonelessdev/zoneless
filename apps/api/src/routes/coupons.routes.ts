import * as express from 'express';
import {
  CreateCouponSchema,
  ListCouponsSchema,
  UpdateCouponSchema,
} from '@zoneless/shared-schemas';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { AsyncHandler } from '../utils/AsyncHandler';
import { RegisterExpansions } from '../utils/Expand';
import { Logger } from '../utils/Logger';
import { couponModule } from '../Modules';
import { ToCoupon } from '../modules/Coupon';

const router = express.Router();

RegisterExpansions('coupon', {
  // Left out of a coupon unless it is expanded, so it is looked for by the
  // ID of the coupon.
  applies_to: {
    sourcePath: 'applies_to',
    idPath: 'id',
    targetObject: 'coupon_applies_to',
    BatchLoad: (ids, ctx) =>
      couponModule.BatchGetAppliesTo(ids, ctx.platformAccount),
  },
});

/**
 * POST /v1/coupons
 * Create a coupon
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateCouponSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const coupon = await couponModule.CreateCoupon(req.user.account, req.body);

    Logger.info('Coupon created', { couponId: coupon.id });

    res.json(coupon);
  })
);

/**
 * GET /v1/coupons
 * List all coupons
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { limit, starting_after, ending_before, created } = ValidateQuery(
      ListCouponsSchema,
      req
    );

    res.json(
      await couponModule.ListCoupons(req.user.account, {
        limit,
        startingAfter: starting_after,
        endingBefore: ending_before,
        created,
      })
    );
  })
);

/**
 * GET /v1/coupons/:coupon
 * Retrieve a coupon
 */
router.get(
  '/:coupon',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      ToCoupon(
        await couponModule.GetOwnedCoupon(req.params.coupon, req.user.account)
      )
    );
  })
);

/**
 * POST /v1/coupons/:coupon
 * Update a coupon
 */
router.post(
  '/:coupon',
  RequirePlatform(),
  ValidateRequest(UpdateCouponSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const coupon = await couponModule.UpdateCoupon(
      req.params.coupon,
      req.user.account,
      req.body
    );

    Logger.info('Coupon updated', { couponId: coupon.id });

    res.json(coupon);
  })
);

/**
 * DELETE /v1/coupons/:coupon
 * Delete a coupon
 */
router.delete(
  '/:coupon',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const deleted = await couponModule.DeleteCoupon(
      req.params.coupon,
      req.user.account
    );

    Logger.info('Coupon deleted', { couponId: deleted.id });

    res.json(deleted);
  })
);

export default router;
