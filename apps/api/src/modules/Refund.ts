/**
 * @fileOverview Methods for Refunds
 *
 * A refund sends a payment, or part of one, back to the wallet that paid. Its
 * amount leaves the platform's balance when it is created. The USDC leaves
 * the platform's wallet once the platform has signed the transaction, so until
 * then a refund waits with the status `requires_action`.
 *
 * @module Refund
 */

import { ClientSession } from 'mongoose';
import {
  Charge as ChargeType,
  EventType,
  Refund as RefundType,
  RefundBatchBroadcastResponse,
  RefundBatchBuildResponse,
  RefundFailureReason,
} from '@zoneless/shared-types';
import {
  BroadcastRefundsBatchInput,
  BuildRefundsBatchInput,
  CreateRefundInput,
  CreateRefundSchema,
  ListRefundsInput,
  UpdateRefundInput,
  UpdateRefundSchema,
} from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateId } from '../utils/IdGenerator';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Present } from '../utils/Present';
import { Now } from '../utils/Timestamp';
import { BalanceModule } from './Balance';
import { ChargeModule } from './Charge';
import { Database, IsDuplicateKey, SETTLED } from './Database';
import { ExtractChangedFields } from './Event';
import { EventService } from './EventService';
import { ExternalWalletModule } from './ExternalWallet';
import { PaymentIntentModule } from './PaymentIntent';
import { OwnedByPlatform } from './PlatformAccess';
import { ExpandableId, IdOf, MergeMetadata, ValidateUpdate } from './Util';
import { GetSettlement, Settlement } from './chains/Settlement';
import { SolanaExplorerUrl, TransferRecipient } from './chains/Solana';

/** How many refunds a charge holds in its `refunds` list. */
const REFUNDS_ON_A_CHARGE = 10;

const InvalidRequest = (message: string): AppError =>
  AppError.From(ERRORS.INVALID_REQUEST, message);

const Usdc = (cents: number): string => `${(cents / 100).toFixed(2)} USDC`;

/** What a refund becomes, or null to leave it as it is. */
type UpdateOf = (
  refund: RefundType,
  session: ClientSession
) => Promise<Partial<RefundType> | null>;

