/**
 * @fileOverview TopUp API routes
 *
 * Top-ups represent incoming deposits to a platform's balance.
 * These endpoints match Stripe's TopUp API structure.
 */

import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter, ParseTimestampFilter } from '../utils/ListHelper';
import { db } from '../modules/Database';
import { GetTopUpMonitor, TopUpMonitor } from '../modules/TopUpMonitor';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateRequest } from '../middleware/ValidateRequest';
import { CreateTopUpSchema, UpdateTopUpSchema } from '@zoneless/shared-schemas';
import { TopUp as TopUpType } from '@zoneless/shared-types';
import { RegisterExpansions } from '../utils/Expand';
import { references, topUpModule } from '../Modules';

const router = express.Router();

RegisterExpansions('topup', {
  balance_transaction: references.BalanceTransaction('balance_transaction'),
});

// ─────────────────────────────────────────────────────────────────────────────
// Platform-only utility endpoints (must be defined before :id routes)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * POST /v1/topups/check-deposits
 * Check for deposits
 */
router.post(
  '/check-deposits',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Checking for new deposits', { platformAccountId });

    const monitor = new TopUpMonitor(db);
    const response = await monitor.CheckDepositsForAccount(
      platformAccountId,
      1 // Check only the most recent signature to minimize RPC calls
    );

    Logger.info('Deposit check completed', {
      platformAccountId,
      processed: response.processed,
      errors: response.errors,
      topUpIds: response.topups.map((t) => t.id),
    });

    res.json(response);
  })
);

/**
 * POST /v1/topups/poll
 * Poll every wallet for new deposits
 *
 * @deprecated Use POST /v1/topups/check-deposits, which checks the wallet of
 * one platform.
 */
router.post(
  '/poll',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    Logger.info('Manual top-up poll triggered', {
      platformAccountId: req.user.account,
    });

    const monitor = GetTopUpMonitor(db);
    const result = await monitor.ManualPoll();

    Logger.info('Manual top-up poll completed', result);

    res.json({
      message: 'Poll completed',
      processed: result.processed,
      errors: result.errors,
    });
  })
);

/**
 * GET /v1/topups/monitor/status
 * Retrieve the status of the top-up monitor
 */
router.get(
  '/monitor/status',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const monitor = GetTopUpMonitor(db);

    res.json({
      running: monitor.IsRunning(),
      enabled: TopUpMonitor.IsEnabled(),
      poll_interval_ms: TopUpMonitor.GetPollInterval(),
      platform_account: req.user.account,
    });
  })
);

/**
 * POST /v1/topups
 * Create a top-up
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateTopUpSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating top-up', {
      amount: req.body.amount,
      currency: req.body.currency,
      platformAccountId,
    });

    const topUp = await topUpModule.Create(req.body, platformAccountId);

    Logger.info('Top-up created', { topUpId: topUp.id });

    res.json(topUp);
  })
);

/**
 * GET /v1/topups
 * List all top-ups
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const account = req.user.account;

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const status = req.query.status as TopUpType['status'] | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);
    const amount = ParseTimestampFilter(
      req.query as Record<string, unknown>,
      'amount'
    );

    const result = await topUpModule.ListTopUps({
      account,
      limit,
      startingAfter,
      endingBefore,
      created,
      status,
      ranges: { amount },
    });

    res.json(result);
  })
);

/**
 * GET /v1/topups/:id
 * Retrieve a top-up
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const topUpId = req.params.id;
    const platformAccountId = req.user.account;

    const topUp = await topUpModule.GetOwnedTopUp(topUpId, platformAccountId);

    res.json(topUp);
  })
);

/**
 * POST /v1/topups/:id
 * Update a top-up
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateTopUpSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const topUpId = req.params.id;
    const platformAccountId = req.user.account;

    // Verify the top-up exists and belongs to this platform
    await topUpModule.GetOwnedTopUp(topUpId, platformAccountId);

    Logger.info('Updating top-up', { topUpId });

    const topUp = await topUpModule.UpdateTopUp(topUpId, req.body);

    if (!topUp) {
      throw AppError.From(ERRORS.TOPUP_NOT_FOUND);
    }

    Logger.info('Top-up updated', { topUpId });

    res.json(topUp);
  })
);

/**
 * POST /v1/topups/:id/cancel
 * Cancel a top-up
 */
router.post(
  '/:id/cancel',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const topUpId = req.params.id;
    const platformAccountId = req.user.account;

    // Verify the top-up exists and belongs to this platform
    await topUpModule.GetOwnedTopUp(topUpId, platformAccountId);

    Logger.info('Canceling top-up', { topUpId });

    const topUp = await topUpModule.Cancel(topUpId);

    Logger.info('Top-up canceled', { topUpId });

    res.json(topUp);
  })
);

export default router;
