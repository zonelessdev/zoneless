/**
 * @fileOverview Refund routes
 *
 * Handles creating, retrieving, updating, cancelling and listing refunds,
 * and sending them in a transaction the platform has signed.
 */

import * as express from 'express';
import {
  BroadcastRefundsBatchSchema,
  BuildRefundsBatchSchema,
  CreateRefundSchema,
  ListRefundsSchema,
  UpdateRefundSchema,
} from '@zoneless/shared-schemas';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { AsyncHandler } from '../utils/AsyncHandler';
import { RegisterExpansions } from '../utils/Expand';
import { Logger } from '../utils/Logger';
import {
  customerModule,
  paymentIntentModule,
  references,
  refundModule,
} from '../Modules';

const router = express.Router();

RegisterExpansions('refund', {
  balance_transaction: references.BalanceTransaction('balance_transaction'),
  charge: references.Charge('charge'),
  customer: {
    sourcePath: 'customer',
    targetObject: 'customer',
    BatchLoad: (ids, ctx) => customerModule.BatchGet(ids, ctx.platformAccount),
  },
  failure_balance_transaction: references.BalanceTransaction(
    'failure_balance_transaction'
  ),
  payment_intent: {
    sourcePath: 'payment_intent',
    targetObject: 'payment_intent',
    BatchLoad: (ids, ctx) =>
      paymentIntentModule.BatchGet(ids, ctx.platformAccount),
  },
});

/**
 * POST /v1/refunds
 * Create a refund
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateRefundSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const refund = await refundModule.CreateRefund(req.user.account, req.body);

    Logger.info('Refund created', {
      refundId: refund.id,
      chargeId: refund.charge,
      amount: refund.amount,
    });

    res.json(refund);
  })
);

/**
 * POST /v1/refunds/build
 * Build a refund batch
 */
router.post(
  '/build',
  RequirePlatform(),
  ValidateRequest(BuildRefundsBatchSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(await refundModule.BuildRefundsBatch(req.user.account, req.body));
  })
);

/**
 * POST /v1/refunds/broadcast
 * Broadcast a refund batch
 */
router.post(
  '/broadcast',
  RequirePlatform(),
  ValidateRequest(BroadcastRefundsBatchSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const result = await refundModule.BroadcastRefundsBatch(
      req.user.account,
      req.body
    );

    Logger.info('Refund transaction broadcast', {
      platformAccountId: req.user.account,
      status: result.status,
      signature: result.signature,
      refundCount: result.refunds.length,
    });

    res.json(result);
  })
);

/**
 * POST /v1/refunds/:id
 * Update a refund
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateRefundSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await refundModule.UpdateRefund(req.params.id, req.user.account, req.body)
    );
  })
);

/**
 * POST /v1/refunds/:id/cancel
 * Cancel a refund
 */
router.post(
  '/:id/cancel',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const refund = await refundModule.CancelRefund(
      req.params.id,
      req.user.account
    );

    Logger.info('Refund canceled', {
      refundId: refund.id,
      amount: refund.amount,
    });

    res.json(refund);
  })
);

/**
 * GET /v1/refunds/:id
 * Retrieve a refund
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await refundModule.GetOwnedRefund(req.params.id, req.user.account)
    );
  })
);

/**
 * GET /v1/refunds
 * List all refunds
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const {
      starting_after,
      ending_before,
      limit,
      created,
      charge,
      payment_intent,
      status,
    } = ValidateQuery(ListRefundsSchema, req);

    res.json(
      await refundModule.ListRefunds(req.user.account, {
        limit,
        startingAfter: starting_after,
        endingBefore: ending_before,
        created,
        charge,
        payment_intent,
        status,
      })
    );
  })
);

export default router;
