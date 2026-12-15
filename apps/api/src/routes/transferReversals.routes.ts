/**
 * @fileOverview Transfer reversal routes
 *
 * Handles creating, retrieving, updating and listing the reversals of a
 * transfer. They are the platform's alone: an account that was paid cannot
 * give the money back, nor change what is said of it.
 */

import * as express from 'express';
import {
  CreateTransferReversalSchema,
  ListTransferReversalsSchema,
  UpdateTransferReversalSchema,
} from '@zoneless/shared-schemas';
import {
  OptionalConnectedAccount,
  RequirePlatform,
} from '../middleware/Authorization';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import type { TransferOwner } from '../modules/Transfer';
import { AsyncHandler } from '../utils/AsyncHandler';
import { RegisterExpansions } from '../utils/Expand';
import { Logger } from '../utils/Logger';
import { references, transferReversalModule } from '../Modules';

const router = express.Router();

RegisterExpansions('transfer_reversal', {
  balance_transaction: references.BalanceTransaction('balance_transaction'),
  transfer: references.Transfer('transfer'),
});

RegisterExpansions('transfer', {
  reversals: {
    sourcePath: 'reversals',
    targetObject: 'transfer_reversal',
    embeddedList: true,
    BatchLoad: async () => new Map(),
  },
});

const OwnerOf = (req: express.Request): TransferOwner => ({
  platform: req.user.account,
  sender: req.connectedAccount?.id,
});

/**
 * POST /v1/transfers/:transfer/reversals
 * Create a transfer reversal
 */
router.post(
  '/:transfer/reversals',
  RequirePlatform(),
  OptionalConnectedAccount(),
  ValidateRequest(CreateTransferReversalSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const reversal = await transferReversalModule.CreateReversal(
      req.params.transfer,
      OwnerOf(req),
      req.body
    );

    Logger.info('Transfer reversed', {
      transferReversalId: reversal.id,
      transferId: req.params.transfer,
      amount: reversal.amount,
    });

    res.json(reversal);
  })
);

/**
 * GET /v1/transfers/:transfer/reversals
 * List all reversals
 */
router.get(
  '/:transfer/reversals',
  RequirePlatform(),
  OptionalConnectedAccount(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { limit, starting_after, ending_before } = ValidateQuery(
      ListTransferReversalsSchema,
      req
    );

    res.json(
      await transferReversalModule.ListReversals(
        req.params.transfer,
        OwnerOf(req),
        { limit, startingAfter: starting_after, endingBefore: ending_before }
      )
    );
  })
);

/**
 * GET /v1/transfers/:transfer/reversals/:id
 * Retrieve a transfer reversal
 */
router.get(
  '/:transfer/reversals/:id',
  RequirePlatform(),
  OptionalConnectedAccount(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await transferReversalModule.GetOwnedReversal(
        req.params.id,
        req.params.transfer,
        OwnerOf(req)
      )
    );
  })
);

/**
 * POST /v1/transfers/:transfer/reversals/:id
 * Update a transfer reversal
 */
router.post(
  '/:transfer/reversals/:id',
  RequirePlatform(),
  OptionalConnectedAccount(),
  ValidateRequest(UpdateTransferReversalSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await transferReversalModule.UpdateReversal(
        req.params.id,
        req.params.transfer,
        OwnerOf(req),
        req.body
      )
    );
  })
);

export default router;
