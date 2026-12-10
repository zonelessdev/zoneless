import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';
import { CreateAccountLinkSchema } from '@zoneless/shared-schemas';
import { accountLinkModule, accountModule } from '../Modules';
import { OwnedByPlatform } from '../modules/PlatformAccess';

const router = express.Router();

/**
 * POST /v1/account_links
 *
 * Creates an AccountLink object that includes a single-use Zoneless URL
 * that the platform can redirect their user to in order to take them
 * through the Connect Onboarding flow.
 *
 * @see https://docs.stripe.com/api/account_links/create
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateAccountLinkSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const { account, type, refresh_url, return_url } = req.body;

    // Verify the account belongs to this platform
    OwnedByPlatform(
      await accountModule.GetAccount(account),
      platformAccountId,
      ERRORS.NO_SUCH_CONNECTED_ACCOUNT
    );

    Logger.info('Creating account link', {
      account,
      type,
    });

    const accountLink = await accountLinkModule.CreateAccountLink(
      account,
      type,
      refresh_url,
      return_url
    );

    Logger.info('Account link created', {
      url: accountLink.url,
      expiresAt: accountLink.expires_at,
    });

    res.json(accountLink);
  })
);

export default router;
