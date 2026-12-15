/**
 * @fileOverview Charge routes
 *
 * Handles creating, retrieving, updating, listing, and capturing charges.
 */

import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter } from '../utils/ListHelper';

import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';

import {
  CreateChargeSchema,
  CreateChargeRefundSchema,
  ListChargeRefundsSchema,
  UpdateChargeSchema,
  UpdateRefundSchema,
  CaptureChargeSchema,
} from '@zoneless/shared-schemas';
import { RegisterExpansions } from '../utils/Expand';
import {
  chargeModule,
  customerModule,
  paymentIntentModule,
  references,
  refundModule,
} from '../Modules';

const router = express.Router();

RegisterExpansions('charge', {
  'transfer_data.destination': references.Account('transfer_data.destination'),
  balance_transaction: references.BalanceTransaction('balance_transaction'),
  failure_balance_transaction: references.BalanceTransaction(
    'failure_balance_transaction'
  ),
  on_behalf_of: references.Account('on_behalf_of'),
  source_transfer: references.Transfer('source_transfer'),
  transfer: references.Transfer('transfer'),
  customer: {
    sourcePath: 'customer',
    targetObject: 'customer',
    BatchLoad: (ids, ctx) => customerModule.BatchGet(ids, ctx.platformAccount),
  },
  payment_intent: {
    sourcePath: 'payment_intent',
    targetObject: 'payment_intent',
    BatchLoad: (ids, ctx) =>
      paymentIntentModule.BatchGet(ids, ctx.platformAccount),
  },
  refunds: {
    sourcePath: 'refunds',
    targetObject: 'refund',
    embeddedList: true,
    BatchLoad: async () => new Map(),
  },
});

/**
 * POST /v1/charges
 * Create a charge
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateChargeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating Charge', {
      platformAccountId,
      fields: Object.keys(req.body),
    });

    const charge = await chargeModule.CreateCharge(platformAccountId, req.body);

    Logger.info('Charge created successfully', {
      chargeId: charge.id,
      status: charge.status,
      captured: charge.captured,
    });

    res.json(charge);
  })
);

/**
 * POST /v1/charges/:id/capture
 * Capture a charge
 */
router.post(
  '/:id/capture',
  RequirePlatform(),
  ValidateRequest(CaptureChargeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    await chargeModule.GetOwnedCharge(id, platformAccountId);

    Logger.info('Capturing Charge', {
      chargeId: id,
      fields: Object.keys(req.body),
    });

    const capturedCharge = await chargeModule.CaptureCharge(id, req.body);

    Logger.info('Charge captured successfully', {
      chargeId: capturedCharge.id,
      amountCaptured: capturedCharge.amount_captured,
    });

    res.json(capturedCharge);
  })
);

/**
 * POST /v1/charges/:id/refund
 * Refund a charge, and give the charge back
 */
router.post(
  '/:id/refund',
  RequirePlatform(),
  ValidateRequest(CreateChargeRefundSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { id } = req.params;

    await refundModule.CreateRefund(req.user.account, {
      ...req.body,
      charge: id,
    });

    res.json(await chargeModule.RetrieveCharge(id));
  })
);

/**
 * POST /v1/charges/:id/refunds
 * Create a refund of a charge
 */
router.post(
  '/:id/refunds',
  RequirePlatform(),
  ValidateRequest(CreateChargeRefundSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await refundModule.CreateRefund(req.user.account, {
        ...req.body,
        charge: req.params.id,
      })
    );
  })
);

/**
 * GET /v1/charges/:id/refunds
 * List the refunds of a charge
 */
router.get(
  '/:id/refunds',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    const { limit, starting_after, ending_before } = ValidateQuery(
      ListChargeRefundsSchema,
      req
    );

    const refunds = await refundModule.ListRefunds(req.user.account, {
      charge: id,
      limit,
      startingAfter: starting_after,
      endingBefore: ending_before,
    });

    res.json({ ...refunds, url: `/v1/charges/${id}/refunds` });
  })
);

/**
 * POST /v1/charges/:id/refunds/:refund
 * Update a refund of a charge
 */
router.post(
  '/:id/refunds/:refund',
  RequirePlatform(),
  ValidateRequest(UpdateRefundSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { id, refund } = req.params;

    await refundModule.GetOwnedRefund(refund, req.user.account, id);

    res.json(
      await refundModule.UpdateRefund(refund, req.user.account, req.body)
    );
  })
);

/**
 * GET /v1/charges/:id/refunds/:refund
 * Retrieve a refund of a charge
 */
router.get(
  '/:id/refunds/:refund',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { id, refund } = req.params;

    res.json(await refundModule.GetOwnedRefund(refund, req.user.account, id));
  })
);

/**
 * POST /v1/charges/:id
 * Update a charge
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateChargeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    await chargeModule.GetOwnedCharge(id, platformAccountId);

    Logger.info('Updating Charge', {
      chargeId: id,
      fields: Object.keys(req.body),
    });

    const updatedCharge = await chargeModule.UpdateCharge(id, req.body);

    Logger.info('Charge updated successfully', {
      chargeId: updatedCharge.id,
    });

    res.json(updatedCharge);
  })
);

/**
 * GET /v1/charges/:id
 * Retrieve a charge
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    await chargeModule.GetOwnedCharge(id, platformAccountId);

    const charge = await chargeModule.RetrieveCharge(id);

    res.json(charge);
  })
);

/**
 * GET /v1/charges
 * List all charges
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Listing Charges', { platformAccountId });

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);

    const customer = req.query.customer as string | undefined;
    const paymentIntent = req.query.payment_intent as string | undefined;
    const transferGroup = req.query.transfer_group as string | undefined;

    const result = await chargeModule.ListCharges({
      account: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      created,
      customer,
      payment_intent: paymentIntent,
      transfer_group: transferGroup,
    });

    Logger.info('Charges listed successfully', {
      platformAccountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

export default router;
