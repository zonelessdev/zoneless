import { PayoutModule } from '../modules/Payout';
import { Database } from '../modules/Database';
import { Payout } from '@zoneless/shared-types';
import {
  CreateMockDatabase,
  DeterministicId,
  ResetIdCounter,
  GetFixedTimestamp,
} from './Setup';

jest.mock('../modules/Database');
jest.mock('../utils/IdGenerator', () => ({
  GenerateId: jest.fn((prefix: string) => DeterministicId(prefix)),
}));
jest.mock('../utils/Timestamp', () => ({
  Now: jest.fn(() => GetFixedTimestamp()),
}));
jest.mock('../modules/AppConfig', () => ({
  GetAppConfig: jest.fn(() => ({
    dashboardUrl: 'http://localhost:4200',
    livemode: false,
    appSecret: 'test-secret',
  })),
}));
jest.mock('../modules/chains/Settlement', () => ({
  GetSettlement: () => ({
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
    BroadcastSignedTransaction: jest.fn().mockResolvedValue({
      status: 'paid',
      signature: 'sig123',
      viewer_url: 'https://solscan.io/tx/sig123',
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
});
