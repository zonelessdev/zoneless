/**
 * What this instance pays the network on behalf of its platforms: the fee of a
 * checkout, and the deposits that accounts on the network are opened with. No
 * platform can spend more than its share of a day, and none of it is paid into
 * an account that gives it to somebody else.
 *
 * @module FeeSponsor
 */

import { Database } from './Database';
import { GetDailyFeeLimitLamports } from './AppConfig';
import type { Settlement } from './chains/Settlement';
import { Logger } from '../utils/Logger';
import { Now } from '../utils/Timestamp';

const SPENT = 'SponsoredFees';
const OPENED = 'SponsoredAccounts';

export class FeeSponsorModule {
  constructor(
    private readonly db: Database,
    private readonly solana: Settlement
  ) {}

  /**
   * Takes a cost off what a platform may spend today, and says whether it
   * could. The cost counts from here: a transaction that has been signed can
   * be sent by whoever holds it, and nothing says whether it will be.
   */
  async Reserve(
    platformAccountId: string,
    lamports: number,
    payer = this.solana.GetSponsorPublicKey()
  ): Promise<boolean> {
    if (lamports === 0) {
      return true;
    }
    if (!(await this.solana.CanAfford(payer, lamports))) {
      Logger.error('The wallet that pays network fees is out of SOL', {
        wallet: payer,
      });
      return false;
    }

    const date = new Date().toISOString().slice(0, 10);
    const id = `fees_${platformAccountId}_${date}`;
    await this.db.Insert(SPENT, id, {
      object: 'sponsored_fees',
      platform_account: platformAccountId,
      date,
      lamports: 0,
    });
    const reserved = await this.db.FindOneAndUpdateByFilter(
      SPENT,
      { id, lamports: { $lte: GetDailyFeeLimitLamports() - lamports } },
      { $inc: { lamports } }
    );
    if (!reserved) {
      Logger.warn('A platform has spent its network fees for the day', {
        platformAccountId,
      });
    }
    return !!reserved;
  }

  /**
   * Says whether the wallet a platform is paid into has a USDC account, and
   * opens one if it is the first this platform needs. The deposit goes to the
   * owner of the wallet when the account is closed, so a platform is given one
   * and opens any other itself, by having USDC sent to the wallet.
   */
  async OpenReceivingAccount(
    platformAccountId: string,
    wallet: string
  ): Promise<boolean> {
    if ((await this.solana.GetTokenAccountCents(wallet)) !== null) {
      return true;
    }

    const first = await this.db.Insert(OPENED, platformAccountId, {
      object: 'sponsored_account',
      wallet_address: wallet,
      created: Now(),
    });
    if (!first) {
      return false;
    }

    const cost = await this.solana.TokenAccountCost();
    const opened = (await this.Reserve(platformAccountId, cost))
      ? await this.solana.OpenTokenAccount(wallet)
      : { ok: false };
    if (opened.ok) {
      return true;
    }
    Logger.error('Could not open the USDC account of a platform', {
      platformAccountId,
      wallet,
      error: opened.failure_message,
    });
    // One that may yet open has been given.
    if (!opened.unknown) {
      await this.db.Delete(OPENED, platformAccountId);
    }
    return false;
  }
}
