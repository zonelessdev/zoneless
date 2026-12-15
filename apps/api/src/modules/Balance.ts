/**
 * @fileOverview Methods for Balances
 *
 * Handles balance retrieval and updates for accounts.
 * Emits 'balance.available' events when funds are added to a balance.
 *
 *
 * @module Balance
 */

import { ClientSession } from 'mongoose';
import {
  Balance as BalanceType,
  BalanceAmount,
  BalanceDetails,
  BalanceTransaction as BalanceTransactionType,
  Payout,
  Refund,
} from '@zoneless/shared-types';
import { CreateBalanceTransactionInput } from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateId } from '../utils/IdGenerator';
import { Database } from './Database';
import { EventService } from './EventService';
import { GetAppConfig } from './AppConfig';
import { GetPlatformAccountId } from './PlatformAccess';
import { AccountModule } from './Account';
import { BalanceTransactionModule } from './BalanceTransaction';
import { ExternalWalletModule } from './ExternalWallet';
import { GetSettlement, IsSimulatedSettlement } from './chains/Settlement';

/** An entry for the ledger, with the platform of its account. */
export type Posting = CreateBalanceTransactionInput & {
  platformAccountId: string;
  /** Refuse, with this message, an amount the available balance does not cover. */
  insufficientFunds?: string;
};

