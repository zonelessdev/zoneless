import * as express from 'express';
import {
  CreatePromotionCodeSchema,
  ListPromotionCodesSchema,
  UpdatePromotionCodeSchema,
} from '@zoneless/shared-schemas';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { AsyncHandler } from '../utils/AsyncHandler';
import { RegisterExpansions } from '../utils/Expand';
import { Logger } from '../utils/Logger';
import { customerModule, promotionCodeModule } from '../Modules';
import { ToPromotionCode } from '../modules/PromotionCode';

const router = express.Router();

RegisterExpansions('promotion_code', {
  customer: {
    sourcePath: 'customer',
    targetObject: 'customer',
    BatchLoad: (ids, ctx) => customerModule.BatchGet(ids, ctx.platformAccount),
  },
  // Looked for by the code, since the ID of its coupon may have gone to
  // another since.
  'promotion.coupon': {
    sourcePath: 'promotion.coupon',
    idPath: 'id',
    targetObject: 'coupon',
    BatchLoad: (ids, ctx) =>
      promotionCodeModule.BatchGetCoupons(ids, ctx.platformAccount),
  },
});

/**
 * POST /v1/promotion_codes
 * Create a promotion code
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreatePromotionCodeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const code = await promotionCodeModule.CreatePromotionCode(
      req.user.account,
      req.body
    );

    Logger.info('Promotion code created', { promotionCodeId: code.id });

    res.json(code);
  })
);

/**
 * GET /v1/promotion_codes
 * List all promotion codes
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const query = ValidateQuery(ListPromotionCodesSchema, req);

    res.json(
      await promotionCodeModule.ListPromotionCodes(req.user.account, {
        limit: query.limit,
        startingAfter: query.starting_after,
        endingBefore: query.ending_before,
        created: query.created,
        active: query.active,
        code: query.code,
        coupon: query.coupon,
        customer: query.customer,
      })
    );
  })
);

/**
 * GET /v1/promotion_codes/:promotion_code
 * Retrieve a promotion code
 */
router.get(
  '/:promotion_code',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      ToPromotionCode(
        await promotionCodeModule.GetOwnedPromotionCode(
          req.params.promotion_code,
          req.user.account
        )
      )
    );
  })
);

/**
 * POST /v1/promotion_codes/:promotion_code
 * Update a promotion code
 */
router.post(
  '/:promotion_code',
  RequirePlatform(),
  ValidateRequest(UpdatePromotionCodeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const code = await promotionCodeModule.UpdatePromotionCode(
      req.params.promotion_code,
      req.user.account,
      req.body
    );

    Logger.info('Promotion code updated', {
      promotionCodeId: code.id,
      active: code.active,
    });

    res.json(code);
  })
);

export default router;
