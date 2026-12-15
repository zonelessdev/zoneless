import { BalanceTransactionModule } from '../modules/BalanceTransaction';
import { Database } from '../modules/Database';
import { CreateMockDatabase, ResetIdCounter, GetFixedTimestamp } from './Setup';

describe('BalanceTransactionModule', () => {
  let module: BalanceTransactionModule;
  let mockDb: jest.Mocked<Database>;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    module = new BalanceTransactionModule(mockDb);
  });

  describe('BalanceTransactionObject', () => {
    it('should create a balance transaction with correct fields', () => {
      const txn = module.BalanceTransactionObject({
        amount: 5000,
        currency: 'usdc',
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        type: 'transfer',
        source: 'tr_z_1',
        description: 'Marketplace sale',
        metadata: {},
        status: 'available',
        available_on: GetFixedTimestamp(),
      });

      expect(txn.object).toBe('balance_transaction');
      expect(txn.amount).toBe(5000);
      expect(txn.currency).toBe('usdc');
      expect(txn.account).toBe('acct_z_1');
      expect(txn.platform_account).toBe('acct_z_platform');
      expect(txn.type).toBe('transfer');
      expect(txn.source).toBe('tr_z_1');
      expect(txn.net).toBe(5000); // no fee
      expect(txn.fee).toBe(0);
      expect(txn.id).toMatch(/^txn_z_test/);
    });

    it('should calculate net after fee', () => {
      const txn = module.BalanceTransactionObject({
        amount: 10000,
        currency: 'usdc',
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        type: 'payout',
        fee: 250,
        status: 'pending',
      });

      expect(txn.net).toBe(9750);
      expect(txn.fee).toBe(250);
    });

    it.each([
      ['transfer', 'transfer'],
      ['transfer_refund', 'transfer_reversal'],
      ['transfer_cancel', 'transfer_reversal'],
    ] as const)('should report a %s as a %s', (type, category) => {
      const txn = module.BalanceTransactionObject({
        amount: 1000,
        currency: 'usdc',
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        type,
        status: 'available',
      });

      expect(txn.reporting_category).toBe(category);
    });

    it('should report a payment with the charges, and its refund with the refunds', () => {
      const Category = (type: 'payment' | 'payment_refund') =>
        module.BalanceTransactionObject({
          amount: 1000,
          currency: 'usdc',
          account: 'acct_z_1',
          platformAccountId: 'acct_z_platform',
          type,
          status: 'available',
        }).reporting_category;

      expect(Category('payment')).toBe('charge');
      expect(Category('payment_refund')).toBe('refund');
    });

    it('should map payout-related types to payout reporting category', () => {
      const txn = module.BalanceTransactionObject({
        amount: -1000,
        currency: 'usdc',
        account: 'acct_z_1',
        platformAccountId: 'acct_z_platform',
        type: 'payout_failure',
        status: 'available',
      });

      expect(txn.reporting_category).toBe('payout');
    });
  });

  describe('GetBalanceTransaction', () => {
    it('should retrieve a transaction by ID', async () => {
      const mockTxn = { id: 'txn_z_1', object: 'balance_transaction' };
      mockDb.Get = jest.fn().mockResolvedValue(mockTxn);

      const result = await module.GetBalanceTransaction('txn_z_1');
      expect(result).toEqual(mockTxn);
      expect(mockDb.Get).toHaveBeenCalledWith('BalanceTransactions', 'txn_z_1');
    });

    it('should return null when not found', async () => {
      const result = await module.GetBalanceTransaction('nonexistent');
      expect(result).toBeNull();
    });
  });
});
