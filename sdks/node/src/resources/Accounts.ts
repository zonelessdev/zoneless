import type { Account } from '@zoneless/shared-types';
import { Accounts as AccountMethods } from '../generated/Accounts';
import type { RequestExtraOptions } from '../HttpClient';

/** @see https://docs.zoneless.com/accounts */
export class Accounts extends AccountMethods {
  /** @deprecated Use `retrieveCurrent`. */
  retrieveMe(options?: RequestExtraOptions): Promise<Account> {
    return this.retrieveCurrent(options);
  }
}
