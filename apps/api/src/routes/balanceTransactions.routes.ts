import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter } from '../utils/ListHelper';

import { CanAccessAccount } from '../modules/PlatformAccess';
import { RegisterExpansions } from '../utils/Expand';
import { OptionalConnectedAccount } from '../middleware/Authorization';
import { BalanceTransactionType } from '@zoneless/shared-types';
import {
  accountModule,
  balanceTransactionModule,
  references,
} from '../Modules';

const router = express.Router();

RegisterExpansions('balance_transaction', {
  source: references.BalanceTransactionSource('source'),
});

/**
 * GET /v1/balance_transactions
 * List all balance transactions
 */
router.get(
  '/',
  OptionalConnectedAccount(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    // Platforms may pass Zoneless-Account to list a connected account's transactions
    const accountId = req.connectedAccount?.id ?? req.user.account;

    Logger.info('Listing balance transactions', {
      accountId,
      onBehalf: !!req.connectedAccount,
    });

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const type = req.query.type as BalanceTransactionType | undefined;
    const source = req.query.source as string | undefined;
    const currency = req.query.currency as string | undefined;
    const payout = req.query.payout as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);

    const result = await balanceTransactionModule.ListBalanceTransactions({
      account: accountId,
      limit,
      startingAfter,
      endingBefore,
      created,
      type,
      source,
      currency,
      payout,
    });

    Logger.info('Balance transactions listed successfully', {
      accountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

/**
 * GET /v1/balance_transactions/:id
 * Retrieve a balance transaction
 */
router.get(
  '/:id',
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const userAccountId = req.user.account;
    const transactionId = req.params.id;

    Logger.info('Retrieving balance transaction', {
      accountId: userAccountId,
      transactionId,
    });

    const transaction = await balanceTransactionModule.GetBalanceTransaction(
      transactionId
    );

    if (!transaction) {
      throw AppError.Missing(
        ERRORS.BALANCE_TRANSACTION_NOT_FOUND,
        transactionId
      );
    }

    // Direct ownership check
    if (transaction.account === userAccountId) {
      Logger.info('Balance transaction retrieved successfully', {
        accountId: userAccountId,
        transactionId,
      });
      return res.json(transaction);
    }

    // Platform hierarchy check - look up the transaction owner's account
    const transactionOwnerAccount = await accountModule.GetAccount(
      transaction.account
    );

    if (
      transactionOwnerAccount &&
      CanAccessAccount(userAccountId, transactionOwnerAccount)
    ) {
      Logger.info('Balance transaction retrieved successfully', {
        accountId: userAccountId,
        transactionId,
      });
      return res.json(transaction);
    }

    throw AppError.Missing(ERRORS.BALANCE_TRANSACTION_NOT_FOUND, transactionId);
  })
);

export default router;
