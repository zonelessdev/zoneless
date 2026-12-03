import type { LoginLink } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource } from './Base';

/** @deprecated Use `accounts.createLoginLink`. */
export class LoginLinks extends BaseResource {
  /** @deprecated Use `accounts.createLoginLink`. */
  create(account: string, options?: RequestExtraOptions): Promise<LoginLink> {
    return this.Send<LoginLink>(
      'POST',
      `/accounts/${account}/login_links`,
      undefined,
      options
    );
  }
}
