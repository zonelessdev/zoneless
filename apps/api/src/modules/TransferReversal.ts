/**
 * @fileOverview Methods for Transfer Reversals
 *
 * A reversal takes back a transfer, or part of one: its amount leaves the
 * balance of the account that was paid, and goes back to the balance of the
 * account that sent it. Only balances change. No USDC moves on-chain, so there
 * is no transaction to sign.
 *
 * @module TransferReversal
 */

import { ClientSession } from 'mongoose';
import type {
  Transfer as TransferType,
  TransferReversal as TransferReversalType,
} from '@zoneless/shared-types';
import {
  CreateTransferReversalInput,
  CreateTransferReversalSchema,
  UpdateTransferReversalInput,
  UpdateTransferReversalSchema,
} from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateId } from '../utils/IdGenerator';
import { ListHelper, ListResult, PageOptions } from '../utils/ListHelper';
import { Present } from '../utils/Present';
import { Now } from '../utils/Timestamp';
import type { BalanceModule } from './Balance';
import type { Database } from './Database';
import { ExtractChangedFields } from './Event';
import type { EventService } from './EventService';
import type { TransferModule, TransferOwner } from './Transfer';
import { IdOf, MergeMetadata, Usdc, ValidateUpdate } from './Util';

const REVERSALS = 'TransferReversals';

/** How many reversals a transfer holds in its `reversals` list. */
const REVERSALS_ON_A_TRANSFER = 10;

/** What the ID of a transfer is called in a path that ends with its reversals. */
const NO_SUCH_TRANSFER = { ...ERRORS.TRANSFER_NOT_FOUND, pathParam: 'id' };

/** How much of a transfer a reversal is of: what was asked, or all that is left. */
function AmountToReverse(
  { id, amount, amount_reversed, reversed }: TransferType,
  asked?: number
): number {
  if (reversed) {
    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      `The transfer ${id} has already been reversed in full.`
    );
  }
  const left = amount - amount_reversed;
  if (asked && asked > left) {
    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      `A reversal of ${Usdc(asked)} is more than the ${Usdc(
        left
      )} that is left to reverse of the transfer ${id}.`
    );
  }
  return asked ?? left;
}

export class TransferReversalModule {
  private readonly listHelper: ListHelper<TransferReversalType>;

  constructor(
    private readonly db: Database,
    private readonly eventService: EventService,
    private readonly transferModule: TransferModule,
    private readonly balanceModule: BalanceModule
  ) {
    this.listHelper = new ListHelper<TransferReversalType>(db, {
      collection: REVERSALS,
      urlPath: '/v1/transfers',
      // The list is of one transfer, and so is a cursor in it.
      accountField: 'transfer',
    });
  }

  /**
   * Reverses a transfer, or part of it. The balance of the account that was
   * paid has to cover the amount. Emits `transfer.reversed`.
   */
  async CreateReversal(
    transferId: string,
    owner: TransferOwner,
    input: CreateTransferReversalInput
  ): Promise<TransferReversalType> {
    const { amount, metadata } = ValidateUpdate(
      CreateTransferReversalSchema,
      input
    );
    await this.transferModule.GetOwnedTransfer(
      transferId,
      owner,
      NO_SUCH_TRANSFER
    );

    const { reversal, before, update } = await this.db.RunTransaction(
      async (session: ClientSession) => {
        // Read within the transaction, which also writes the transfer and the
        // balances. Of two reversals made at once, one then starts again and
        // finds what the other has left.
        const before = await this.ReadTransfer(transferId, session);
        const reversal = this.ReversalObject(before, {
          amount: AmountToReverse(before, amount),
          metadata: MergeMetadata({}, metadata ?? {}),
        });
        const entry = {
          currency: reversal.currency,
          platformAccountId: before.platform_account,
          type: 'transfer_refund' as const,
          // As on Stripe, the entry is of the transfer and not of the reversal.
          source: transferId,
          description: `Reversal of ${transferId}`,
          status: 'available' as const,
          available_on: reversal.created,
        };
        await this.balanceModule.Post(
          {
            ...entry,
            amount: -reversal.amount,
            account: IdOf(before.destination),
            insufficientFunds: `The available balance of the account that received the transfer does not cover a reversal of ${Usdc(
              reversal.amount
            )}.`,
          },
          session
        );
        const returned = await this.balanceModule.Post(
          { ...entry, amount: reversal.amount, account: before.account },
          session
        );
        reversal.balance_transaction = returned.id;
        await this.db.Set(REVERSALS, reversal.id, reversal, session);

        const amountReversed = before.amount_reversed + reversal.amount;
        const newestFirst = [reversal, ...before.reversals.data];
        const update = {
          amount_reversed: amountReversed,
          reversed: amountReversed === before.amount,
          reversals: {
            ...before.reversals,
            data: newestFirst.slice(0, REVERSALS_ON_A_TRANSFER),
            has_more: newestFirst.length > REVERSALS_ON_A_TRANSFER,
          },
        };
        await this.db.Update('Transfers', transferId, update, session);
        return { reversal, before, update };
      }
    );

    await this.eventService.Emit(
      'transfer.reversed',
      before.account,
      { ...before, ...update },
      { previousAttributes: ExtractChangedFields({ ...before }, update) }
    );
    return reversal;
  }