export class RefundModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly chargeModule: ChargeModule;
  private readonly paymentIntentModule: PaymentIntentModule;
  private readonly balanceModule: BalanceModule;
  private readonly externalWalletModule: ExternalWalletModule;
  private readonly listHelper: ListHelper<RefundType>;
  private readonly settlement: Settlement;

  constructor(
    db: Database,
    eventService: EventService | undefined,
    chargeModule: ChargeModule,
    paymentIntentModule: PaymentIntentModule,
    balanceModule: BalanceModule,
    externalWalletModule: ExternalWalletModule
  ) {
    this.db = db;
    this.eventService = eventService || null;
    this.chargeModule = chargeModule;
    this.paymentIntentModule = paymentIntentModule;
    this.balanceModule = balanceModule;
    this.externalWalletModule = externalWalletModule;
    this.settlement = GetSettlement();
    this.listHelper = new ListHelper<RefundType>(db, {
      collection: 'Refunds',
      urlPath: '/v1/refunds',
      accountField: 'platform_account',
    });
  }

  /**
   * Creates a refund of a payment, or of part of it, and takes its amount off
   * the platform's balance. It waits for the platform to sign its transaction.
   * Emits `refund.created` and `charge.refunded`.
   */
  async CreateRefund(
    platformAccountId: string,
    input: CreateRefundInput
  ): Promise<RefundType> {
    const { amount, charge, payment_intent, reason, metadata } = ValidateUpdate(
      CreateRefundSchema,
      input
    );
    const { id: chargeId } = await this.ChargeToRefund(
      platformAccountId,
      charge,
      payment_intent
    );

    const { refund, before, after } = await this.db.RunTransaction(
      async (session: ClientSession) => {
        // Read within the transaction, which also writes the charge. Of two
        // refunds made at once, one then starts again and finds what the
        // other has left.
        const before = Present(
          await this.db.Get<ChargeType>('Charges', chargeId, session),
          'The charge'
        );
        const refund = this.RefundObject(before, {
          amount: this.AmountToRefund(before, amount),
          reason: reason ?? null,
          metadata: MergeMetadata({}, metadata ?? {}),
        });
        const balanceTransaction = await this.balanceModule.Post(
          {
            amount: -refund.amount,
            currency: refund.currency,
            account: platformAccountId,
            platformAccountId,
            type: 'payment_refund',
            source: refund.id,
            description: `Refund of ${chargeId}`,
            status: 'pending',
            available_on: refund.created,
            insufficientFunds:
              'Your available balance does not cover this refund.',
          },
          session
        );
        refund.balance_transaction = balanceTransaction.id;
        await this.db.Set('Refunds', refund.id, refund, session);

        return {
          refund,
          before,
          after: await this.WriteToCharge(chargeId, session),
        };
      }
    );

    await this.eventService?.Emit('refund.created', platformAccountId, refund);
    await this.eventService?.Emit('charge.refunded', platformAccountId, after, {
      previousAttributes: ExtractChangedFields(
        { ...before },
        {
          amount_refunded: after.amount_refunded,
          refunded: after.refunded,
        }
      ),
    });

    return refund;
  }

  /**
   * A refund that is the platform's, and of the charge, if one is given. One
   * that is missing, or another's, is refused as not found.
   */
  async GetOwnedRefund(
    id: string,
    platformAccountId: string,
    chargeId?: string
  ): Promise<RefundType> {
    const refund = await this.db.Get<RefundType>('Refunds', id);
    const ofAnother = chargeId && refund && IdOf(refund.charge) !== chargeId;
    return OwnedByPlatform(
      ofAnother ? null : refund,
      platformAccountId,
      ERRORS.REFUND_NOT_FOUND,
      id
    );
  }

  /** The refunds of the platform, or of one payment of it, the newest first. */
  async ListRefunds(
    platformAccountId: string,
    options: Omit<ListOptions, 'account' | 'filters'> &
      Pick<ListRefundsInput, 'charge' | 'payment_intent' | 'status'>
  ): Promise<ListResult<RefundType>> {
    const { charge, payment_intent, status, ...listOptions } = options;
    if (charge) {
      await this.chargeModule.GetOwnedCharge(charge, platformAccountId);
    }
    if (payment_intent) {
      await this.paymentIntentModule.GetOwnedPaymentIntent(
        payment_intent,
        platformAccountId
      );
    }
    return this.listHelper.List({
      ...listOptions,
      account: platformAccountId,
      filters: {
        ...(charge && { charge }),
        ...(payment_intent && { payment_intent }),
        ...(status && { status }),
      },
    });
  }

  /**
   * Changes the metadata of a refund. Emits `refund.updated` and
   * `charge.refund.updated`.
   */
  async UpdateRefund(
    id: string,
    platformAccountId: string,
    input: UpdateRefundInput
  ): Promise<RefundType> {
    const { metadata } = ValidateUpdate(UpdateRefundSchema, input);
    const refund = await this.GetOwnedRefund(id, platformAccountId);
    if (metadata === undefined) {
      return refund;
    }
    const [updated] = await this.ChangeRefunds([id], async (current) => ({
      metadata: MergeMetadata(current.metadata, metadata),
    }));
    return updated;
  }

  /**
   * Cancels a refund that waits to be signed, and puts its amount back on the
   * balance. Emits `refund.updated` and `charge.refund.updated`.
   */
  async CancelRefund(
    id: string,
    platformAccountId: string
  ): Promise<RefundType> {
    await this.GetOwnedRefund(id, platformAccountId);
    const [canceled] = await this.ChangeRefunds(
      [id],
      async (refund, session) => {
        this.AssertWaiting(refund);
        return {
          ...(await this.PutBack(refund, 'merchant_request', session)),
          status: 'canceled',
        };
      }
    );
    return canceled;
  }

  /**
   * Builds the transaction that sends up to ten refunds from the platform's
   * wallet to the wallets that paid, for the platform to sign.
   */
  async BuildRefundsBatch(
    platformAccountId: string,
    input: BuildRefundsBatchInput
  ): Promise<RefundBatchBuildResponse> {
    const refunds = await this.GetOwnedRefunds(
      input.refunds,
      platformAccountId
    );
    refunds.forEach((refund) => this.AssertWaiting(refund));

    const built = await this.settlement.BuildBatchPayoutTransaction(
      await this.PlatformWallet(platformAccountId),
      refunds.map(RecipientOf),
      'refund'
    );

    return {
      object: 'refund_batch_build',
      unsigned_transaction: built.unsigned_transaction,
      estimated_fee_lamports: built.estimated_fee_lamports,
      blockhash: built.blockhash,
      last_valid_block_height: built.last_valid_block_height,
      refunds,
      total_amount: refunds.reduce((total, { amount }) => total + amount, 0),
      recipients_count: built.recipients_count,
    };
  }

  /**
   * Sends the signed transaction of a batch of refunds, once it is seen to
   * pay each of them and nobody else. They succeed when it lands. If it can
   * no longer land they fail, and their amounts go back on the balance. If
   * the network does not say, they stay `pending`, and the same transaction
   * can be broadcast again to settle them.
   */
  async BroadcastRefundsBatch(
    platformAccountId: string,
    input: BroadcastRefundsBatchInput
  ): Promise<RefundBatchBroadcastResponse> {
    const { signed_transaction, refunds: ids } = input;
    const refunds = await this.GetOwnedRefunds(ids, platformAccountId);

    const signature = await this.settlement.VerifySignedTransfers(
      signed_transaction,
      await this.PlatformWallet(platformAccountId),
      refunds.map(RecipientOf)
    );
    const sentBefore = refunds.every(
      ({ status, destination_details }) =>
        status === 'pending' &&
        destination_details.crypto.reference === signature
    );
    if (!sentBefore) {
      await this.MarkSent(ids, platformAccountId, signature);
    }

    const { status, failure_message } = await this.settlement.SettleTransaction(
      signed_transaction,
      signature,
      sentBefore
    );

    return {
      object: 'refund_batch_broadcast',
      signature,
      status:
        status === 'paid'
          ? 'succeeded'
          : status === 'failed'
          ? 'failed'
          : 'pending',
      viewer_url: SolanaExplorerUrl('tx', signature),
      refunds:
        status === 'unknown'
          ? await this.GetOwnedRefunds(ids, platformAccountId)
          : await this.Settle(ids, status),
      ...(failure_message && { failure_message }),
    };
  }

  /**
   * Takes refunds out of `requires_action` for the transaction that is about
   * to be sent. They leave it together or not at all, and a transaction is
   * taken for one batch only, so it cannot settle two refunds it pays once.
   */
  private async MarkSent(
    ids: string[],
    platformAccountId: string,
    signature: string
  ): Promise<void> {
    await this.ChangeRefunds(
      ids,
      async (refund) => {
        this.AssertWaiting(refund);
        const { type, crypto } = refund.destination_details;
        return {
          status: 'pending',
          pending_reason: 'processing',
          next_action: null,
          destination_details: {
            type,
            crypto: { ...crypto, reference: signature },
          },
        };
      },
      // The signature alone is the key of a deposit, which the same
      // transaction is to the platform whose wallet it refunds.
      async (session) => {
        await this.db.Insert(
          SETTLED,
          `refund:${signature}`,
          {
            object: 'settled_transaction',
            settles: platformAccountId,
            created: Now(),
          },
          session
        );
      }
    ).catch((error) => {
      throw IsDuplicateKey(error)
        ? InvalidRequest('This transaction was already sent for other refunds.')
        : error;
    });
  }

  /**
   * Settles refunds whose transaction landed or failed. One that another
   * request has settled since is left as it is.
   */
  private Settle(
    ids: string[],
    outcome: 'paid' | 'failed'
  ): Promise<RefundType[]> {
    return this.ChangeRefunds(ids, async (refund, session) => {
      if (refund.status !== 'pending') {
        return null;
      }
      if (outcome === 'failed') {
        return {
          ...(await this.PutBack(refund, 'declined', session)),
          status: 'failed',
        };
      }
      await this.SettleBalanceTransaction(refund, session);
      return { status: 'succeeded', pending_reason: null };
    });
  }

  /**
   * Puts the amount of a refund that was cancelled, or that failed, back on
   * the balance, with a ledger entry of its own. The entry of the refund
   * stays, so the two add up to nothing.
   */
  private async PutBack(
    refund: RefundType,
    reason: RefundFailureReason,
    session: ClientSession
  ): Promise<Partial<RefundType>> {
    await this.SettleBalanceTransaction(refund, session);
    const returned = await this.balanceModule.Post(
      {
        amount: refund.amount,
        currency: refund.currency,
        account: refund.platform_account,
        platformAccountId: refund.platform_account,
        type: 'refund_failure',
        source: refund.id,
        description: `Refund ${refund.id} ${
          reason === 'merchant_request' ? 'canceled' : 'failed'
        }`,
        status: 'available',
      },
      session
    );
    return {
      failure_balance_transaction: returned.id,
      failure_reason: reason,
      next_action: null,
      pending_reason: null,
    };
  }

  private async SettleBalanceTransaction(
    { balance_transaction }: RefundType,
    session: ClientSession
  ): Promise<void> {
    if (balance_transaction) {
      await this.db.Update(
        'BalanceTransactions',
        IdOf(balance_transaction),
        { status: 'available' },
        session
      );
    }
  }

  /**
   * Changes refunds, and the charges they are of, in one step, then announces
   * each that changed. Each is read within the transaction, so what
   * `MakeUpdate` checks of it still holds when it is written.
   */
  private async ChangeRefunds(
    ids: string[],
    MakeUpdate: UpdateOf,
    Before?: (session: ClientSession) => Promise<void>
  ): Promise<RefundType[]> {
    const changes = await this.db.RunTransaction(
      async (session: ClientSession) => {
        await Before?.(session);
        const made: {
          previous: RefundType;
          update: Partial<RefundType> | null;
        }[] = [];
        // One at a time: a session of the database takes one request at once.
        for (const id of ids) {
          const previous = Present(
            await this.db.Get<RefundType>('Refunds', id, session),
            'The refund'
          );
          const update = await MakeUpdate(previous, session);
          if (update) {
            await this.db.Update('Refunds', id, update, session);
            await this.WriteToCharge(IdOf(previous.charge), session);
          }
          made.push({ previous, update });
        }
        return made;
      }
    );

    const refunds: RefundType[] = [];
    for (const { previous, update } of changes) {
      const refund = { ...previous, ...update };
      refunds.push(refund);
      if (update) {
        await this.Announce(
          refund,
          ExtractChangedFields({ ...previous }, update)
        );
      }
    }
    return refunds;
  }

  private async Announce(
    refund: RefundType,
    previousAttributes: Record<string, unknown> | null
  ): Promise<void> {
    const failed = previousAttributes?.status && refund.status === 'failed';
    const types: EventType[] = [
      failed ? 'refund.failed' : 'refund.updated',
      'charge.refund.updated',
    ];
    for (const type of types) {
      await this.eventService?.Emit(type, refund.platform_account, refund, {
        previousAttributes,
      });
    }
  }

  /**
   * Writes to a charge the refunds it has, and how much of it they refund. A
   * refund counts from when it is created, and no longer once it has failed
   * or been cancelled.
   */
  private async WriteToCharge(
    chargeId: string,
    session: ClientSession
  ): Promise<ChargeType> {
    const charge = Present(
      await this.db.Get<ChargeType>('Charges', chargeId, session),
      'The charge'
    );
    const refunds = (
      await this.db.Find<RefundType>('Refunds', 'charge', chargeId, session)
    )
      .reverse()
      .sort((a, b) => b.created - a.created);
    const amountRefunded = refunds
      .filter(({ status }) => status !== 'failed' && status !== 'canceled')
      .reduce((total, { amount }) => total + amount, 0);

    const update: Partial<ChargeType> = {
      amount_refunded: amountRefunded,
      refunded: amountRefunded === charge.amount_captured,
      refunds: {
        object: 'list',
        data: refunds.slice(0, REFUNDS_ON_A_CHARGE),
        has_more: refunds.length > REFUNDS_ON_A_CHARGE,
        url: `/v1/charges/${chargeId}/refunds`,
      },
    };
    await this.db.Update('Charges', chargeId, update, session);
    return { ...charge, ...update };
  }

  /** The charge a request for a refund names, by itself or by its PaymentIntent. */
  private async ChargeToRefund(
    platformAccountId: string,
    charge?: string,
    paymentIntent?: string
  ): Promise<ChargeType> {
    if (charge && paymentIntent) {
      throw InvalidRequest(
        'Give either `charge` or `payment_intent`, and not both.'
      );
    }
    if (charge) {
      return this.chargeModule.GetOwnedCharge(charge, platformAccountId);
    }
    if (!paymentIntent) {
      throw InvalidRequest(
        'Name the payment to refund with `charge` or `payment_intent`.'
      );
    }

    await this.paymentIntentModule.GetOwnedPaymentIntent(
      paymentIntent,
      platformAccountId
    );
    const charges = await this.chargeModule.ListByPaymentIntent(paymentIntent);
    const succeeded = charges.find(({ status }) => status === 'succeeded');
    if (!succeeded) {
      throw InvalidRequest(
        `The PaymentIntent ${paymentIntent} has no successful charge to refund.`
      );
    }
    return succeeded;
  }

  /** How much of a charge a refund is of: what was asked, or all that is left. */
  private AmountToRefund(charge: ChargeType, asked?: number): number {
    if (charge.status !== 'succeeded' || !charge.captured) {
      throw InvalidRequest(
        `The charge ${charge.id} has not been paid, so there is nothing to refund.`
      );
    }
    if (charge.refunded) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        `The charge ${charge.id} has already been refunded.`,
        'charge_already_refunded'
      );
    }
    const left = charge.amount_captured - charge.amount_refunded;
    if (asked && asked > left) {
      throw InvalidRequest(
        `A refund of ${Usdc(asked)} is more than the ${Usdc(
          left
        )} that is left to refund of the charge ${charge.id}.`
      );
    }
    return asked ?? left;
  }

  private AssertWaiting({ id, status }: RefundType): void {
    if (status !== 'requires_action') {
      throw InvalidRequest(
        `The refund ${id} has the status \`${status}\`. Only a refund with the status \`requires_action\` can be sent or canceled.`
      );
    }
  }

  private GetOwnedRefunds(
    ids: string[],
    platformAccountId: string
  ): Promise<RefundType[]> {
    return Promise.all(
      ids.map((id) => this.GetOwnedRefund(id, platformAccountId))
    );
  }

  private async PlatformWallet(platformAccountId: string): Promise<string> {
    const wallet = await this.externalWalletModule.GetDefaultWallet(
      platformAccountId
    );
    if (!wallet) {
      throw InvalidRequest(
        'Platform wallet not found. Please set up your wallet first.'
      );
    }
    return wallet.wallet_address;
  }

  private RefundObject(
    charge: ChargeType,
    given: Pick<RefundType, 'amount' | 'reason' | 'metadata'>
  ): RefundType {
    const wallet = charge.payment_method_details?.crypto?.buyer_address;
    if (!wallet) {
      throw InvalidRequest(
        `The charge ${charge.id} was not paid from a wallet, so there is none to refund.`
      );
    }
    return {
      id: GenerateId('re_z'),
      object: 'refund',
      amount: given.amount,
      balance_transaction: null,
      charge: charge.id,
      created: Now(),
      currency: charge.currency,
      customer: ExpandableId(charge.customer),
      destination_details: {
        type: 'crypto',
        crypto: { reference: null, wallet_address: wallet },
      },
      failure_balance_transaction: null,
      failure_reason: null,
      metadata: given.metadata,
      next_action: { type: 'sign_transaction' },
      payment_intent: ExpandableId(charge.payment_intent),
      payment_method: charge.payment_method,
      pending_reason: null,
      reason: given.reason,
      receipt_number: null,
      source_transfer_reversal: null,
      status: 'requires_action',
      transfer_reversal: null,
      platform_account: charge.platform_account,
    };
  }
}

/** Where a refund is sent: the wallet that paid. */
function RecipientOf(refund: RefundType): TransferRecipient {
  return {
    destinationAddress: refund.destination_details.crypto.wallet_address,
    amountInCents: refund.amount,
  };
}
