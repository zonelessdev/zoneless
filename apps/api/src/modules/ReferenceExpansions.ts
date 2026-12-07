import {
  Account,
  BalanceTransaction,
  ExternalWallet,
  QueryOperators,
  Transfer,
} from '@zoneless/shared-types';
import { ExpansionField } from '../utils/Expand';
import { ChargeModule } from './Charge';
import { Database } from './Database';
import { RedactAccountIdentitySecrets } from './identity/IdentitySettingsCrypto';
import { PersonModule } from './Person';
import { CanAccessAccount } from './PlatformAccess';
import { IdOf } from './Util';

type BatchLoad = ExpansionField['BatchLoad'];

/**
 * The expansions of fields that hold the ID of an object an account other
 * than the platform may own. Each gives the account that asks only what it
 * could retrieve: an object of its own, or of an account it is the platform of.
 */
export class ReferenceExpansions {
  private readonly db: Database;
  private readonly personModule: PersonModule;
  private readonly chargeModule: ChargeModule;

  constructor(db: Database) {
    this.db = db;
    this.personModule = new PersonModule(db);
    this.chargeModule = new ChargeModule(db);
  }

  /** An account, as a list of accounts gives it. */
  Account(sourcePath: string): ExpansionField {
    return {
      sourcePath,
      targetObject: 'account',
      BatchLoad: async (ids, { platformAccount: requester }) => {
        const accounts = await this.ReadableAccounts(ids, requester);
        const shaped = await Promise.all(
          [...accounts.values()].map(async (account) => {
            const person = await this.personModule.GetPersonByAccount(
              account.id
            );
            return RedactAccountIdentitySecrets({
              ...account,
              ...(person && { individual: person }),
            });
          })
        );
        return new Map(shaped.map((account) => [account.id, account]));
      },
    };
  }

  BalanceTransaction(sourcePath: string): ExpansionField {
    return {
      sourcePath,
      targetObject: 'balance_transaction',
      BatchLoad: this.LoadOwned<BalanceTransaction>(
        'BalanceTransactions',
        (transaction) => [transaction.account]
      ),
    };
  }

  ExternalWallet(sourcePath: string): ExpansionField {
    return {
      sourcePath,
      targetObject: 'wallet',
      BatchLoad: this.LoadOwned<ExternalWallet>('ExternalWallets', (wallet) => [
        wallet.account,
      ]),
    };
  }

  /** A transfer belongs to the account that sent it and the one that received it. */
  Transfer(sourcePath: string): ExpansionField {
    return {
      sourcePath,
      targetObject: 'transfer',
      BatchLoad: this.LoadOwned<Transfer>('Transfers', (transfer) => [
        transfer.account,
        IdOf(transfer.destination),
      ]),
    };
  }

  /** A charge belongs to the platform alone. */
  Charge(sourcePath: string): ExpansionField {
    return {
      sourcePath,
      targetObject: 'charge',
      BatchLoad: (ids, { platformAccount }) =>
        this.chargeModule.BatchGet(ids, platformAccount),
    };
  }

  private ById<T>(collection: string, ids: string[]): Promise<T[]> {
    return ids.length === 0
      ? Promise.resolve([])
      : this.db.Query<T>({
          collection,
          method: 'READ',
          parameters: [
            { key: 'id', operator: QueryOperators['in'], value: ids },
          ],
        });
  }

  /** The accounts among these that the account that asks may read. */
  private async ReadableAccounts(
    ids: (string | null)[],
    requester: string
  ): Promise<Map<string, Account>> {
    const accounts = await this.ById<Account>('Accounts', [
      ...new Set(ids.filter((id): id is string => id !== null)),
    ]);
    return new Map(
      accounts
        .filter((account) => CanAccessAccount(requester, account))
        .map((account) => [account.id, account])
    );
  }

  /** Loads the objects that belong to an account the account that asks may read. */
  private LoadOwned<T extends { id: string }>(
    collection: string,
    OwnersOf: (object: T) => (string | null)[]
  ): BatchLoad {
    return async (ids, { platformAccount: requester }) => {
      const objects = await this.ById<T>(collection, ids);
      const readable = await this.ReadableAccounts(
        objects.flatMap(OwnersOf),
        requester
      );
      return new Map(
        objects
          .filter((object) =>
            OwnersOf(object).some(
              (owner) => owner !== null && readable.has(owner)
            )
          )
          .map((object) => [object.id, object])
      );
    };
  }
}