  /**
   * A reversal of a transfer. One that is missing, or of another transfer, is
   * refused as not found.
   */
  async GetOwnedReversal(
    id: string,
    transferId: string,
    owner: TransferOwner
  ): Promise<TransferReversalType> {
    await this.transferModule.GetOwnedTransfer(transferId, owner);
    const reversal = await this.db.Get<TransferReversalType>(REVERSALS, id);
    if (!reversal || IdOf(reversal.transfer) !== transferId) {
      throw AppError.Missing(ERRORS.TRANSFER_REVERSAL_NOT_FOUND, id);
    }
    return reversal;
  }

  /** The reversals of a transfer, the newest first. */
  async ListReversals(
    transferId: string,
    owner: TransferOwner,
    page: PageOptions
  ): Promise<ListResult<TransferReversalType>> {
    const transfer = await this.transferModule.GetOwnedTransfer(
      transferId,
      owner,
      NO_SUCH_TRANSFER
    );
    const list = await this.listHelper.List({ ...page, account: transferId });
    return { ...list, url: transfer.reversals.url };
  }

  /**
   * Changes the metadata of a reversal, and of the copy its transfer holds.
   * Stripe sends no event for it.
   */
  async UpdateReversal(
    id: string,
    transferId: string,
    owner: TransferOwner,
    input: UpdateTransferReversalInput
  ): Promise<TransferReversalType> {
    const { metadata } = ValidateUpdate(UpdateTransferReversalSchema, input);
    const reversal = await this.GetOwnedReversal(id, transferId, owner);
    if (metadata === undefined) {
      return reversal;
    }

    return this.db.RunTransaction(async (session: ClientSession) => {
      const current = Present(
        await this.db.Get<TransferReversalType>(REVERSALS, id, session),
        'The reversal'
      );
      const { reversals } = await this.ReadTransfer(transferId, session);
      const updated = {
        ...current,
        metadata: MergeMetadata(current.metadata, metadata),
      };
      await this.db.Update(
        REVERSALS,
        id,
        { metadata: updated.metadata },
        session
      );
      await this.db.Update<TransferType>(
        'Transfers',
        transferId,
        {
          reversals: {
            ...reversals,
            data: reversals.data.map((each) =>
              each.id === id ? updated : each
            ),
          },
        },
        session
      );
      return updated;
    });
  }

  private async ReadTransfer(
    id: string,
    session: ClientSession
  ): Promise<TransferType> {
    return Present(
      await this.db.Get<TransferType>('Transfers', id, session),
      'The transfer'
    );
  }

  private ReversalObject(
    transfer: TransferType,
    given: Pick<TransferReversalType, 'amount' | 'metadata'>
  ): TransferReversalType {
    return {
      id: GenerateId('trr_z'),
      object: 'transfer_reversal',
      amount: given.amount,
      balance_transaction: null,
      created: Now(),
      currency: transfer.currency,
      destination_payment_refund: null,
      metadata: given.metadata,
      source_refund: null,
      transfer: transfer.id,
    };
  }
}
