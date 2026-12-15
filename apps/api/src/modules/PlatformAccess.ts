/**
 * @fileOverview Platform Access Helpers
 *
 * Provides utility functions for determining platform ownership and
 * access control in a multi-tenant architecture.
 *
 * A "platform" is an account where `platform_account` equals its own `id` (self-referential).
 * Connected accounts have a `platform_account` field pointing to their parent platform.
 *
 * @module PlatformAccess
 */

import { Account as AccountType } from '@zoneless/shared-types';
import { AppError } from '../utils/AppError';
import { ERRORS, type ErrorDefinition } from '../utils/Errors';
import { IsOperatorMode } from './AppConfig';

/**
 * Determines if an account is a platform (root account).
 * Platform accounts have `platform_account` equal to their own `id` (self-referential).
 *
 * @param account - The account to check
 * @returns True if the account is a platform
 */
export function IsPlatformAccount(account: AccountType): boolean {
  return account.platform_account === account.id;
}

/** Whether the operator of a managed instance has disabled a platform. */
export function IsDisabledPlatform(platform: AccountType | null): boolean {
  return IsOperatorMode() && platform?.managed?.disabled === true;
}

/** Refuses a payment that a buyer would make to a disabled platform. */
export function AssertTakesPayments(platform: AccountType | null): void {
  if (IsDisabledPlatform(platform)) {
    throw AppError.From(
      ERRORS.ACCOUNT_DISABLED,
      'This merchant cannot take payments at the moment. Contact them for help.'
    );
  }
}

/**
 * Gets the platform account ID for any account.
 * Returns the platform_account field (which is the platform's ID for connected accounts,
 * or the account's own ID for platform accounts).
 *
 * @param account - The account to get the platform for
 * @returns The platform account ID
 */
export function GetPlatformAccountId(account: AccountType): string {
  return account.platform_account;
}

/**
 * Checks if a user account can access a target account.
 * Access is granted if:
 * 1. They are the same account (self-access)
 * 2. The user is the platform that owns the target account
 *
 * @param userAccountId - The requesting user's account ID
 * @param targetAccount - The target account being accessed
 * @returns True if access is allowed
 */
export function CanAccessAccount(
  userAccountId: string,
  targetAccount: AccountType
): boolean {
  // Self-access is always allowed
  if (userAccountId === targetAccount.id) {
    return true;
  }

  // Platform can access its connected accounts
  if (targetAccount.platform_account === userAccountId) {
    return true;
  }

  return false;
}

/**
 * The object, when the platform owns it. One that is missing and one that
 * another platform owns are refused with the same error, so the answer does
 * not say which IDs exist. `id` is the ID it was looked for by.
 */
export function OwnedByPlatform<T extends { platform_account?: string | null }>(
  found: T | null | undefined,
  platformAccountId: string,
  notFound: ErrorDefinition,
  id: string
): T {
  if (!found || found.platform_account !== platformAccountId) {
    throw AppError.Missing(notFound, id);
  }
  return found;
}

/**
 * The object, when the account holds it: a person or a wallet of the account,
 * or an API key or a webhook endpoint of the platform. It is refused as
 * `OwnedByPlatform` refuses.
 */
export function OwnedByAccount<T extends { account?: string | null }>(
  found: T | null | undefined,
  accountId: string,
  notFound: ErrorDefinition,
  id: string
): T {
  if (!found || found.account !== accountId) {
    throw AppError.Missing(notFound, id);
  }
  return found;
}
