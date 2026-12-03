import { BaseResource } from './Base';
import { ApplyDateFilter } from '../utils';
import { BalanceTransaction, ListResponse } from '@zoneless/shared-types';
import type { ListBalanceTransactionsInput } from '../generated/Inputs';

export interface BalanceTransactionRequestOptions {
  /** Connected account ID to retrieve/list balance transactions for */
  zonelessAccount?: string;
}

/**
 * @see https://docs.zoneless.com/balance-transactions
 */
export class BalanceTransactions extends BaseResource {
  /** @see https://docs.zoneless.com/balance-transactions/retrieve */
  async retrieve(
    id: string,
    options: BalanceTransactionRequestOptions = {}
  ): Promise<BalanceTransaction> {
    return this.client.Get<BalanceTransaction>(
      `/balance_transactions/${id}`,
      undefined,
      options
    );
  }

  /** @see https://docs.zoneless.com/balance-transactions/list */
  async list(
    params: ListBalanceTransactionsInput = {},
    options: BalanceTransactionRequestOptions = {}
  ): Promise<ListResponse<BalanceTransaction>> {
    return this.client.Get<ListResponse<BalanceTransaction>>(
      '/balance_transactions',
      this.BuildQuery(params),
      options
    );
  }

  private BuildQuery(
    params: ListBalanceTransactionsInput
  ): Record<string, string | number | undefined> {
    const query: Record<string, string | number | undefined> = {
      limit: params.limit,
      starting_after: params.starting_after,
      ending_before: params.ending_before,
      type: params.type,
      source: params.source,
      currency: params.currency,
      payout: params.payout,
    };

    ApplyDateFilter(query, 'created', params.created);

    return query;
  }
}
