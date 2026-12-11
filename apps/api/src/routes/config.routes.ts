/**
 * Config routes for platform configuration and deposit information.
 *
 * In multi-tenant mode:
 * - /v1/config returns platform info based on context (token or auth)
 * - /v1/config/deposit-info returns the authenticated platform's wallet
 */

import * as express from 'express';
import { PublicConfig, DepositInfo, Account } from '@zoneless/shared-types';
import { GetPlatformAccountId } from '../modules/PlatformAccess';
import { ValidateApiKey } from '../middleware/AuthMiddleware';
import { RequirePlatform } from '../middleware/Authorization';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ReadCredential } from '../utils/Credential';
import { ERRORS } from '../utils/Errors';
import { VerifyToken } from '../utils/Token';
import { GetJwtSecret, GetAppConfig } from '../modules/AppConfig';
import { SolanaExplorerUrl } from '../modules/chains/Solana';
import {
  accountLinkModule,
  accountModule,
  apiKeyModule,
  externalWalletModule,
} from '../Modules';

const router = express.Router();

/**
 * Helper to build PublicConfig from a platform account.
 */
function BuildPublicConfig(platformAccount: Account | null): PublicConfig {
  const { livemode, settlement_rail } = GetAppConfig();
  const settlement = settlement_rail ?? 'simulated';

  if (!platformAccount) {
    return {
      object: 'config',
      platform_name: 'Zoneless',
      platform_logo_url: '',
      terms_url: '',
      privacy_url: '',
      livemode,
      settlement,
    };
  }

  return {
    object: 'config',
    platform_name:
      platformAccount.settings?.dashboard?.display_name ||
      platformAccount.business_profile?.name ||
      'Platform',
    platform_logo_url: platformAccount.settings?.branding?.logo || '',
    terms_url: platformAccount.settings?.terms_url || '',
    privacy_url: platformAccount.settings?.privacy_url || '',
    livemode,
    settlement,
  };
}

/**
 * Helper to get platform account from an account ID.
 * Returns the platform that owns this account (or the account itself if it's a platform).
 */
async function GetPlatformAccount(accountId: string): Promise<Account | null> {
  const account = await accountModule.GetAccount(accountId);
  if (!account) return null;

  const platformId = GetPlatformAccountId(account);
  if (platformId === accountId) {
    return account; // This account IS the platform
  }

  return accountModule.GetAccount(platformId);
}

/**
 * GET /v1/config
 * Retrieve what brands the dashboard and the onboarding pages
 *
 * Public, since the onboarding pages load it before anyone has signed in.
 */
router.get(
  '/',
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    let platformAccount: Account | null = null;

    // Priority 1: AccountLink token (for onboarding pages)
    const { token } = req.query;
    if (typeof token === 'string' && token) {
      // Look up the AccountLink (works even if consumed)
      const accountLink = await accountLinkModule.GetAccountLinkByToken(token);
      if (accountLink) {
        platformAccount = await GetPlatformAccount(accountLink.account);
      }
    }

    // Priority 2: Auth header (for authenticated dashboard)
    if (!platformAccount) {
      const credential = ReadCredential(req);

      if (credential) {
        try {
          let accountId: string | null = null;

          if (credential.type === 'session') {
            const decoded = VerifyToken(credential.token, GetJwtSecret()) as {
              account_id: string;
            };
            accountId = decoded.account_id;
          } else {
            const apiKey = await apiKeyModule.GetApiKeyByToken(
              credential.token
            );
            if (apiKey?.status === 'active') {
              accountId = apiKey.account;
            }
          }

          if (accountId) {
            platformAccount = await GetPlatformAccount(accountId);
          }
        } catch {
          // Auth failed - return default config
        }
      }
    }

    res.json(BuildPublicConfig(platformAccount));
  })
);

/**
 * GET /v1/config/deposit-info
 * Retrieve where to send a deposit to the platform's wallet
 */
router.get(
  '/deposit-info',
  ValidateApiKey,
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformWallet = await externalWalletModule.GetDefaultWallet(
      req.user.account
    );

    if (!platformWallet) {
      throw new AppError(
        'No wallet configured for this platform. Please complete setup first.',
        ERRORS.VALIDATION_ERROR.status,
        'no_wallet_configured'
      );
    }

    const depositInfo: DepositInfo = {
      object: 'deposit_info',
      wallet_address: platformWallet.wallet_address,
      network: 'solana',
      currency: 'usdc',
      explorer_url: SolanaExplorerUrl('address', platformWallet.wallet_address),
    };

    res.json(depositInfo);
  })
);

export default router;
