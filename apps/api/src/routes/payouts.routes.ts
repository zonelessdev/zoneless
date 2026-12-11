import * as express from 'express';
import { Present } from '../utils/Present';
import { AsyncHandler } from '../utils/AsyncHandler';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import {
  RequirePlatform,
  RequireResourceOwnership,
  RequireConnectedAccountOwnership,
  OptionalConnectedAccount,
} from '../middleware/Authorization';
import {
  CreatePayoutSchema,
  UpdatePayoutSchema,
  BuildPayoutsBatchSchema,
  BroadcastPayoutsBatchSchema,
  ListPayoutsSchema,
} from '@zoneless/shared-schemas';
import { RegisterExpansions } from '../utils/Expand';
import { payoutModule, references } from '../Modules';

const router = express.Router();

RegisterExpansions('payout', {
  balance_transaction: references.BalanceTransaction('balance_transaction'),
  destination: references.ExternalWallet('destination'),
  failure_balance_transaction: references.BalanceTransaction(
    'failure_balance_transaction'
  ),
});

/** Middleware to verify payout ownership and attach payout to request */
const requirePayoutOwnership = RequireResourceOwnership({
  fetchFn: (id: string) => payoutModule.GetPayout(id),
  notFoundError: ERRORS.PAYOUT_NOT_FOUND,
  requestKey: 'payout',
});

// Extend Request type for payout
declare global {
  namespace Express {
    interface Request {
      payout?: Awaited<ReturnType<typeof payoutModule.GetPayout>>;
    }
  }
}

/**
 * POST /v1/payouts
 * Create a payout
 */
router.post(
  '/',
  RequirePlatform(),
  RequireConnectedAccountOwnership(),
  ValidateRequest(CreatePayoutSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    // The connected account is verified by RequireConnectedAccountOwnership middleware
    const connectedAccount = Present(
      req.connectedAccount,
      'The connected account'
    ).id;

    const {
      amount,
      currency,
      destination,
      description,
      method,
      metadata,
      statement_descriptor,
    } = req.body;

    Logger.info('Processing payout request', {
      connectedAccount,
      amount,
      destination,
    });

    const payout = await payoutModule.CreatePayout(connectedAccount, {
      amount,
      currency: currency || 'usdc',
      destination,
      description,
      method: method || 'instant',
      metadata: metadata || {},
      statement_descriptor,
    });

    Logger.info('Payout created successfully', {
      payoutId: payout.id,
      amount: payout.amount,
      destination: payout.destination,
    });

    Logger.info('Payout created', {
      payoutId: payout.id,
      status: payout.status,
    });

    res.json(payout);
  })
);

/**
 * POST /v1/payouts/build
 * Build a payout batch
 */
router.post(
  '/build',
  RequirePlatform(),
  ValidateRequest(BuildPayoutsBatchSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const { payouts } = req.body;

    Logger.info('Building batch payout transaction', {
      platformAccountId,
      payoutCount: payouts.length,
    });

    const result = await payoutModule.BuildPayoutsBatch(platformAccountId, {
      payouts,
    });

    Logger.info('Batch payout transaction built successfully', {
      platformAccountId,
      payoutCount: result.payouts.length,
      totalAmount: result.total_amount,
      blockhash: result.blockhash,
    });

    res.json(result);
  })
);

/**
 * POST /v1/payouts/broadcast
 * Broadcast a payout batch
 */
router.post(
  '/broadcast',
  RequirePlatform(),
  ValidateRequest(BroadcastPayoutsBatchSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const { signed_transaction, payouts, blockhash, last_valid_block_height } =
      req.body;

    Logger.info('Broadcasting batch payout transaction', {
      platformAccountId,
      payoutCount: payouts.length,
    });

    const result = await payoutModule.BroadcastPayoutsBatch(platformAccountId, {
      signed_transaction,
      payouts,
      blockhash,
      last_valid_block_height,
    });

    Logger.info('Batch payout transaction broadcast completed', {
      platformAccountId,
      status: result.status,
      signature: result.signature,
      payoutCount: result.payouts.length,
    });

    res.json(result);
  })
);

/**
 * POST /v1/payouts/:id
 * Update a payout
 */
router.post(
  '/:id',
  requirePayoutOwnership,
  ValidateRequest(UpdatePayoutSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const id = req.params.id;
    const { metadata } = req.body;

    const updatedPayout = await payoutModule.UpdatePayout(id, { metadata });

    res.json(updatedPayout);
  })
);

/**
 * POST /v1/payouts/:id/cancel
 * Cancel a payout
 */
router.post(
  '/:id/cancel',
  requirePayoutOwnership,
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const id = req.params.id;

    Logger.info('Canceling payout', { payoutId: id });

    const canceledPayout = await payoutModule.CancelPayout(id);

    Logger.info('Payout canceled successfully', {
      payoutId: canceledPayout.id,
      amount: canceledPayout.amount,
    });

    res.json(canceledPayout);
  })
);

/**
 * GET /v1/payouts/:id
 * Retrieve a payout
 */
router.get(
  '/:id',
  requirePayoutOwnership,
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    // Payout is already fetched and validated by middleware
    res.json(req.payout);
  })
);

/**
 * GET /v1/payouts
 * List all payouts
 */
router.get(
  '/',
  OptionalConnectedAccount(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const query = ValidateQuery(ListPayoutsSchema, req);
    const options = {
      limit: query.limit ?? 10,
      startingAfter: query.starting_after,
      endingBefore: query.ending_before,
      status: query.status,
      destination: query.destination,
      created: query.created,
      arrivalDate: query.arrival_date,
    };

    // Platform acting on behalf of a connected account
    if (req.connectedAccount) {
      const result = await payoutModule.ListPayouts({
        account: req.connectedAccount.id,
        ...options,
      });

      res.json(result);
    } else if (req.user.platform) {
      // For platforms, get payouts for all connected accounts using platform_account
      const result = await payoutModule.ListPayoutsByPlatform({
        platformAccount: req.user.account,
        ...options,
      });

      res.json(result);
    } else {
      // Connected account - only their own payouts
      const result = await payoutModule.ListPayouts({
        account: req.user.account,
        ...options,
      });

      res.json(result);
    }
  })
);

export default router;
