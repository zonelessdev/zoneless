/**
 * Stripe-shaped test helpers. Simulated settlement only.
 */

import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateRequest } from '../middleware/ValidateRequest';
import { CompleteSimulatedCheckoutSchema } from '@zoneless/shared-schemas';
import {
  IsSimulatedSettlement,
  SIMULATED_TEST_WALLET,
} from '../modules/chains/Settlement';
import {
  checkoutPaymentModule,
  checkoutSessionModule,
  topUpModule,
} from '../Modules';

const router = express.Router();

function AssertSimulatedSettlement(): void {
  if (!IsSimulatedSettlement()) {
    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      'Test helpers are only available in simulated test mode'
    );
  }
}

/**
 * POST /v1/test_helpers/checkout/sessions/:id/complete
 * Complete a Checkout Session as its simulated wallet would
 */
router.post(
  '/checkout/sessions/:id/complete',
  RequirePlatform(),
  ValidateRequest(CompleteSimulatedCheckoutSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    AssertSimulatedSettlement();

    const session = await checkoutSessionModule.GetOwnedCheckoutSession(
      req.params.id,
      req.user.account
    );

    const { payer_wallet: payerWallet, ...details } =
      CompleteSimulatedCheckoutSchema.parse(req.body);

    // Hosted Checkout opens with the session's email already filled in.
    const completed = await checkoutPaymentModule.CompleteSimulatedCheckout(
      session.url_slug,
      payerWallet ?? SIMULATED_TEST_WALLET,
      {
        ...details,
        email: details.email ?? session.customer_email ?? undefined,
      }
    );
    res.json(completed);
  })
);

/**
 * POST /v1/test_helpers/treasury/topups
 * Add test USDC to the platform's balance
 */
router.post(
  '/treasury/topups',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    AssertSimulatedSettlement();

    const amount = Number(req.body?.amount);
    const topUp = await topUpModule.CreateSimulatedDeposit(
      amount,
      req.user.account
    );
    res.status(201).json(topUp);
  })
);

export default router;
