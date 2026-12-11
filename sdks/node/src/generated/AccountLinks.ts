// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { AccountLink } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource } from '../resources/Base';
import type { CreateAccountLinkInput } from './Inputs';

export class AccountLinks extends BaseResource {
  /**
   * Creates an AccountLink object that includes a single-use URL that the platform can redirect their user to in order to take them through the onboarding flow. Account links expire after 1 hour.
   *
   * @see https://docs.zoneless.com/account-links/create
   */
  create(
    params: CreateAccountLinkInput,
    options?: RequestExtraOptions
  ): Promise<AccountLink> {
    return this.Send<AccountLink>('POST', `/account_links`, params, options);
  }
}
