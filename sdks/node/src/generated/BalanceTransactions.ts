// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { BalanceTransaction } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type { ListBalanceTransactionsInput } from './Inputs';

export class BalanceTransactions extends BaseResource {
  /** Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first. */
  list(
    params?: ListBalanceTransactionsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<BalanceTransaction> {
    return this.SendList<BalanceTransaction>(
      `/balance_transactions`,
      params,
      options
    );
  }

  /** Retrieves the balance transaction with the given ID. */
  retrieve(
    id: string,
    options?: RequestExtraOptions
  ): Promise<BalanceTransaction>;
  retrieve(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<BalanceTransaction>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<BalanceTransaction> {
    return this.Send<BalanceTransaction>(
      'GET',
      `/balance_transactions/${id}`,
      params,
      options
    );
  }
}
