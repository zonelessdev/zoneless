import { PayoutModule } from '../modules/Payout';
import { Database, IsDuplicateKey, SETTLED } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { Payout } from '@zoneless/shared-types';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

const settlement = {
  VerifySignedTransfers: jest.fn(),
  SettleTransaction: jest.fn(),
};

jest.mock('../modules/chains/Settlement', () => ({
  GetSettlement: () => ({
    ...settlement,
    CheckWalletExists: jest.fn().mockResolvedValue(true),
    GetUSDCBalance: jest.fn().mockResolvedValue(100),
    GetSOLBalance: jest.fn().mockResolvedValue(1),
    BuildBatchPayoutTransaction: jest.fn().mockResolvedValue({
      unsigned_transaction: 'base64tx',
      estimated_fee_lamports: 5000,
      blockhash: 'blockhash123',
      last_valid_block_height: 100000,
      recipients_count: 1,
    }),
  }),
  IsSimulatedSettlement: jest.fn(() => false),
}));

describe('PayoutModule', () => {
  let module: PayoutModule;
  let mockDb: jest.Mocked<Database>;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    module = new PayoutModule(mockDb);
  });

  describe('PayoutObject', () => {
    it('should build a payout with correct fields', () => {
      const payout = module.PayoutObject({
        account: 'acct_z_seller',
        platformAccountId: 'acct_z_platform',
        amount: 5000,
        currency: 'usdc',
        destination: 'wa_z_1',
        description: 'Weekly payout',
        method: 'instant',
        metadata: {},
      });

      expect(payout.object).toBe('payout');
      expect(payout.amount).toBe(5000);
      expect(payout.currency).toBe('usdc');
      expect(payout.account).toBe('acct_z_seller');
      expect(payout.platform_account).toBe('acct_z_platform');
      expect(payout.destination).toBe('wa_z_1');
      expect(payout.status).toBe('pending');
      expect(payout.method).toBe('instant');
      expect(payout.type).toBe('wallet');
      expect(payout.source_type).toBe('wallet');
      expect(payout.id).toMatch(/^po_z_test/);
    });

    it('should default to instant method', () => {
      const payout = module.PayoutObject({
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        amount: 100,
        currency: 'usdc',
        destination: 'wa_z_1',
      });

      expect(payout.method).toBe('instant');
    });

    it('should default automatic to false', () => {
      const payout = module.PayoutObject({
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        amount: 100,
        currency: 'usdc',
        destination: 'wa_z_1',
      });

      expect(payout.automatic).toBe(false);
    });
  });

  describe('GetPayout', () => {
    it('should return the payout when found', async () => {
      const mockPayout = { id: 'po_z_1', object: 'payout' } as Payout;
      mockDb.Get = jest.fn().mockResolvedValue(mockPayout);

      const result = await module.GetPayout('po_z_1');
      expect(result).toEqual(mockPayout);
    });

    it('should return null when not found', async () => {
      const result = await module.GetPayout('nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('CreatePayout', () => {
    it('should reject when payouts are not enabled', async () => {
      jest
        .spyOn((module as any).accountModule, 'GetAccount')
        .mockResolvedValue({
          id: 'acct_z_seller',
          payouts_enabled: false,
        });

      await expect(
        module.CreatePayout('acct_z_seller', {
          amount: 1000,
          currency: 'usdc',
        })
      ).rejects.toThrow(/Payouts are not enabled/);
    });
  });

  describe('UpdatePayout', () => {
    it('should update payout metadata', async () => {
      const existingPayout = {
        id: 'po_z_1',
        object: 'payout',
        account: 'acct_z_1',
        metadata: {},
      } as Payout;
      mockDb.Get = jest.fn().mockResolvedValue(existingPayout);

      const result = await module.UpdatePayout('po_z_1', {
        metadata: { tracking: '12345' },
      });

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Payouts',
        'po_z_1',
        expect.objectContaining({ metadata: { tracking: '12345' } })
      );
      expect(result).toEqual(existingPayout);
    });

    it('should keep the keys of the settlement when metadata is updated', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'po_z_1',
        object: 'payout',
        account: 'acct_z_1',
        metadata: { network: 'solana', blockchain_tx: '5Kd3', batch: 'march' },
      } as unknown as Payout);

      await module.UpdatePayout('po_z_1', {
        metadata: { batch: '', tracking: '12345' },
      });

      expect(mockDb.Update).toHaveBeenCalledWith('Payouts', 'po_z_1', {
        metadata: {
          network: 'solana',
          blockchain_tx: '5Kd3',
          tracking: '12345',
        },
      });
    });

    it('should throw when payout not found', async () => {
      await expect(
        module.UpdatePayout('nonexistent', { metadata: {} })
      ).rejects.toThrow('Payout not found');
    });
  });

  describe('CancelPayout', () => {
    it('should cancel a pending payout and refund the balance', async () => {
      const pendingPayout = {
        id: 'po_z_1',
        object: 'payout',
        status: 'pending',
        amount: 1000,
        currency: 'usdc',
        account: 'acct_z_1',
        balance_transaction: 'txn_z_1',
      } as Payout;

      const balance = {
        id: 'bal_z_1',
        available: [{ amount: 0, currency: 'usdc' }],
        pending: [],
      };

      mockDb.Get = jest
        .fn()
        .mockResolvedValueOnce(pendingPayout) // GetPayout
        .mockResolvedValue(pendingPayout); // subsequent gets
      mockDb.Find = jest.fn().mockResolvedValue([balance]);
      mockDb.FindOneAndUpdateByFilter = jest
        .fn()
        .mockResolvedValue({ ...pendingPayout, status: 'canceled' });

      await module.CancelPayout('po_z_1');

      expect(mockDb.FindOneAndUpdateByFilter).toHaveBeenCalledWith(
        'Payouts',
        { id: 'po_z_1', status: { $in: ['pending'] } },
        { $set: { status: 'canceled' } },
        expect.anything()
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Balances',
        'bal_z_1',
        { available: [{ amount: 1000, currency: 'usdc' }] },
        expect.anything()
      );
      expect(mockDb.Set).toHaveBeenCalledWith(
        'BalanceTransactions',
        expect.any(String),
        expect.objectContaining({
          type: 'payout_cancel',
          amount: 1000,
          source: 'po_z_1',
          account: 'acct_z_1',
          status: 'available',
        }),
        expect.anything()
      );
      const [, returned] = (mockDb.Set as jest.Mock).mock.calls.find(
        ([collection]) => collection === 'BalanceTransactions'
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Payouts',
        'po_z_1',
        { failure_balance_transaction: returned },
        expect.anything()
      );
    });

    it('should refund nothing when another request took the payout out of pending first', async () => {
      const pendingPayout = {
        id: 'po_z_1',
        object: 'payout',
        status: 'pending',
        amount: 1000,
        currency: 'usdc',
        account: 'acct_z_1',
        balance_transaction: 'txn_z_1',
      } as Payout;
      // Read as pending, and no longer pending by the time it is moved.
      mockDb.Get = jest.fn().mockResolvedValue(pendingPayout);
      mockDb.FindOneAndUpdateByFilter = jest.fn().mockResolvedValue(null);

      await expect(module.CancelPayout('po_z_1')).rejects.toThrow(
        'no longer pending'
      );
      expect(mockDb.Update).not.toHaveBeenCalled();
    });

    it('should throw when payout not found', async () => {
      await expect(module.CancelPayout('nonexistent')).rejects.toThrow(
        'Payout not found'
      );
    });

    it('should throw when payout is not pending', async () => {
      const paidPayout = {
        id: 'po_z_1',
        status: 'paid',
      } as Payout;
      mockDb.Get = jest.fn().mockResolvedValue(paidPayout);

      await expect(module.CancelPayout('po_z_1')).rejects.toThrow(
        'Payout cannot be canceled'
      );
    });
  });

  describe('BuildPayoutsBatch', () => {
    it('keeps payouts pending while waiting for a client signature', async () => {
      const payout = {
        id: 'po_z_1',
        object: 'payout',
        account: 'acct_z_seller',
        platform_account: 'acct_z_platform',
        amount: 1000,
        currency: 'usdc',
        destination: 'wa_z_seller',
        status: 'pending',
      } as Payout;
      jest.spyOn(module, 'GetPayout').mockResolvedValue(payout);
      jest
        .spyOn((module as any).accountModule, 'GetAccount')
        .mockResolvedValue({
          id: 'acct_z_seller',
          platform_account: 'acct_z_platform',
        });
      jest
        .spyOn((module as any).externalWalletModule, 'GetExternalWallet')
        .mockResolvedValue({
          id: 'wa_z_seller',
          wallet_address: 'seller_wallet',
        });
      jest
        .spyOn(
          (module as any).externalWalletModule,
          'GetExternalWalletsByAccount'
        )
        .mockResolvedValue([
          {
            id: 'wa_z_platform',
            wallet_address: 'platform_wallet',
            default_for_currency: true,
          },
        ]);

      const result = await module.BuildPayoutsBatch('acct_z_platform', {
        payouts: [payout.id],
      });

      expect(result.payouts).toEqual([payout]);
      expect(mockDb.Update).not.toHaveBeenCalled();
    });
  });

  describe('BroadcastPayoutsBatch', () => {
    const PLATFORM = 'acct_z_platform';
    const SELLER = 'acct_z_seller';
    const AMOUNT = 1000;
    let rows: Record<string, Record<string, Record<string, unknown>>>;
    let emitted: string[];

    /** A database that keeps what is written to it, and no more than that. */
    function KeepRows() {
      const Table = (collection: string) => (rows[collection] ??= {});
      mockDb.Get.mockImplementation(
        async (collection, id) => (Table(collection)[id] ?? null) as never
      );
      mockDb.Set.mockImplementation(async (collection, id, data) => {
        Table(collection)[id] = { ...(data as object) };
      });
      mockDb.Update.mockImplementation(async (collection, id, data) => {
        Table(collection)[id] = {
          ...Table(collection)[id],
          ...(data as object),
        };
      });
      mockDb.Find.mockImplementation(
        async (collection, field, value) =>
          Object.values(Table(collection)).filter(
            (row) => row[field] === value
          ) as never
      );
      mockDb.Insert.mockImplementation(async (collection, id, data) => {
        if (Table(collection)[id]) {
          throw Object.assign(new Error('E11000 duplicate key'), {
            code: 11000,
          });
        }
        Table(collection)[id] = data;
        return true;
      });
      mockDb.FindOneAndUpdateByFilter.mockImplementation((async (
        collection: string,
        { id, status }: { id: string; status: { $in: string[] } },
        { $set }: { $set: object }
      ) => {
        const row = Table(collection)[id];
        if (!status.$in.includes(row.status as string)) return null;
        return (Table(collection)[id] = { ...row, ...$set });
      }) as never);
    }

    const Stored = (id = 'po_z_1') => rows.Payouts[id] as unknown as Payout;
    const Available = () =>
      (rows.Balances.bal_z_1.available as { amount: number }[])[0].amount;
    const Broadcast = (...payouts: string[]) =>
      module.BroadcastPayoutsBatch(PLATFORM, {
        signed_transaction: 'signed',
        payouts: payouts.length ? payouts : ['po_z_1'],
      });

    beforeEach(() => {
      emitted = [];
      // Two payouts of the same amount, already off the balance.
      const payout = {
        object: 'payout',
        account: SELLER,
        platform_account: PLATFORM,
        amount: AMOUNT,
        currency: 'usdc',
        destination: 'wa_z_seller',
        status: 'pending',
        metadata: {},
      };
      rows = {
        Payouts: {
          po_z_1: { ...payout, id: 'po_z_1', balance_transaction: 'txn_z_1' },
          po_z_2: { ...payout, id: 'po_z_2', balance_transaction: 'txn_z_2' },
        },
        Accounts: { [SELLER]: { id: SELLER, platform_account: PLATFORM } },
        Balances: {
          bal_z_1: {
            id: 'bal_z_1',
            account: SELLER,
            available: [{ amount: 0, currency: 'usdc' }],
            pending: [],
          },
        },
      };
      KeepRows();
      jest
        .mocked(IsDuplicateKey)
        .mockImplementation(
          (error) => (error as { code?: number }).code === 11000
        );
      module = new PayoutModule(mockDb, {
        Emit: async (type: string) => void emitted.push(type),
      } as unknown as EventService);
      const { externalWalletModule } = module as any;
      jest
        .spyOn(externalWalletModule, 'GetExternalWallet')
        .mockResolvedValue({ wallet_address: 'SellerWallet' });
      jest
        .spyOn(externalWalletModule, 'GetExternalWalletsByAccount')
        .mockResolvedValue([{ wallet_address: 'PlatformWallet' }]);
      settlement.VerifySignedTransfers.mockResolvedValue('sig_1');
      settlement.SettleTransaction.mockResolvedValue({ status: 'paid' });
    });

    const Announced = () =>
      emitted.filter((type) => type.startsWith('payout.'));

    it('pays the payouts once their transaction lands', async () => {
      const result = await Broadcast('po_z_1', 'po_z_2');

      expect(settlement.VerifySignedTransfers).toHaveBeenCalledWith(
        'signed',
        'PlatformWallet',
        [
          { destinationAddress: 'SellerWallet', amountInCents: AMOUNT },
          { destinationAddress: 'SellerWallet', amountInCents: AMOUNT },
        ]
      );
      expect(result).toMatchObject({
        status: 'paid',
        signature: 'sig_1',
        payouts: [{ status: 'paid' }, { status: 'paid' }],
      });
      expect(Available()).toBe(0);
      expect(Announced()).toEqual(['payout.paid', 'payout.paid']);
    });

    it('sends nothing, and leaves the payout pending, when the transaction pays something else', async () => {
      settlement.VerifySignedTransfers.mockRejectedValue(
        new Error('Not the transfers')
      );

      await expect(Broadcast()).rejects.toThrow('Not the transfers');
      expect(settlement.SettleTransaction).not.toHaveBeenCalled();
      expect(Stored().status).toBe('pending');
    });

    it('keeps a payout in transit, and its amount off the balance, while nobody can say if it was sent', async () => {
      settlement.SettleTransaction.mockResolvedValue({ status: 'unknown' });

      const result = await Broadcast();

      expect(result).toMatchObject({
        status: 'in_transit',
        signature: 'sig_1',
        payouts: [{ status: 'in_transit' }],
      });
      expect(Available()).toBe(0);
      expect(Announced()).toEqual([]);
      await expect(module.CancelPayout('po_z_1')).rejects.toThrow(/in_transit/);
    });

    it.each([
      ['paid' as const, 0],
      ['failed' as const, AMOUNT],
    ])(
      'settles a payout in transit when its transaction is broadcast again and is %s',
      async (outcome, available) => {
        settlement.SettleTransaction.mockResolvedValueOnce({
          status: 'unknown',
        });
        await Broadcast();
        settlement.SettleTransaction.mockResolvedValue({ status: outcome });

        const again = await Broadcast();

        expect(settlement.SettleTransaction).toHaveBeenLastCalledWith(
          'signed',
          'sig_1',
          true
        );
        expect(again.status).toBe(outcome);
        expect(Stored().status).toBe(outcome);
        expect(Available()).toBe(available);

        // A third time changes nothing, and says the same.
        expect((await Broadcast()).payouts[0].status).toBe(outcome);
        expect(Available()).toBe(available);
        expect(Announced()).toEqual([`payout.${outcome}`]);
      }
    );

    it('does not send another transaction for a payout in transit', async () => {
      settlement.SettleTransaction.mockResolvedValue({ status: 'unknown' });
      await Broadcast();
      settlement.VerifySignedTransfers.mockResolvedValue('sig_2');

      await expect(Broadcast()).rejects.toThrow(/not ready for broadcast/);
      expect(settlement.SettleTransaction).toHaveBeenCalledTimes(1);
    });

    it('does not settle a second payout with the transaction of the first', async () => {
      await Broadcast('po_z_1');

      await expect(Broadcast('po_z_2')).rejects.toThrow(/already sent/);
      expect(Stored('po_z_2').status).toBe('pending');
      expect(Object.keys(rows[SETTLED])).toEqual(['payout:sig_1']);
    });
  });
});
