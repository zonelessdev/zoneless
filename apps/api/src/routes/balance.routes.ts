/**
 * @fileOverview Balance routes
 *
 * Handles retrieving balance information for accounts.
 * Supports both direct balance retrieval and on behalf of connected accounts.
 */

import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';

import {
  OptionalConnectedAccount,
  RequirePlatform,
} from '../middleware/Authorization';
import { balanceModule } from '../Modules';

const router = express.Router();

/**
 * GET /v1/balance
 * Retrieve balance
 */
router.get(
  '/',
  OptionalConnectedAccount(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    // Use connected account if specified (platform acting on behalf of connected account)
    // Otherwise use the authenticated user's account
    const accountId = req.connectedAccount?.id ?? req.user.account;
    const isOnBehalf = !!req.connectedAccount;

    Logger.info('Retrieving balance', {
      accountId,
      onBehalf: isOnBehalf,
      requestingAccount: req.user.account,
    });

    const balance = await balanceModule.GetBalance(accountId);

    if (!balance) {
      throw AppError.From(ERRORS.BALANCE_NOT_FOUND);
    }

    Logger.info('Balance retrieved successfully', {
      accountId,
      onBehalf: isOnBehalf,
    });

    res.json(balance);
  })
);

/**
 * GET /v1/balance/details
 * Retrieve the platform's balance beside what its wallet holds
 */
router.get(
  '/details',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const accountId = req.user.account;

    Logger.info('Retrieving balance details', { accountId });

    const details = await balanceModule.GetBalanceDetails(accountId);

    if (!details) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'No wallet configured. Please complete setup first.'
      );
    }

    Logger.info('Balance details retrieved', { accountId });

    res.json(details);
  })
);

/**
 * POST /v1/balance/sync
 * Set the platform's balance from what its wallet holds
 */
router.post(
  '/sync',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const accountId = req.user.account;

    Logger.info('Syncing balance', { accountId });

    const details = await balanceModule.SyncBalance(accountId);

    if (!details) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'No wallet configured. Please complete setup first.'
      );
    }

    Logger.info('Balance synced', { accountId });

    res.json(details);
  })
);

export default router;
