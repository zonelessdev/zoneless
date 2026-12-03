import { ListBalanceTransactionsSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

export const BALANCE_OPERATIONS: ApiOperation[] = [
  {
    method: 'get',
    path: '/v1/balance',
    tag: 'Balance',
    summary: 'Retrieve balance',
    description:
      'Retrieves the current account balance, based on the authentication that was used to make the request.',
    response: { type: 'Balance' },
    connectedAccount: 'optional',
  },
];

const TRANSACTIONS_TAG = 'Balance Transactions';

export const BALANCE_TRANSACTION_OPERATIONS: ApiOperation[] = [
  {
    method: 'get',
    path: '/v1/balance_transactions',
    tag: TRANSACTIONS_TAG,
    summary: 'List all balance transactions',
    description:
      'Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first.',
    query: ListBalanceTransactionsSchema,
    response: { list: 'BalanceTransaction' },
    connectedAccount: 'optional',
  },
  {
    method: 'get',
    path: '/v1/balance_transactions/{id}',
    tag: TRANSACTIONS_TAG,
    summary: 'Retrieve a balance transaction',
    description: 'Retrieves the balance transaction with the given ID.',
    response: { type: 'BalanceTransaction' },
  },
];
