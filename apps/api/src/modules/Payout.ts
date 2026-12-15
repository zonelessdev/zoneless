/**
 * @fileOverview Methods for Payouts
 *
 *
 * @module Payout
 */

import { ClientSession } from 'mongoose';
import { Present } from '../utils/Present';
import { Database, IsDuplicateKey, SETTLED } from './Database';
import { EventService } from './EventService';
import { ExtractChangedFields } from './Event';
import { BalanceModule } from './Balance';
import { ExternalWalletModule } from './ExternalWallet';
import { AccountModule } from './Account';
import { GetSettlement, IsSimulatedSettlement } from './chains/Settlement';
import { SolanaExplorerUrl, TransferRecipient } from './chains/Solana';
import { GetPlatformAccountId } from './PlatformAccess';
import { GetAppConfig } from './AppConfig';
import { GenerateId } from '../utils/IdGenerator';
import { Now } from '../utils/Timestamp';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import {
  Payout as PayoutType,
  PayoutFailureCode,
  PayoutBatchBuildResponse,
  PayoutBatchBroadcastResponse,
} from '@zoneless/shared-types';
import {
  ListHelper,
  ListOptions,
  ListResult,
  TimestampFilter,
} from '../utils/ListHelper';
import { IdOf, MergeMetadata, ValidateUpdate } from './Util';
import {
  CreatePayoutSchema,
  CreatePayoutInput,
  UpdatePayoutSchema,
  UpdatePayoutInput,
  BuildPayoutsBatchInput,
  BroadcastPayoutsBatchInput,
  IsRejectedAccountReason,
} from '@zoneless/shared-schemas';
import { IdentityLiteModule } from './identity/IdentityLite';

/**
 * Extended list options for payouts with additional filters
 */
export interface PayoutListOptions
  extends Omit<ListOptions, 'filters' | 'ranges'> {
  status?: PayoutType['status'];
  destination?: string;
  arrivalDate?: TimestampFilter;
}

/**
 * List options for fetching payouts by platform (using platform_account field)
 */
export interface PayoutPlatformListOptions
  extends Omit<PayoutListOptions, 'account'> {
  platformAccount: string;
}

/** What a transaction sent for payouts is kept under, apart from a deposit. */
const SentKey = (signature: string): string => `payout:${signature}`;

const SentForOthers = (): AppError =>
  AppError.From(
    ERRORS.INVALID_REQUEST,
    'This transaction was already sent for other payouts.'
  );

