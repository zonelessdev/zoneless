import { QueryParameters } from '@zoneless/shared-types';
import { Database } from '../modules/Database';
import { ReferenceExpansions } from '../modules/ReferenceExpansions';
import { ExpansionField } from '../utils/Expand';
import { CreateMockDatabase } from './Setup';
import { ChargeModule } from '../modules/Charge';
import { CustomerModule } from '../modules/Customer';

const PLATFORM = 'acct_z_platform';
const SELLER = 'acct_z_seller';
const OTHER_PLATFORM = 'acct_z_other';
const OTHER_SELLER = 'acct_z_stranger';

const COLLECTIONS: Record<
  string,
  ({ id: string } & Record<string, unknown>)[]
> = {
  Accounts: [
    {
      id: PLATFORM,
      platform_account: PLATFORM,
      settings: {
        identity: { didit: { api_key: 'secret', webhook_secret: 'secret' } },
      },
    },
    { id: SELLER, platform_account: PLATFORM },
    { id: OTHER_PLATFORM, platform_account: OTHER_PLATFORM },
    { id: OTHER_SELLER, platform_account: OTHER_PLATFORM },
  ],
  BalanceTransactions: [
    { id: 'txn_z_platform', account: PLATFORM },
    { id: 'txn_z_seller', account: SELLER },
    { id: 'txn_z_stranger', account: OTHER_SELLER },
  ],
  ExternalWallets: [
    { id: 'wa_z_seller', account: SELLER },
    { id: 'wa_z_stranger', account: OTHER_SELLER },
  ],
  Payouts: [
    { id: 'po_z_seller', account: SELLER },
    { id: 'po_z_stranger', account: OTHER_SELLER },
  ],
  Refunds: [
    { id: 're_z_platform', platform_account: PLATFORM },
    { id: 're_z_other', platform_account: OTHER_PLATFORM },
  ],
  TopUps: [
    { id: 'tu_z_platform', account: PLATFORM },
    { id: 'tu_z_other', account: OTHER_PLATFORM },
  ],
  Transfers: [
    { id: 'tr_z_ours', account: PLATFORM, destination: SELLER },
    { id: 'tr_z_theirs', account: OTHER_PLATFORM, destination: OTHER_SELLER },
  ],
};

describe('ReferenceExpansions', () => {
  let mockDb: jest.Mocked<Database>;
  let references: ReferenceExpansions;

  /** The IDs a field expands, of those given, for the account that asks. */
  async function Loaded(
    { BatchLoad }: ExpansionField,
    requester: string,
    ids: string[]
  ): Promise<string[]> {
    const loaded = await BatchLoad(ids, {
      platformAccount: requester,
      cache: new Map(),
    });
    return [...loaded.keys()].sort();
  }

  beforeEach(() => {
    mockDb = CreateMockDatabase();
    mockDb.Query.mockImplementation(
      async ({ collection, parameters = [] }: QueryParameters) => {
        const ids = parameters.find(({ key }) => key === 'id')?.value;
        return (COLLECTIONS[collection] ?? []).filter(({ id }) =>
          (ids as string[]).includes(id)
        ) as never[];
      }
    );
    references = new ReferenceExpansions(
      mockDb,
      new ChargeModule(mockDb, undefined, {} as CustomerModule)
    );
  });

  it('gives a platform its own account and the accounts it is the platform of', async () => {
    const accounts = Object.values(COLLECTIONS.Accounts).map(({ id }) => id);

    expect(
      await Loaded(references.Account('destination'), PLATFORM, accounts)
    ).toEqual([PLATFORM, SELLER]);
    expect(
      await Loaded(references.Account('destination'), SELLER, accounts)
    ).toEqual([SELLER]);
  });

  it('gives an account as a list of accounts does, with its person and without its secrets', async () => {
    mockDb.Find.mockResolvedValue([{ id: 'person_z_1', account: PLATFORM }]);

    const loaded = await references
      .Account('destination')
      .BatchLoad([PLATFORM], { platformAccount: PLATFORM, cache: new Map() });

    expect(loaded.get(PLATFORM)).toMatchObject({
      individual: { id: 'person_z_1' },
      settings: {
        identity: {
          didit: { api_key: null, webhook_secret: null, api_key_set: true },
        },
      },
    });
  });

  it.each([
    [PLATFORM, ['txn_z_platform', 'txn_z_seller']],
    [SELLER, ['txn_z_seller']],
    [OTHER_PLATFORM, ['txn_z_stranger']],
  ])(
    'gives %s the balance transactions of the accounts it may read',
    async (requester, expected) => {
      const field = references.BalanceTransaction('balance_transaction');
      const ids = COLLECTIONS.BalanceTransactions.map(({ id }) => id);

      expect(await Loaded(field, requester, ids)).toEqual(expected);
    }
  );

  it('gives a wallet to the account it belongs to and to its platform alone', async () => {
    const field = references.ExternalWallet('destination');
    const ids = ['wa_z_seller', 'wa_z_stranger'];

    expect(await Loaded(field, PLATFORM, ids)).toEqual(['wa_z_seller']);
    expect(await Loaded(field, SELLER, ids)).toEqual(['wa_z_seller']);
    expect(await Loaded(field, OTHER_SELLER, ids)).toEqual(['wa_z_stranger']);
  });

  it('gives a transfer to the account that sent it and the one that received it', async () => {
    const field = references.Transfer('transfer');
    const ids = ['tr_z_ours', 'tr_z_theirs'];

    expect(await Loaded(field, PLATFORM, ids)).toEqual(['tr_z_ours']);
    expect(await Loaded(field, SELLER, ids)).toEqual(['tr_z_ours']);
    expect(await Loaded(field, OTHER_SELLER, ids)).toEqual(['tr_z_theirs']);
  });

  it('gives the source of a balance transaction, whichever object it is, to an account that may read it', async () => {
    const field = references.BalanceTransactionSource('source');
    const ids = [
      'po_z_seller',
      'po_z_stranger',
      're_z_other',
      're_z_platform',
      'tr_z_ours',
      'tr_z_theirs',
      'tu_z_platform',
      'tu_z_other',
    ];

    expect(field.targetObject).toEqual([
      'charge',
      'transfer',
      'payout',
      'refund',
      'topup',
    ]);
    expect(await Loaded(field, PLATFORM, ids)).toEqual([
      'po_z_seller',
      're_z_platform',
      'tr_z_ours',
      'tu_z_platform',
    ]);
    expect(await Loaded(field, SELLER, ids)).toEqual([
      'po_z_seller',
      'tr_z_ours',
    ]);
  });

  it('asks for the charges of the platform alone', async () => {
    await references
      .Charge('source_transaction')
      .BatchLoad(['ch_z_1'], { platformAccount: PLATFORM, cache: new Map() });

    expect(mockDb.Query).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'Charges',
        parameters: expect.arrayContaining([
          expect.objectContaining({ key: 'platform_account', value: PLATFORM }),
        ]),
      })
    );
  });

  it('asks the database for nothing when there is nothing to load', async () => {
    expect(await Loaded(references.Transfer('transfer'), PLATFORM, [])).toEqual(
      []
    );
    expect(mockDb.Query).not.toHaveBeenCalled();
  });
});
