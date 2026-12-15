import { IsOperatorMode } from '../modules/AppConfig';
import {
  IsDisabledPlatform,
  IsPlatformAccount,
  GetPlatformAccountId,
  CanAccessAccount,
  OwnedByAccount,
  OwnedByPlatform,
} from '../modules/PlatformAccess';
import { ERRORS } from '../utils/Errors';
import { Account } from '@zoneless/shared-types';

function MakeAccount(id: string, platformAccount: string): Account {
  return {
    id,
    object: 'account',
    type: 'express',
    business_type: 'individual',
    email: null,
    country: 'US',
    default_currency: 'usdc',
    created: 0,
    charges_enabled: false,
    payouts_enabled: false,
    details_submitted: false,
    metadata: {},
    platform_account: platformAccount,
  };
}

describe('PlatformAccess', () => {
  describe('IsDisabledPlatform', () => {
    const disabled = {
      ...MakeAccount('acct_z_1', 'acct_z_1'),
      managed: { disabled: true },
    } as Account;

    it.each([
      ['a platform its operator has disabled', true, disabled, true],
      ['one that is not disabled', true, MakeAccount('a', 'a'), false],
      ['an account that is missing', true, null, false],
      ['any platform of an instance with no operator', false, disabled, false],
    ])(
      'should say whether it is disabled: %s',
      (_case, operatorMode, platform, expected) => {
        jest.mocked(IsOperatorMode).mockReturnValueOnce(operatorMode);
        expect(IsDisabledPlatform(platform)).toBe(expected);
      }
    );
  });

  describe('IsPlatformAccount', () => {
    it('should return true for a self-referential platform account', () => {
      const platform = MakeAccount('acct_z_1', 'acct_z_1');
      expect(IsPlatformAccount(platform)).toBe(true);
    });

    it('should return false for a connected account', () => {
      const connected = MakeAccount('acct_z_2', 'acct_z_1');
      expect(IsPlatformAccount(connected)).toBe(false);
    });
  });

  describe('GetPlatformAccountId', () => {
    it('should return own ID for a platform account', () => {
      const platform = MakeAccount('acct_z_1', 'acct_z_1');
      expect(GetPlatformAccountId(platform)).toBe('acct_z_1');
    });

    it('should return the parent platform ID for a connected account', () => {
      const connected = MakeAccount('acct_z_2', 'acct_z_1');
      expect(GetPlatformAccountId(connected)).toBe('acct_z_1');
    });
  });

  describe('CanAccessAccount', () => {
    it('should allow self-access', () => {
      const account = MakeAccount('acct_z_1', 'acct_z_platform');
      expect(CanAccessAccount('acct_z_1', account)).toBe(true);
    });

    it('should allow platform to access its connected accounts', () => {
      const connected = MakeAccount('acct_z_seller', 'acct_z_platform');
      expect(CanAccessAccount('acct_z_platform', connected)).toBe(true);
    });

    it('should deny access from unrelated accounts', () => {
      const connected = MakeAccount('acct_z_seller', 'acct_z_platform');
      expect(CanAccessAccount('acct_z_other', connected)).toBe(false);
    });

    it('should deny connected accounts from accessing the platform', () => {
      const platform = MakeAccount('acct_z_platform', 'acct_z_platform');
      expect(CanAccessAccount('acct_z_seller', platform)).toBe(false);
    });
  });

  describe('OwnedByPlatform', () => {
    const customer = { id: 'cus_1', platform_account: 'acct_platform' };

    it('should return an object of the platform', () => {
      expect(
        OwnedByPlatform(
          customer,
          'acct_platform',
          ERRORS.CUSTOMER_NOT_FOUND,
          'cus_1'
        )
      ).toBe(customer);
    });

    it.each([
      ['an object of another platform', customer],
      ['an object that is missing', null],
    ])('should refuse %s as not found', (_case, found) => {
      expect(() =>
        OwnedByPlatform(found, 'acct_other', ERRORS.CUSTOMER_NOT_FOUND, 'cus_1')
      ).toThrow(
        expect.objectContaining({
          statusCode: ERRORS.CUSTOMER_NOT_FOUND.status,
          message: ERRORS.CUSTOMER_NOT_FOUND.message,
          missing: expect.objectContaining({ id: 'cus_1' }),
        })
      );
    });
  });

  describe('OwnedByAccount', () => {
    const person = { id: 'person_1', account: 'acct_connected' };

    it('should return an object of the account', () => {
      expect(
        OwnedByAccount(
          person,
          'acct_connected',
          ERRORS.PERSON_NOT_FOUND,
          'person_1'
        )
      ).toBe(person);
    });

    it.each([
      ['an object of another account', person],
      ['an object that is missing', null],
    ])('should refuse %s as not found', (_case, found) => {
      expect(() =>
        OwnedByAccount(found, 'acct_other', ERRORS.PERSON_NOT_FOUND, 'person_1')
      ).toThrow(
        expect.objectContaining({
          statusCode: ERRORS.PERSON_NOT_FOUND.status,
          message: ERRORS.PERSON_NOT_FOUND.message,
          missing: expect.objectContaining({ id: 'person_1' }),
        })
      );
    });
  });
});
