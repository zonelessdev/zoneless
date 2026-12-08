import { AccountModule } from '../modules/Account';
import { Database } from '../modules/Database';
import { Account } from '@zoneless/shared-types';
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

describe('AccountModule', () => {
  let accountModule: AccountModule;
  let mockDb: jest.Mocked<Database>;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    accountModule = new AccountModule(mockDb);
  });

  // -----------------------------------------------------------------------
  // CreateAccountObject
  // -----------------------------------------------------------------------
  describe('CreateAccountObject', () => {
    it('should create an account with sensible defaults', () => {
      const account = accountModule.CreateAccountObject({});

      expect(account).toMatchObject({
        object: 'account',
        type: 'express',
        business_type: 'individual',
        email: null,
        country: '',
        default_currency: 'usdc',
        charges_enabled: false,
        payouts_enabled: false,
        details_submitted: false,
        metadata: {},
      });
      expect(account.id).toMatch(/^acct_z_test/);
      expect(account.created).toBe(GetFixedTimestamp());
    });

    it('should accept all provided input fields', () => {
      const account = accountModule.CreateAccountObject({
        email: 'seller@marketplace.com',
        business_type: 'company',
        country: 'US',
        default_currency: 'usdc',
        metadata: { order_id: '42' },
      });

      expect(account.email).toBe('seller@marketplace.com');
      expect(account.business_type).toBe('company');
      expect(account.country).toBe('US');
      expect(account.metadata).toEqual({ order_id: '42' });
    });

    it('should set platform_account to self when no platform ID provided', () => {
      const account = accountModule.CreateAccountObject({});
      expect(account.platform_account).toBe(account.id);
    });

    it('should set platform_account to the provided platform ID', () => {
      const account = accountModule.CreateAccountObject({}, 'acct_z_platform');
      expect(account.platform_account).toBe('acct_z_platform');
    });

    it('should initialise capabilities as inactive by default', () => {
      const account = accountModule.CreateAccountObject({});

      expect(account.capabilities).toEqual({
        transfers: 'inactive',
        usdc_payouts: 'inactive',
      });
    });

    it('should set capabilities to pending when requested', () => {
      const account = accountModule.CreateAccountObject({
        capabilities: {
          transfers: { requested: true },
          usdc_payouts: { requested: true },
        },
      });

      expect(account.capabilities).toEqual({
        transfers: 'pending',
        usdc_payouts: 'pending',
      });
    });

    it('should deep-merge settings with defaults', () => {
      const account = accountModule.CreateAccountObject({
        settings: {
          dashboard: { display_name: 'My Store' },
        },
      });

      expect(account.settings?.dashboard?.display_name).toBe('My Store');
      expect(account.settings?.dashboard?.timezone).toBe('Etc/UTC');
      expect(account.settings?.payouts?.schedule?.interval).toBe('daily');
    });
  });

  // -----------------------------------------------------------------------
  // CreateAccount
  // -----------------------------------------------------------------------
  describe('CreateAccount', () => {
    it('should fill in who pays fees and who bears losses when a controller leaves them out', () => {
      const express = accountModule.CreateAccountObject({
        controller: { fees: {}, losses: {} },
      });
      const custom = accountModule.CreateAccountObject({
        type: 'custom',
        controller: { losses: { payments: 'zoneless' } },
      });

      expect(express.controller).toMatchObject({
        fees: { payer: 'application_express' },
        losses: { payments: 'application' },
      });
      expect(custom.controller).toMatchObject({
        fees: { payer: 'application_custom' },
        losses: { payments: 'zoneless' },
      });
    });

    it('should persist the account to the database', async () => {
      const account = await accountModule.CreateAccount({
        email: 'test@example.com',
        country: 'US',
      });

      expect(mockDb.Set).toHaveBeenCalledWith(
        'Accounts',
        account.id,
        expect.objectContaining({
          email: 'test@example.com',
          country: 'US',
        })
      );
    });

    it('should return the created account', async () => {
      const account = await accountModule.CreateAccount({});
      expect(account.object).toBe('account');
      expect(account.id).toBeDefined();
    });
  });

  // -----------------------------------------------------------------------
  // GetAccount
  // -----------------------------------------------------------------------
  describe('GetAccount', () => {
    it('should return the account when found', async () => {
      const mockAccount = { id: 'acct_z_1', object: 'account' } as Account;
      mockDb.Get = jest.fn().mockResolvedValue(mockAccount);

      const result = await accountModule.GetAccount('acct_z_1');
      expect(result).toEqual(mockAccount);
      expect(mockDb.Get).toHaveBeenCalledWith('Accounts', 'acct_z_1');
    });

    it('should return null when not found', async () => {
      const result = await accountModule.GetAccount('nonexistent');
      expect(result).toBeNull();
    });
  });

  // -----------------------------------------------------------------------
  // UpdateAccount
  // -----------------------------------------------------------------------
  describe('UpdateAccount', () => {
    const existingAccount: Account = {
      id: 'acct_z_1',
      object: 'account',
      type: 'express',
      business_type: 'individual',
      email: 'old@example.com',
      country: 'US',
      default_currency: 'usdc',
      created: GetFixedTimestamp(),
      charges_enabled: false,
      payouts_enabled: false,
      details_submitted: false,
      metadata: {},
      platform_account: 'acct_z_platform',
    };

    it('should update the account fields', async () => {
      mockDb.Get = jest.fn().mockResolvedValue(existingAccount);

      const result = await accountModule.UpdateAccount('acct_z_1', {
        email: 'new@example.com',
      });

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Accounts',
        'acct_z_1',
        expect.objectContaining({ email: 'new@example.com' })
      );
      expect(result).toEqual(existingAccount);
    });

    it('should keep the settings an update does not give', async () => {
      const account = accountModule.CreateAccountObject();
      mockDb.Get = jest.fn().mockResolvedValue(account);

      await accountModule.UpdateAccount(account.id, {
        settings: { payouts: { schedule: { interval: 'weekly' } } },
      });

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Accounts',
        account.id,
        expect.objectContaining({
          settings: expect.objectContaining({
            branding: account.settings?.branding,
            dashboard: account.settings?.dashboard,
            payouts: {
              debit_negative_balances: true,
              schedule: { delay_days: 2, interval: 'weekly' },
              statement_descriptor: null,
            },
          }),
        })
      );
    });

    it('should throw when account not found after update', async () => {
      mockDb.Get = jest.fn().mockResolvedValue(null);

      await expect(
        accountModule.UpdateAccount('acct_z_missing', {
          email: 'test@example.com',
        })
      ).rejects.toThrow('Account not found');
    });
  });

  // -----------------------------------------------------------------------
  // DeleteAccount
  // -----------------------------------------------------------------------
  describe('DeleteAccount', () => {
    it('should delete the account and return confirmation', async () => {
      mockDb.Get = jest
        .fn()
        .mockResolvedValue({ id: 'acct_z_1', object: 'account' });

      const result = await accountModule.DeleteAccount('acct_z_1');

      expect(mockDb.Delete).toHaveBeenCalledWith('Accounts', 'acct_z_1');
      expect(result).toEqual({
        id: 'acct_z_1',
        object: 'account',
        deleted: true,
      });
    });

    it('should throw when account not found', async () => {
      await expect(accountModule.DeleteAccount('nonexistent')).rejects.toThrow(
        'Account not found'
      );
    });
  });

  // -----------------------------------------------------------------------
  // Lifecycle helpers
  // -----------------------------------------------------------------------
  describe('TOSAccepted', () => {
    it('should set tos_acceptance with timestamp', async () => {
      const existing = {
        id: 'acct_z_1',
        object: 'account',
        platform_account: 'acct_z_platform',
      } as Account;
      mockDb.Get = jest.fn().mockResolvedValue(existing);

      await accountModule.TOSAccepted('acct_z_1', '1.2.3.4', 'TestAgent');

      expect(mockDb.Update).toHaveBeenCalledWith('Accounts', 'acct_z_1', {
        tos_acceptance: {
          date: GetFixedTimestamp(),
          ip: '1.2.3.4',
          user_agent: 'TestAgent',
          service_agreement: 'full',
        },
      });
    });
  });

  describe('DetailsSubmitted', () => {
    it('should set details_submitted to true', async () => {
      const existing = {
        id: 'acct_z_1',
        object: 'account',
        platform_account: 'acct_z_platform',
      } as Account;
      mockDb.Get = jest.fn().mockResolvedValue(existing);

      await accountModule.DetailsSubmitted('acct_z_1');

      expect(mockDb.Update).toHaveBeenCalledWith('Accounts', 'acct_z_1', {
        details_submitted: true,
      });
    });
  });

  describe('PayoutsEnabled', () => {
    it('should enable payouts and activate capabilities', async () => {
      const existing = {
        id: 'acct_z_1',
        object: 'account',
        platform_account: 'acct_z_platform',
        capabilities: { transfers: 'inactive', usdc_payouts: 'inactive' },
      } as Account;
      mockDb.Get = jest.fn().mockResolvedValue(existing);

      await accountModule.PayoutsEnabled('acct_z_1');

      expect(mockDb.Update).toHaveBeenCalledWith('Accounts', 'acct_z_1', {
        payouts_enabled: true,
        capabilities: {
          transfers: 'active',
          usdc_payouts: 'active',
        },
      });
    });
  });

  describe('RejectAccount', () => {
    it('should disable the account and set rejection reason', async () => {
      const existing = {
        id: 'acct_z_1',
        object: 'account',
        platform_account: 'acct_z_platform',
        payouts_enabled: true,
        charges_enabled: true,
        capabilities: { transfers: 'active', usdc_payouts: 'active' },
        requirements: {
          alternatives: [],
          current_deadline: null,
          currently_due: ['tos_acceptance'],
          disabled_reason: null,
          errors: [],
          eventually_due: [],
          past_due: [],
          pending_verification: [],
        },
      } as unknown as Account;
      mockDb.Get = jest.fn().mockResolvedValue(existing);

      await accountModule.RejectAccount('acct_z_1', { reason: 'fraud' });

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Accounts',
        'acct_z_1',
        expect.objectContaining({
          charges_enabled: false,
          payouts_enabled: false,
        })
      );
    });

    it.each([
      'credit',
      'fraud_no_intent_to_fulfill',
      'fraud_other',
      'fraud_payment_method_casher',
      'fraud_payment_method_tester',
    ] as const)(
      'should reject an account for %s, as Stripe does',
      async (reason) => {
        mockDb.Get = jest.fn().mockResolvedValue({
          id: 'acct_z_1',
          object: 'account',
          platform_account: 'acct_z_platform',
          requirements: { disabled_reason: null, currently_due: [] },
        } as unknown as Account);

        await accountModule.RejectAccount('acct_z_1', { reason });

        expect(mockDb.Update).toHaveBeenCalledWith(
          'Accounts',
          'acct_z_1',
          expect.objectContaining({
            requirements: expect.objectContaining({
              disabled_reason: `rejected.${reason}`,
            }),
          })
        );
      }
    );
  });

  describe('UnrejectAccount', () => {
    it('should clear rejection and re-enable payments and payouts', async () => {
      const existing = {
        id: 'acct_z_1',
        object: 'account',
        platform_account: 'acct_z_platform',
        charges_enabled: false,
        payouts_enabled: false,
        capabilities: { transfers: 'inactive', usdc_payouts: 'inactive' },
        requirements: {
          currently_due: [],
          disabled_reason: 'rejected.fraud',
          errors: [],
          eventually_due: [],
          past_due: [],
          pending_verification: [],
        },
      } as unknown as Account;
      mockDb.Get = jest
        .fn()
        .mockResolvedValueOnce(existing)
        .mockResolvedValueOnce({
          ...existing,
          charges_enabled: true,
          payouts_enabled: true,
          requirements: { ...existing.requirements, disabled_reason: null },
        });

      await accountModule.UnrejectAccount('acct_z_1');

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Accounts',
        'acct_z_1',
        expect.objectContaining({
          charges_enabled: true,
          payouts_enabled: true,
          requirements: expect.objectContaining({ disabled_reason: null }),
        })
      );
    });

    it('should error when the account is not rejected', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'acct_z_1',
        requirements: { disabled_reason: null, currently_due: [] },
      } as unknown as Account);

      await expect(accountModule.UnrejectAccount('acct_z_1')).rejects.toThrow(
        /Only accounts rejected/
      );
    });
  });

  describe('ChargesDisabled', () => {
    it('should pause payments without rejecting', async () => {
      const existing = {
        id: 'acct_z_1',
        charges_enabled: true,
        requirements: { disabled_reason: null, currently_due: [] },
      } as unknown as Account;
      mockDb.Get = jest
        .fn()
        .mockResolvedValueOnce(existing)
        .mockResolvedValueOnce({ ...existing, charges_enabled: false });

      await accountModule.ChargesDisabled('acct_z_1');

      expect(mockDb.Update).toHaveBeenCalledWith('Accounts', 'acct_z_1', {
        charges_enabled: false,
      });
    });
  });

  describe('SearchAccounts', () => {
    it('should return an empty list for a blank query', async () => {
      const result = await accountModule.SearchAccounts(
        'acct_z_platform',
        '  '
      );

      expect(result).toEqual({
        object: 'list',
        data: [],
        has_more: false,
        url: '/v1/accounts/search',
      });
      expect(mockDb.Aggregate).not.toHaveBeenCalled();
    });

    it('should search accounts and persons then return matching accounts', async () => {
      const matched = {
        id: 'acct_z_connected',
        created: 1700000000,
        email: 'kurniawan.anto7@gmail.com',
        platform_account: 'acct_z_platform',
      } as Account;

      mockDb.Aggregate = jest
        .fn()
        .mockResolvedValueOnce([{ id: 'acct_z_connected' }])
        .mockResolvedValueOnce([{ account: 'acct_z_connected' }])
        .mockResolvedValueOnce([]);
      mockDb.Get = jest.fn().mockResolvedValue(matched);

      const result = await accountModule.SearchAccounts(
        'acct_z_platform',
        'kurniawan.anto7@gmail.com'
      );

      expect(mockDb.Aggregate).toHaveBeenCalledTimes(3);
      expect(mockDb.Aggregate).toHaveBeenNthCalledWith(
        1,
        'Accounts',
        expect.any(Array)
      );
      expect(mockDb.Aggregate).toHaveBeenNthCalledWith(
        2,
        'Persons',
        expect.any(Array)
      );
      expect(mockDb.Aggregate).toHaveBeenNthCalledWith(
        3,
        'VerificationSessions',
        expect.any(Array)
      );
      expect(result.data).toEqual([matched]);
      expect(result.has_more).toBe(false);
      expect(result.url).toBe('/v1/accounts/search');
    });

    it('should skip person search when account matches already fill the limit', async () => {
      mockDb.Aggregate = jest
        .fn()
        .mockResolvedValueOnce([{ id: 'acct_z_1' }, { id: 'acct_z_2' }]);
      mockDb.Get = jest
        .fn()
        .mockResolvedValueOnce({
          id: 'acct_z_1',
          created: 2,
        } as Account)
        .mockResolvedValueOnce({
          id: 'acct_z_2',
          created: 1,
        } as Account);

      const result = await accountModule.SearchAccounts(
        'acct_z_platform',
        'anto',
        { limit: 1 }
      );

      expect(mockDb.Aggregate).toHaveBeenCalledTimes(1);
      expect(result.data).toHaveLength(1);
      expect(result.has_more).toBe(true);
    });

    it('should return the related account for a verification session id', async () => {
      const matched = {
        id: 'acct_z_connected',
        created: 1700000000,
        platform_account: 'acct_z_platform',
      } as Account;

      mockDb.Aggregate = jest
        .fn()
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ related_account: 'acct_z_connected' }]);
      mockDb.Get = jest.fn().mockResolvedValue(matched);

      const result = await accountModule.SearchAccounts(
        'acct_z_platform',
        '21d342ef-6572-47ee-b305-39b233c0d2a2'
      );

      expect(mockDb.Aggregate).toHaveBeenNthCalledWith(
        3,
        'VerificationSessions',
        [
          {
            $match: {
              platform_account: 'acct_z_platform',
              $or: [
                {
                  id: {
                    $regex: '21d342ef-6572-47ee-b305-39b233c0d2a2',
                    $options: 'i',
                  },
                },
                {
                  provider_session_id: {
                    $regex: '21d342ef-6572-47ee-b305-39b233c0d2a2',
                    $options: 'i',
                  },
                },
              ],
            },
          },
          { $project: { related_account: 1 } },
          { $limit: 11 },
        ]
      );
      expect(result.data).toEqual([matched]);
      expect(result.has_more).toBe(false);
    });

    it('should return the related account for a Zoneless verification session id', async () => {
      const matched = {
        id: 'acct_z_connected',
        created: 1700000000,
        platform_account: 'acct_z_platform',
      } as Account;

      mockDb.Aggregate = jest
        .fn()
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ related_account: 'acct_z_connected' }]);
      mockDb.Get = jest.fn().mockResolvedValue(matched);

      const result = await accountModule.SearchAccounts(
        'acct_z_platform',
        'vs_z_abc123'
      );

      expect(mockDb.Aggregate).toHaveBeenNthCalledWith(
        3,
        'VerificationSessions',
        expect.arrayContaining([
          expect.objectContaining({
            $match: expect.objectContaining({
              $or: [
                { id: { $regex: 'vs_z_abc123', $options: 'i' } },
                {
                  provider_session_id: {
                    $regex: 'vs_z_abc123',
                    $options: 'i',
                  },
                },
              ],
            }),
          }),
        ])
      );
      expect(result.data).toEqual([matched]);
    });
  });
});