export class PayoutModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly listHelper: ListHelper<PayoutType>;
  private readonly platformListHelper: ListHelper<PayoutType>;
  private readonly accountModule: AccountModule;
  private readonly externalWalletModule: ExternalWalletModule;
  private readonly balanceModule: BalanceModule;
  private readonly solana: ReturnType<typeof GetSettlement>;

  constructor(db: Database, eventService?: EventService) {
    this.db = db;
    this.eventService = eventService || null;
    this.accountModule = new AccountModule(db);
    this.externalWalletModule = new ExternalWalletModule(db);
    this.balanceModule = new BalanceModule(db, eventService);
    this.solana = GetSettlement();
    this.listHelper = new ListHelper<PayoutType>(db, {
      collection: 'Payouts',
      orderByField: 'created',
      orderDirection: 'desc',
      urlPath: '/v1/payouts',
    });
    // List helper for querying by platform_account (for platform-level queries)
    this.platformListHelper = new ListHelper<PayoutType>(db, {
      collection: 'Payouts',
      orderByField: 'created',
      orderDirection: 'desc',
      urlPath: '/v1/payouts',
      accountField: 'platform_account',
    });
  }

  /**
   * Creates a new payout that transfers funds from a connected account's
   * balance to an external wallet.
   * Emits a 'payout.created' event if EventService is configured.
   *
   * @param account - The connected account ID to debit funds from
   * @param input - Payout creation parameters
   * @returns The created payout object
   */
  async CreatePayout(
    account: string,
    input: CreatePayoutInput
  ): Promise<PayoutType> {
    const validatedInput = ValidateUpdate(CreatePayoutSchema, input);

    const {
      amount,
      currency,
      destination,
      description,
      method,
      metadata,
      statement_descriptor,
    } = validatedInput;

    if (amount <= 0) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Amount must be greater than 0'
      );
    }

    const accountRecord = await this.accountModule.GetAccount(account);
    if (!accountRecord) {
      throw AppError.From(ERRORS.ACCOUNT_NOT_FOUND);
    }

    if (IsRejectedAccountReason(accountRecord.requirements?.disabled_reason)) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This account has been rejected and cannot create payouts.'
      );
    }

    if (!accountRecord.payouts_enabled) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Payouts are not enabled for this account. Complete onboarding and identity requirements first.'
      );
    }

    // Get the destination wallet - either specified or the account's default
    let wallet;

    if (destination) {
      // Use specified destination wallet
      wallet = await this.externalWalletModule.GetExternalWallet(destination);

      if (!wallet) {
        throw AppError.Missing(ERRORS.EXTERNAL_WALLET_NOT_FOUND, destination);
      }

      if (wallet.status === 'archived') {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'Cannot create a payout to an archived wallet. Please use an active wallet.'
        );
      }

      if (wallet.account !== account) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'Destination wallet does not belong to this account'
        );
      }
    } else {
      // Get the account's default external wallet
      const wallets =
        await this.externalWalletModule.GetExternalWalletsByAccount(account);

      if (wallets.length === 0) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'No external wallet found for this account. Please add a payout method first.'
        );
      }

      // Use the default wallet (first one marked as default, or just the first one)
      wallet =
        wallets.find((w) => w.default_for_currency === true) || wallets[0];
    }

    // Verify the wallet address is valid on the Solana network
    const walletExists = await this.solana.CheckWalletExists(
      wallet.wallet_address
    );
    if (!walletExists) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Destination wallet address is not valid on the Solana network'
      );
    }

    // Get the account to determine the platform
    const payoutAccount = await this.accountModule.GetAccount(account);
    if (!payoutAccount) {
      throw AppError.From(ERRORS.ACCOUNT_NOT_FOUND);
    }
    const platformAccountId = GetPlatformAccountId(payoutAccount);

    const payout = await this.db.RunTransaction(
      async (session: ClientSession) => {
        // Store the wallet ID as destination (not the wallet address)
        const newPayout = this.PayoutObject({
          account,
          platformAccountId,
          amount,
          currency: currency ?? 'usdc',
          destination: wallet.id,
          description: description ?? undefined,
          method: method ?? 'instant',
          metadata: metadata ?? {},
          statementDescriptor: statement_descriptor,
        });

        const timestamp = Now();
        // The account pays for the payout, if its balance covers it.
        const balanceTransaction = await this.balanceModule.Post(
          {
            amount: -amount,
            currency: currency ?? 'usdc',
            account: account,
            platformAccountId,
            type: 'payout',
            source: newPayout.id,
            description: description || `Payout to wallet ${wallet.id}`,
            metadata: {},
            status: 'pending',
            available_on: timestamp,
            insufficientFunds: 'Insufficient funds in account balance',
          },
          session
        );

        newPayout.balance_transaction = balanceTransaction.id;
        await this.db.Set('Payouts', newPayout.id, newPayout, session);

        return newPayout;
      }
    );

    // Emit payout.created event
    if (this.eventService) {
      await this.eventService.Emit('payout.created', account, payout);
    }

    return payout;
  }

  /**
   * Get a single payout by ID.
   *
   * @param payoutId - The payout ID to retrieve
   * @returns The payout object or null if not found
   */
  async GetPayout(payoutId: string): Promise<PayoutType | null> {
    return this.db.Get<PayoutType>('Payouts', payoutId);
  }

  /**
   * Update a payout's metadata.
   * Emits a 'payout.updated' event if EventService is configured.
   *
   * @param payoutId - The payout ID to update
   * @param input - The fields to update
   * @returns The updated payout object
   */
  async UpdatePayout(
    payoutId: string,
    input: UpdatePayoutInput
  ): Promise<PayoutType> {
    const validatedUpdate = ValidateUpdate(UpdatePayoutSchema, input);

    // The previous state, for the event and to merge metadata into
    const previousPayout = await this.GetPayout(payoutId);
    const { metadata } = validatedUpdate;
    const update: Partial<PayoutType> = {
      ...(metadata !== undefined && {
        metadata: MergeMetadata(previousPayout?.metadata, metadata),
      }),
    };

    if (Object.keys(update).length > 0) {
      await this.db.Update<PayoutType>('Payouts', payoutId, update);
    }

    const payout = await this.GetPayout(payoutId);
    if (!payout) {
      throw AppError.From(ERRORS.PAYOUT_NOT_FOUND);
    }

    // Emit payout.updated event
    if (this.eventService && Object.keys(update).length > 0) {
      const previousAttributes = previousPayout
        ? ExtractChangedFields(
            previousPayout as unknown as Record<string, unknown>,
            update as Record<string, unknown>
          )
        : null;

      await this.eventService.Emit('payout.updated', payout.account, payout, {
        previousAttributes,
      });
    }

    return payout;
  }

  /**
   * List payouts with cursor-based pagination.
   * Supports filtering by status, destination, created, and arrival_date.
   *
   * @param options - Pagination and filter options
   * @returns Paginated list of payouts
   */
  async ListPayouts(
    options: PayoutListOptions
  ): Promise<ListResult<PayoutType>> {
    const { status, destination, arrivalDate, ...listOptions } = options;

    // Build filters for direct field matching
    const filters: Record<string, unknown> = {};
    if (status) filters.status = status;
    if (destination) filters.destination = destination;

    return this.listHelper.List({
      ...listOptions,
      filters,
      ranges: { arrival_date: arrivalDate },
    });
  }

  /**
   * List payouts for a platform (queries by platform_account field).
   * Returns all payouts belonging to the platform and its connected accounts.
   * Supports the same filtering as ListPayouts.
   *
   * @param options - Pagination and filter options with platform account ID
   * @returns Paginated list of payouts
   */
  async ListPayoutsByPlatform(
    options: PayoutPlatformListOptions
  ): Promise<ListResult<PayoutType>> {
    const {
      platformAccount,
      status,
      destination,
      arrivalDate,
      ...listOptions
    } = options;

    // Build filters for direct field matching
    const filters: Record<string, unknown> = {};
    if (status) filters.status = status;
    if (destination) filters.destination = destination;

    // Use the platform list helper which queries by platform_account
    return this.platformListHelper.List({
      ...listOptions,
      account: platformAccount, // This will query platform_account field
      filters,
      ranges: { arrival_date: arrivalDate },
    });
  }

  /**
   * Cancel a pending payout and refund the account balance.
   * Emits a 'payout.canceled' event if EventService is configured.
   *
   * @param payoutId - The payout ID to cancel
   * @returns The cancelled payout object
   */
  async CancelPayout(payoutId: string): Promise<PayoutType> {
    const payout = await this.GetPayout(payoutId);

    if (!payout) {
      throw AppError.From(ERRORS.PAYOUT_NOT_FOUND);
    }

    if (payout.status !== 'pending') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        `Payout cannot be canceled because it has status: ${payout.status}`
      );
    }

    const canceledPayout = await this.db.RunTransaction(
      async (session: ClientSession) => {
        // Only the request that takes the payout out of `pending` refunds
        // it: a second cancel, or a broadcast that got there first, finds
        // nothing to move.
        const moved = await this.MoveStatus(
          payoutId,
          ['pending'],
          { status: 'canceled' },
          session
        );
        if (!moved) {
          throw AppError.From(
            ERRORS.INVALID_REQUEST,
            'Payout cannot be canceled because it is no longer pending'
          );
        }

        await this.ReturnToBalance(payout, 'payout_cancel', session);

        const updatedPayout = await this.db.Get<PayoutType>(
          'Payouts',
          payoutId,
          session
        );

        return Present(updatedPayout, 'The payout');
      }
    );

    // Emit payout.canceled event
    if (this.eventService) {
      await this.eventService.Emit(
        'payout.canceled',
        canceledPayout.account,
        canceledPayout
      );
    }

    return canceledPayout;
  }

  /**
   * Gets the platform's wallet public key from ExternalWallet.
   * Used for building batch payout transactions.
   *
   * @param platformAccountId - The platform account ID
   * @returns The platform's wallet public key
   */
  private async GetPlatformWalletPublicKey(
    platformAccountId: string
  ): Promise<string> {
    const wallets = await this.externalWalletModule.GetExternalWalletsByAccount(
      platformAccountId
    );
    const platformWallet =
      wallets.find((w) => w.default_for_currency) || wallets[0];
    if (!platformWallet) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Platform wallet not found. Please set up your wallet first.'
      );
    }
    return platformWallet.wallet_address;
  }

  /**
   * Build an unsigned batch payout transaction for multiple pending payouts.
   * This allows platforms to sign the transaction locally before broadcasting.
   *
   * @param platformAccountId - The platform account ID (for verification)
   * @param input - Object containing array of payout IDs
   * @returns Unsigned transaction data ready for signing
   */
  async BuildPayoutsBatch(
    platformAccountId: string,
    input: BuildPayoutsBatchInput
  ): Promise<PayoutBatchBuildResponse> {
    const { payouts: payoutIds } = input;

    const payouts = await this.GetPayoutsOfPlatform(
      payoutIds,
      platformAccountId
    );
    for (const { id, status } of payouts) {
      if (status !== 'pending') {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          `Payout ${id} is not pending (status: ${status})`
        );
      }
    }

    const recipients = await this.RecipientsOf(payouts);

    // Get the platform's wallet public key from ExternalWallet
    const platformWalletPublicKey = await this.GetPlatformWalletPublicKey(
      platformAccountId
    );

    // Build the unsigned transaction
    const transactionData = await this.solana.BuildBatchPayoutTransaction(
      platformWalletPublicKey,
      recipients
    );

    const totalAmount = payouts.reduce((sum, p) => sum + p.amount, 0);

    return {
      object: 'payout_batch_build',
      unsigned_transaction: transactionData.unsigned_transaction,
      estimated_fee_lamports: transactionData.estimated_fee_lamports,
      blockhash: transactionData.blockhash,
      last_valid_block_height: transactionData.last_valid_block_height,
      payouts,
      total_amount: totalAmount,
      recipients_count: transactionData.recipients_count,
    };
  }

  /** Payouts by their IDs, each of them of an account of the platform. */
  private async GetPayoutsOfPlatform(
    payoutIds: string[],
    platformAccountId: string
  ): Promise<PayoutType[]> {
    const payouts: PayoutType[] = [];
    for (const payoutId of payoutIds) {
      const payout = await this.GetPayout(payoutId);
      if (!payout) {
        throw AppError.Missing(
          ERRORS.PAYOUT_NOT_FOUND,
          payoutId,
          `Payout ${payoutId} not found`
        );
      }

      const account = await this.accountModule.GetAccount(payout.account);
      if (!account) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          `Account ${payout.account} not found for payout ${payoutId}`
        );
      }
      if (GetPlatformAccountId(account) !== platformAccountId) {
        throw AppError.From(
          ERRORS.PERMISSION_DENIED,
          `Payout ${payoutId} does not belong to your platform`
        );
      }
      payouts.push(payout);
    }
    return payouts;
  }

  /** The wallet each payout is sent to, and its amount. */
  private async RecipientsOf(
    payouts: PayoutType[]
  ): Promise<TransferRecipient[]> {
    const recipients: TransferRecipient[] = [];
    for (const payout of payouts) {
      const wallet = await this.externalWalletModule.GetExternalWallet(
        IdOf(payout.destination)
      );
      if (!wallet) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          `External wallet ${payout.destination} not found for payout ${payout.id}`
        );
      }
      recipients.push({
        destinationAddress: wallet.wallet_address,
        amountInCents: payout.amount,
      });
    }
    return recipients;
  }

  /**
   * Sends the signed transaction of a batch of payouts, once it is seen to
   * pay each of them and nobody else. They are paid when it lands. If it can
   * no longer land they fail, and their amounts go back on the balances they
   * came from. If the network does not say, they stay `in_transit`, and the
   * same transaction can be broadcast again to settle them.
   */
  async BroadcastPayoutsBatch(
    platformAccountId: string,
    input: BroadcastPayoutsBatchInput
  ): Promise<PayoutBatchBroadcastResponse> {
    const { signed_transaction, payouts: payoutIds } = input;
    const payouts = await this.GetPayoutsOfPlatform(
      payoutIds,
      platformAccountId
    );

    const signature = await this.solana.VerifySignedTransfers(
      signed_transaction,
      await this.GetPlatformWalletPublicKey(platformAccountId),
      await this.RecipientsOf(payouts)
    );
    const sentBefore = await this.WasSentFor(signature, payoutIds);
    if (!sentBefore) {
      await this.MarkSent(payouts, platformAccountId, signature);
    }

    const { status, failure_message } = await this.solana.SettleTransaction(
      signed_transaction,
      signature,
      sentBefore
    );
    const viewer_url = SolanaExplorerUrl('tx', signature);

    const updatedPayouts: PayoutType[] = [];
    for (const payout of payouts) {
      if (status === 'paid') {
        await this.MarkPayoutPaid(payout, {
          network: IsSimulatedSettlement() ? 'simulated' : 'solana',
          blockchain_tx: signature,
          gas_fee: 0, // Fee was paid by platform, not deducted from payout
          gas_fee_currency: 'sol',
          viewer_url,
        });
      } else if (status === 'failed') {
        await this.MarkPayoutFailed(
          payout,
          'blockchain_error',
          failure_message || 'Transaction broadcast failed'
        );
      }
      updatedPayouts.push(
        Present(await this.GetPayout(payout.id), 'The payout')
      );
    }

    return {
      object: 'payout_batch_broadcast',
      signature,
      status: status === 'unknown' ? 'in_transit' : status,
      viewer_url,
      payouts: updatedPayouts,
      failure_message,
    };
  }

  /**
   * Whether a transaction was sent before for these payouts. One that was
   * sent for others is refused: it has paid them, and not these.
   */
  private async WasSentFor(
    signature: string,
    payoutIds: string[]
  ): Promise<boolean> {
    const sent = await this.db.Get<{ payouts: string[] }>(
      SETTLED,
      SentKey(signature)
    );
    if (!sent) {
      return false;
    }
    if ([...sent.payouts].sort().join() !== [...payoutIds].sort().join()) {
      throw SentForOthers();
    }
    return true;
  }

  /**
   * Moves payouts to `in_transit` for the transaction that is about to be
   * sent. They move together or not at all: one that was cancelled, or sent
   * by another request, since it was read has no balance set aside for it. A
   * transaction is taken for one batch only, so that it cannot settle two
   * payouts it pays once.
   */
  private async MarkSent(
    payouts: PayoutType[],
    platformAccountId: string,
    signature: string
  ): Promise<void> {
    await this.db
      .RunTransaction(async (session: ClientSession) => {
        for (const { id } of payouts) {
          // A payout of an earlier version may be `processing`.
          const moved = await this.MoveStatus(
            id,
            ['pending', 'processing'],
            { status: 'in_transit' },
            session
          );
          if (!moved) {
            throw AppError.From(
              ERRORS.INVALID_REQUEST,
              `Payout ${id} is not ready for broadcast: it is no longer \`pending\`.`
            );
          }
        }
        await this.db.Insert(
          SETTLED,
          SentKey(signature),
          {
            object: 'settled_transaction',
            settles: platformAccountId,
            payouts: payouts.map(({ id }) => id),
            created: Now(),
          },
          session
        );
      })
      .catch((error) => {
        throw IsDuplicateKey(error) ? SentForOthers() : error;
      });
  }

  /**
   * Changes a payout that is in one of the statuses `from`, in one step, and
   * gives it back, or null if it was in none of them. What follows a change
   * of status, such as a refund, is done only by the request that made it.
   */
  private MoveStatus(
    payoutId: string,
    from: PayoutType['status'][],
    update: Record<string, unknown>,
    session: ClientSession
  ): Promise<PayoutType | null> {
    return this.db.FindOneAndUpdateByFilter<PayoutType>(
      'Payouts',
      { id: payoutId, status: { $in: from } },
      { $set: update },
      session
    );
  }

  /**
   * Mark a payout as paid and emit the payout.paid event.
   */
  private async MarkPayoutPaid(
    payout: PayoutType,
    response: {
      network: string;
      blockchain_tx: string;
      gas_fee: number;
      gas_fee_currency: string;
      viewer_url: string;
    }
  ): Promise<void> {
    const moved = await this.db.RunTransaction(async (session) => {
      const updateData = {
        status: 'paid' as const,
        arrival_date: Now(),
        'metadata.network': response.network,
        'metadata.blockchain_tx': response.blockchain_tx,
        'metadata.gas_fee': response.gas_fee,
        'metadata.gas_fee_currency': response.gas_fee_currency,
        'metadata.viewer_url': response.viewer_url,
      };

      const moved = await this.MoveStatus(
        payout.id,
        ['in_transit'],
        updateData,
        session
      );

      if (moved && payout.balance_transaction) {
        await this.db.Update(
          'BalanceTransactions',
          IdOf(payout.balance_transaction),
          { status: 'available' },
          session
        );
      }
      return moved;
    });
    // Another request has settled it, and announced it.
    if (!moved) {
      return;
    }

    // Emit payout.paid event
    if (this.eventService) {
      const updatedPayout = await this.GetPayout(payout.id);
      if (updatedPayout) {
        await this.eventService.Emit(
          'payout.paid',
          updatedPayout.account,
          updatedPayout
        );
      }
    }

    // Re-evaluate identity requirements (payout volume threshold → IDV)
    try {
      const identityLite = new IdentityLiteModule(this.db, this.eventService);
      await identityLite.EvaluateAndApply(payout.account);
    } catch (err) {
      // Payout already settled — soft-fail identity re-eval
      Logger.warn('Identity re-evaluation after payout.paid failed', {
        accountId: payout.account,
        payoutId: payout.id,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  /**
   * Mark a payout as failed, refund the balance, and emit the payout.failed event.
   */
  private async MarkPayoutFailed(
    payout: PayoutType,
    failureCode: PayoutFailureCode,
    failureMessage: string
  ): Promise<void> {
    const moved = await this.db.RunTransaction(async (session) => {
      // A payout is failed, and refunded, once: by the request that takes
      // it out of the status in which its balance is still set aside.
      const moved = await this.MoveStatus(
        payout.id,
        ['in_transit'],
        {
          status: 'failed',
          failure_code: failureCode,
          failure_message: failureMessage,
        },
        session
      );
      if (moved) {
        await this.ReturnToBalance(payout, 'payout_failure', session);
      }
      return moved;
    });
    if (!moved) {
      return;
    }

    // Emit payout.failed event
    if (this.eventService) {
      const updatedPayout = await this.GetPayout(payout.id);
      if (updatedPayout) {
        await this.eventService.Emit(
          'payout.failed',
          updatedPayout.account,
          updatedPayout
        );
      }
    }
  }

  /**
   * Puts the amount of a payout that was cancelled, or that failed, back on
   * the balance of its account, with a ledger entry of its own, which the
   * payout then names. The entry of the payout stays, so the two add up to
   * nothing.
   */
  private async ReturnToBalance(
    payout: PayoutType,
    type: 'payout_cancel' | 'payout_failure',
    session: ClientSession
  ): Promise<void> {
    if (payout.balance_transaction) {
      await this.db.Update(
        'BalanceTransactions',
        IdOf(payout.balance_transaction),
        { status: 'available' },
        session
      );
    }

    const returned = await this.balanceModule.Post(
      {
        amount: payout.amount,
        currency: payout.currency,
        account: payout.account,
        platformAccountId: payout.platform_account,
        type,
        source: payout.id,
        description:
          type === 'payout_cancel'
            ? `Payout ${payout.id} canceled`
            : `Payout ${payout.id} failed`,
        status: 'available',
      },
      session
    );
    await this.db.Update(
      'Payouts',
      payout.id,
      { failure_balance_transaction: returned.id },
      session
    );
  }

  /**
   * Creates a payout object with all required fields.
   */
  PayoutObject(params: {
    account: string;
    platformAccountId: string;
    amount: number;
    currency: string;
    destination: string;
    description?: string;
    method?: 'standard' | 'instant';
    metadata?: Record<string, string>;
    statementDescriptor?: string;
    automatic?: boolean;
  }): PayoutType {
    const {
      account,
      platformAccountId,
      amount,
      currency,
      destination,
      description,
      method = 'instant',
      metadata = {},
      statementDescriptor,
      automatic = false,
    } = params;

    const timestamp = Now();
    const payout: PayoutType = {
      id: GenerateId('po_z'),
      object: 'payout',
      account: account,
      platform_account: platformAccountId,
      amount: amount,
      arrival_date: timestamp,
      automatic: automatic,
      balance_transaction: null,
      created: timestamp,
      currency: currency,
      description: description || null,
      destination: destination,
      failure_balance_transaction: null,
      livemode: GetAppConfig().livemode,
      metadata: metadata,
      method: method,
      source_type: 'wallet',
      statement_descriptor: statementDescriptor || null,
      status: 'pending',
      type: 'wallet',
    };

    return payout;
  }
}
