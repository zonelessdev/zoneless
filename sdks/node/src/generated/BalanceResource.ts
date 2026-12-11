// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Balance } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource } from '../resources/Base';
import type { ExpandableInput } from './Inputs';

export class BalanceResource extends BaseResource {
  /**
   * Retrieves the current account balance, based on the authentication that was used to make the request.
   *
   * @see https://docs.zoneless.com/balance/retrieve
   */
  retrieve(options?: RequestExtraOptions): Promise<Balance>;
  retrieve(
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Balance>;
  retrieve(params?: object, options?: RequestExtraOptions): Promise<Balance> {
    return this.Send<Balance>('GET', `/balance`, params, options);
  }
}
