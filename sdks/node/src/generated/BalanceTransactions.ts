// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { BalanceTransaction } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type { ExpandableInput, ListBalanceTransactionsInput } from './Inputs';

export class BalanceTransactions extends BaseResource {
  /**
   * Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first.
   *
   * @see https://docs.zoneless.com/balance-transactions/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<BalanceTransaction>;
  list(
    params?: ListBalanceTransactionsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<BalanceTransaction>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<BalanceTransaction> {
    return this.SendList<BalanceTransaction>(
      `/balance_transactions`,
      params,
      options
    );
  }

  /**
   * Retrieves the balance transaction with the given ID.
   *
   * @see https://docs.zoneless.com/balance-transactions/retrieve
   */
  retrieve(
    id: string,
    options?: RequestExtraOptions
  ): Promise<BalanceTransaction>;
  retrieve(
    id: string,
    params?: ExpandableInput,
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
