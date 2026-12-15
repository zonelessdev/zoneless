import { BalanceModule } from '../modules/Balance';
import { IsSimulatedSettlement } from '../modules/chains/Settlement';
import { Database } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { Balance } from '@zoneless/shared-types';
import { ClientSession } from 'mongoose';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

// The wallet holds 100 USDC on chain.
jest.mock('../modules/chains/Settlement', () => ({
  GetSettlement: () => ({
    GetUSDCBalance: jest.fn().mockResolvedValue(100),
    GetSOLBalance: jest.fn().mockResolvedValue(1),
  }),
  IsSimulatedSettlement: jest.fn(() => false),
}));

describe('BalanceModule', () => {
  let module: BalanceModule;
  let mockDb: jest.Mocked<Database>;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    module = new BalanceModule(mockDb);
  });

  describe('BalanceObject', () => {
    it('should create a balance with zero USDC available and pending', () => {
      const balance = module.BalanceObject('acct_z_1', 'acct_z_platform');

      expect(balance.object).toBe('balance');
      expect(balance.account).toBe('acct_z_1');
      expect(balance.platform_account).toBe('acct_z_platform');
      expect(balance.available).toEqual([{ amount: 0, currency: 'usdc' }]);
      expect(balance.pending).toEqual([{ amount: 0, currency: 'usdc' }]);
    });
  });

  describe('CreateBalance', () => {
    it('should persist a new zero balance for the account', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'acct_z_1',
        platform_account: 'acct_z_platform',
      });

      const balance = await module.CreateBalance('acct_z_1');

      expect(mockDb.Set).toHaveBeenCalledWith(
        'Balances',
        balance.id,
        expect.objectContaining({ account: 'acct_z_1' })
      );
      expect(balance.available[0].amount).toBe(0);
    });
  });

  describe('GetBalance', () => {
    it('should return the balance for an account', async () => {
      const mockBalance: Balance = {
        id: 'bal_z_1',
        object: 'balance',
        account: 'acct_z_1',
        platform_account: 'acct_z_platform',
        livemode: false,
        available: [{ amount: 5000, currency: 'usdc' }],
        pending: [{ amount: 0, currency: 'usdc' }],
      };
      mockDb.Find = jest.fn().mockResolvedValue([mockBalance]);

      const result = await module.GetBalance('acct_z_1');

      expect(result).toEqual(mockBalance);
    });

    it('should return null when no balance exists', async () => {
      mockDb.Find = jest.fn().mockResolvedValue([]);
      const result = await module.GetBalance('acct_z_missing');
      expect(result).toBeNull();
    });
  });

  describe('UpdateBalance', () => {
    it('should add to the available balance for an existing currency', () => {
      const balance: Balance = {
        id: 'bal_z_1',
        object: 'balance',
        account: 'acct_z_1',
        platform_account: 'acct_z_platform',
        livemode: false,
        available: [{ amount: 1000, currency: 'usdc' }],
        pending: [{ amount: 0, currency: 'usdc' }],
      };

      const updated = module.UpdateBalance(balance, 500, 'usdc', 'available');

      expect(updated.available[0].amount).toBe(1500);
    });

    it('should subtract from the available balance', () => {
      const balance: Balance = {
        id: 'bal_z_1',
        object: 'balance',
        account: 'acct_z_1',
        platform_account: 'acct_z_platform',
        livemode: false,
        available: [{ amount: 1000, currency: 'usdc' }],
        pending: [{ amount: 0, currency: 'usdc' }],
      };

      const updated = module.UpdateBalance(balance, -300, 'usdc', 'available');

      expect(updated.available[0].amount).toBe(700);
    });

    it('should add a new currency entry when not found', () => {
      const balance: Balance = {
        id: 'bal_z_1',
        object: 'balance',
        account: 'acct_z_1',
        platform_account: 'acct_z_platform',
        livemode: false,
        available: [{ amount: 1000, currency: 'usdc' }],
        pending: [{ amount: 0, currency: 'usdc' }],
      };

      const updated = module.UpdateBalance(balance, 200, 'sol', 'available');

      expect(updated.available).toHaveLength(2);
      expect(updated.available[1]).toEqual({ amount: 200, currency: 'sol' });
    });

    it('should update pending balance separately from available', () => {
      const balance: Balance = {
        id: 'bal_z_1',
        object: 'balance',
        account: 'acct_z_1',
        platform_account: 'acct_z_platform',
        livemode: false,
        available: [{ amount: 1000, currency: 'usdc' }],
        pending: [{ amount: 500, currency: 'usdc' }],
      };

      const updated = module.UpdateBalance(balance, 300, 'usdc', 'pending');

      expect(updated.pending[0].amount).toBe(800);
      expect(updated.available[0].amount).toBe(1000);
    });
  });

  describe('SyncBalance', () => {
    const WAITING = 3000;

    function Holds(available: number, waiting: 'Refunds' | 'Payouts') {
      mockDb.Find2Custom = jest
        .fn()
        .mockResolvedValue([
          { id: 'wa_z_1', wallet_address: 'PlatformWallet' },
        ]);
      mockDb.Find = jest.fn().mockResolvedValue([
        {
          ...module.BalanceObject('acct_z_platform', 'acct_z_platform'),
          available: [{ amount: available, currency: 'usdc' }],
        },
      ]);
      mockDb.Aggregate.mockImplementation(
        async (collection) =>
          (collection === waiting ? [{ total: WAITING }] : []) as never
      );
    }

    describe.each(['Refunds', 'Payouts'] as const)('with %s', (waiting) => {
      it('should leave out of the balance those whose USDC is still in the wallet', async () => {
        Holds(10000 - WAITING, waiting);

        const details = await module.SyncBalance('acct_z_platform');

        expect(details).toMatchObject({
          platform_available: 10000 - WAITING,
          refunds_waiting: waiting === 'Refunds' ? WAITING : 0,
          payouts_waiting: waiting === 'Payouts' ? WAITING : 0,
        });
        expect(mockDb.Update).not.toHaveBeenCalled();
      });

      it('should add a deposit and not those that wait', async () => {
        Holds(5000 - WAITING, waiting);

        expect(await module.SyncBalance('acct_z_platform')).toMatchObject({
          platform_available: 10000 - WAITING,
        });
      });
    });

    it('should change nothing when funds are simulated, whatever is owed', async () => {
      jest.mocked(IsSimulatedSettlement).mockReturnValue(true);
      Holds(10000, 'Payouts');
      const OWED = 2000;
      mockDb.Aggregate.mockImplementation(
        async (collection) =>
          [{ total: collection === 'Balances' ? OWED : WAITING }] as never
      );

      const details = await module.SyncBalance('acct_z_platform');
      jest.mocked(IsSimulatedSettlement).mockReturnValue(false);

      expect(details).toMatchObject({
        wallet_usdc: (10000 + OWED + WAITING + WAITING) / 100,
        platform_available: 10000,
        connected_accounts_owed: OWED,
      });
      expect(mockDb.Update).not.toHaveBeenCalled();
    });

    it('should count the payouts that were sent and not confirmed', async () => {
      Holds(10000 - WAITING, 'Payouts');

      await module.SyncBalance('acct_z_platform');

      expect(mockDb.Aggregate).toHaveBeenCalledWith('Payouts', [
        {
          $match: {
            platform_account: 'acct_z_platform',
            status: { $in: ['pending', 'processing', 'in_transit'] },
          },
        },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]);
    });
  });

  describe('Post', () => {
    const session = {} as ClientSession;
    const posting = {
      account: 'acct_z_1',
      platformAccountId: 'acct_z_platform',
      amount: -400,
      currency: 'usdc',
      type: 'payout' as const,
      source: 'po_z_1',
    };

    function HoldBalance(amount: number): void {
      mockDb.Find = jest.fn().mockResolvedValue([
        {
          id: 'bal_z_1',
          account: 'acct_z_1',
          available: [{ amount, currency: 'usdc' }],
          pending: [],
        },
      ]) as typeof mockDb.Find;
    }

    it('should write the entry and change the balance by its amount, in the transaction', async () => {
      HoldBalance(1000);

      const entry = await module.Post(posting, session);

      expect(entry).toMatchObject({
        account: 'acct_z_1',
        amount: -400,
        type: 'payout',
        source: 'po_z_1',
      });
      expect(mockDb.Find).toHaveBeenCalledWith(
        'Balances',
        'account',
        'acct_z_1',
        session
      );
      expect(mockDb.Set).toHaveBeenCalledWith(
        'BalanceTransactions',
        entry.id,
        entry,
        session
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Balances',
        'bal_z_1',
        { available: [{ amount: 600, currency: 'usdc' }] },
        session
      );
    });

    it('should refuse an amount the balance does not cover, when asked to', async () => {
      HoldBalance(300);

      await expect(
        module.Post({ ...posting, insufficientFunds: 'Not enough.' }, session)
      ).rejects.toMatchObject({
        statusCode: 400,
        type: 'invalid_request_error',
        code: 'balance_insufficient',
        message: 'Not enough.',
      });
      expect(mockDb.Set).not.toHaveBeenCalled();
      expect(mockDb.Update).not.toHaveBeenCalled();
    });

    it('should take an amount equal to the balance', async () => {
      HoldBalance(400);

      await module.Post(
        { ...posting, insufficientFunds: 'Not enough.' },
        session
      );

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Balances',
        'bal_z_1',
        { available: [{ amount: 0, currency: 'usdc' }] },
        session
      );
    });

    it('should refuse an account that has no balance', async () => {
      mockDb.Find = jest.fn().mockResolvedValue([]) as typeof mockDb.Find;

      await expect(module.Post(posting, session)).rejects.toMatchObject({
        statusCode: 404,
      });
      expect(mockDb.Set).not.toHaveBeenCalled();
    });

    describe('with an event service', () => {
      const Emit = jest.fn();

      beforeEach(() => {
        Emit.mockReset();
        module = new BalanceModule(mockDb, { Emit } as unknown as EventService);
        HoldBalance(1000);
      });

      it('should announce an amount that is added, once the transaction is committed', async () => {
        await mockDb.RunTransaction(async (transaction) => {
          await module.Post({ ...posting, amount: 400 }, transaction);
          expect(Emit).not.toHaveBeenCalled();
        });

        expect(Emit).toHaveBeenCalledTimes(1);
        expect(Emit).toHaveBeenCalledWith(
          'balance.available',
          'acct_z_1',
          expect.objectContaining({ id: 'bal_z_1' })
        );
      });

      it('should not announce an amount that is taken', async () => {
        await mockDb.RunTransaction((transaction) =>
          module.Post(posting, transaction)
        );

        expect(Emit).not.toHaveBeenCalled();
      });

      it('should announce nothing when the transaction fails', async () => {
        await expect(
          mockDb.RunTransaction(async (transaction) => {
            await module.Post({ ...posting, amount: 400 }, transaction);
            throw new Error('refused');
          })
        ).rejects.toThrow('refused');

        expect(Emit).not.toHaveBeenCalled();
      });
    });
  });
});