export class BalanceModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly accountModule: AccountModule;
  private readonly balanceTransactionModule: BalanceTransactionModule;

  constructor(db: Database, eventService?: EventService) {
    this.db = db;
    this.eventService = eventService || null;
    this.accountModule = new AccountModule(db);
    this.balanceTransactionModule = new BalanceTransactionModule(db);
  }

  /**
   * Puts an entry on the ledger and its amount on the available balance of
   * its account, within the transaction it is given. Money moves through
   * here, so that a balance changes only with the entry that says why. Once
   * the transaction is committed, an amount that was added is announced with
   * `balance.available`.
   */
  async Post(
    posting: Posting,
    session: ClientSession
  ): Promise<BalanceTransactionType> {
    const { insufficientFunds, ...entry } = posting;
    const balanceTransaction =
      this.balanceTransactionModule.BalanceTransactionObject(entry);
    const { account, amount, currency } = balanceTransaction;

    // Read within the transaction, so that what another request has done to
    // the balance since is not written over.
    const balance = await this.GetBalance(account, session);
    if (!balance) {
      throw AppError.From(ERRORS.BALANCE_NOT_FOUND);
    }

    const available =
      balance.available?.find((each) => each.currency === currency)?.amount ??
      0;
    if (insufficientFunds && available + amount < 0) {
      throw AppError.From(ERRORS.BALANCE_INSUFFICIENT, insufficientFunds);
    }

    await this.db.Set(
      'BalanceTransactions',
      balanceTransaction.id,
      balanceTransaction,
      session
    );
    const updated = this.UpdateBalance(balance, amount, currency, 'available');
    await this.db.Update(
      'Balances',
      updated.id,
      { available: updated.available },
      session
    );

    // The event is for funds that arrive, and not for funds that leave.
    const { eventService } = this;
    if (eventService && amount > 0) {
      this.db.AfterCommit(session, async () => {
        const credited = await this.GetBalance(account);
        if (credited) {
          await eventService.Emit('balance.available', account, credited);
        }
      });
    }

    return balanceTransaction;
  }

  /** Gives an account that has no balance yet one of zero. */
  async EnsureBalance(accountId: string): Promise<void> {
    if (!(await this.GetBalance(accountId))) {
      await this.CreateBalance(accountId);
    }
  }

  /**
   * Creates a new balance for an account.
   * Initializes with zero available and pending balances in USDC.
   *
   * @param accountId - The account ID to create a balance for
   * @returns The created balance
   */
  async CreateBalance(accountId: string): Promise<BalanceType> {
    // Get the account to determine the platform
    const account = await this.accountModule.GetAccount(accountId);
    const platformAccountId = account
      ? GetPlatformAccountId(account)
      : accountId;

    const balance = this.BalanceObject(accountId, platformAccountId);
    await this.db.Set('Balances', balance.id, balance);
    return balance;
  }

  /**
   * Creates a balance object with default values.
   *
   * @param accountId - The account ID
   * @param platformAccountId - The platform account ID that owns this resource
   * @returns A new balance object
   */
  BalanceObject(accountId: string, platformAccountId: string): BalanceType {
    const balance: BalanceType = {
      id: GenerateId('bal_z'),
      object: 'balance',
      account: accountId,
      platform_account: platformAccountId,
      livemode: GetAppConfig().livemode,
      available: [
        {
          amount: 0,
          currency: 'usdc',
        },
      ],
      pending: [
        {
          amount: 0,
          currency: 'usdc',
        },
      ],
    };
    return balance;
  }

  /**
   * Retrieves the balance for an account.
   *
   * @param accountId - The account ID to get the balance for
   * @param session - Optional MongoDB session for transactions
   * @returns The balance or null if not found
   */
  async GetBalance(
    accountId: string,
    session?: ClientSession
  ): Promise<BalanceType | null> {
    const balances = await this.db.Find<BalanceType>(
      'Balances',
      'account',
      accountId,
      session
    );
    if (balances && balances.length > 0) {
      return balances[0];
    }
    return null;
  }

  /**
   * Updates a balance by adding/subtracting an amount from available or pending.
   * This method modifies the balance object in memory - call SaveBalance to persist.
   *
   * @param balanceData - The current balance data
   * @param amount - The amount to add (positive) or subtract (negative)
   * @param currency - The currency code
   * @param type - Whether to update 'available' or 'pending' balance
   * @returns The updated balance object
   */
  UpdateBalance(
    balanceData: BalanceType,
    amount: number,
    currency: string,
    type: 'available' | 'pending'
  ): BalanceType {
    const targetArray: BalanceAmount[] =
      type === 'available'
        ? balanceData.available || []
        : balanceData.pending || [];
    let currencyFound = false;

    for (const balanceAmount of targetArray) {
      if (balanceAmount.currency === currency) {
        balanceAmount.amount += amount;
        // Update source_types if present
        if (balanceAmount.source_types?.wallet !== undefined) {
          balanceAmount.source_types.wallet += amount;
        }
        currencyFound = true;
        break;
      }
    }
    if (!currencyFound) {
      targetArray.push({
        amount: amount,
        currency: currency,
      });
    }

    if (type === 'available') {
      balanceData.available = targetArray;
    } else {
      balanceData.pending = targetArray;
    }

    return balanceData;
  }

  /**
   * Saves a balance to the database and optionally emits a balance.available event.
   *
   * @param balance - The balance to save
   * @param emitEvent - Whether to emit a balance.available event (default: true)
   * @param session - Optional MongoDB session for transactions
   */
  async SaveBalance(
    balance: BalanceType,
    emitEvent = true,
    session?: ClientSession
  ): Promise<void> {
    await this.db.Update(
      'Balances',
      balance.id,
      {
        available: balance.available,
        pending: balance.pending,
      },
      session
    );

    // Emit balance.available event if EventService is configured
    if (emitEvent && this.eventService) {
      await this.eventService.Emit(
        'balance.available',
        balance.account,
        balance
      );
    }
  }

  /**
   * Retrieves a detailed balance view for a platform account.
   * Combines on-chain wallet balances (USDC + SOL) with internal ledger data
   * and the total owed to connected accounts.
   *
   * @param platformAccountId - The platform account ID
   * @returns Detailed balance breakdown or null if no wallet/balance found
   */
  async GetBalanceDetails(
    platformAccountId: string
  ): Promise<BalanceDetails | null> {
    const externalWalletModule = new ExternalWalletModule(this.db);
    const wallets = await externalWalletModule.GetExternalWalletsByAccount(
      platformAccountId
    );
    const wallet = wallets.find((w) => w.default_for_currency) || wallets[0];

    if (!wallet) return null;

    const settlement = GetSettlement();
    const [
      walletUsdc,
      walletSol,
      platformBalance,
      connectedOwed,
      refundsWaiting,
      payoutsWaiting,
    ] = await Promise.all([
      IsSimulatedSettlement()
        ? Promise.resolve(0)
        : settlement.GetUSDCBalance(wallet.wallet_address),
      IsSimulatedSettlement()
        ? Promise.resolve(0)
        : settlement.GetSOLBalance(wallet.wallet_address),
      this.GetBalance(platformAccountId),
      this.GetConnectedAccountsOwed(platformAccountId),
      this.GetWaiting('Refunds', platformAccountId, [
        'requires_action',
        'pending',
      ]),
      this.GetWaiting('Payouts', platformAccountId, [
        'pending',
        'processing',
        'in_transit',
      ]),
    ]);

    const available =
      platformBalance?.available?.find((b) => b.currency === 'usdc')?.amount ??
      0;
    const pending =
      platformBalance?.pending?.find((b) => b.currency === 'usdc')?.amount ?? 0;

    return {
      object: 'balance_details',
      // With no wallet to read, it holds what the balances say it should.
      wallet_usdc: IsSimulatedSettlement()
        ? (available + connectedOwed + refundsWaiting + payoutsWaiting) / 100
        : walletUsdc,
      wallet_sol: walletSol,
      connected_accounts_owed: connectedOwed,
      platform_available: available,
      platform_pending: pending,
      refunds_waiting: refundsWaiting,
      payouts_waiting: payoutsWaiting,
      wallet_address: wallet.wallet_address,
    };
  }

  /**
   * Sums the available + pending USDC balance across all connected accounts
   * belonging to a platform via a MongoDB aggregation pipeline.
   * Returns a single number without pulling documents into memory.
   *
   * @param platformAccountId - The platform account ID
   * @returns Total owed in cents
   */
  async GetConnectedAccountsOwed(platformAccountId: string): Promise<number> {
    const result = await this.db.Aggregate<{ total: number }>('Balances', [
      {
        $match: {
          platform_account: platformAccountId,
          account: { $ne: platformAccountId },
        },
      },
      {
        $addFields: {
          _usdcAvailable: {
            $reduce: {
              input: { $ifNull: ['$available', []] },
              initialValue: 0,
              in: {
                $cond: [
                  { $eq: ['$$this.currency', 'usdc'] },
                  { $add: ['$$value', '$$this.amount'] },
                  '$$value',
                ],
              },
            },
          },
          _usdcPending: {
            $reduce: {
              input: { $ifNull: ['$pending', []] },
              initialValue: 0,
              in: {
                $cond: [
                  { $eq: ['$$this.currency', 'usdc'] },
                  { $add: ['$$value', '$$this.amount'] },
                  '$$value',
                ],
              },
            },
          },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: { $add: ['$_usdcAvailable', '$_usdcPending'] } },
        },
      },
    ]);

    return result.length > 0 ? result[0].total : 0;
  }

  /**
   * Sums the refunds or the payouts of a platform that a balance has paid
   * for, and whose USDC is still in its wallet or may be: those that wait to
   * be signed, and those whose transaction has not been confirmed. `statuses`
   * are the ones that say so.
   */
  private async GetWaiting(
    collection: 'Refunds' | 'Payouts',
    platformAccountId: string,
    statuses: (Payout | Refund)['status'][]
  ): Promise<number> {
    const [waiting] = await this.db.Aggregate<{ total: number }>(collection, [
      {
        $match: {
          platform_account: platformAccountId,
          status: { $in: statuses },
        },
      },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    return waiting?.total ?? 0;
  }

  /**
   * Synchronises the platform's internal balance with the on-chain USDC wallet.
   * Adjusts the available balance so that:
   *   platform_available =
   *     wallet_usdc_cents - connected_accounts_owed - refunds_waiting
   *     - payouts_waiting
   *
   * Only adjusts if there is a discrepancy. Emits a balance.available event
   * when the balance has grown.
   *
   * @param platformAccountId - The platform account ID
   * @returns The updated balance details after sync
   */
  async SyncBalance(platformAccountId: string): Promise<BalanceDetails | null> {
    const details = await this.GetBalanceDetails(platformAccountId);
    if (!details) return null;

    const walletUsdcCents = Math.round(details.wallet_usdc * 100);
    const expectedAvailable =
      walletUsdcCents -
      details.connected_accounts_owed -
      details.refunds_waiting -
      details.payouts_waiting;

    if (details.platform_available !== expectedAvailable) {
      const balance = await this.GetBalance(platformAccountId);
      if (!balance) return details;

      const usdcEntry = balance.available?.find((b) => b.currency === 'usdc');
      if (usdcEntry) {
        usdcEntry.amount = expectedAvailable;
        if (usdcEntry.source_types?.wallet !== undefined) {
          usdcEntry.source_types.wallet = expectedAvailable;
        }
      } else {
        balance.available = [
          ...(balance.available || []),
          { amount: expectedAvailable, currency: 'usdc' },
        ];
      }

      // Clear pending after sync - deposits have been accounted for
      const pendingUsdc = balance.pending?.find((b) => b.currency === 'usdc');
      if (pendingUsdc) {
        pendingUsdc.amount = 0;
      }

      await this.SaveBalance(
        balance,
        expectedAvailable > details.platform_available
      );

      return {
        ...details,
        platform_available: expectedAvailable,
        platform_pending: 0,
      };
    }

    return details;
  }
}
