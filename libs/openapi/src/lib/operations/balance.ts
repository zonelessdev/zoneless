import { ListBalanceTransactionsSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

export const BALANCE_OPERATIONS: ApiOperation[] = [
  {
    method: 'get',
    path: '/v1/balance',
    tag: 'Balance',
    summary: 'Retrieve balance',
    description:
      'Retrieves the current account balance, based on the authentication that was used to make the request.\n\nFor platforms, you can optionally pass the `Zoneless-Account` header to retrieve the balance of a connected account on their behalf.',
    response: { type: 'Balance' },
    connectedAccount: 'optional',
    returns:
      'Returns a `Balance` object for the account that was authenticated in the request, or for the connected account specified via the `Zoneless-Account` header.',
    moreExamples: [
      {
        title: "Retrieving a connected account's balance",
        description:
          'As a platform, you can retrieve the balance of any connected account by passing the `Zoneless-Account` header with the connected account ID.',
        account: 'acct_z_1Nv0FGQ9RKHgCVdK',
      },
    ],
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` transactions, starting after transaction `starting_after`. Each entry in the array is a separate balance transaction object. If no more transactions are available, the resulting array is empty.',
    moreExamples: [
      {
        title: 'Filtering by type',
        description:
          'You can filter balance transactions by type to see only specific kinds of transactions, such as all transfers or all payouts.',
        params: { type: 'transfer', limit: 10 },
      },
      {
        title: 'Filtering by date range',
        description:
          'Use the `created` parameter to filter transactions by their creation date. This is useful for generating reports or reconciling balances for a specific time period.',
        params: { created: { gte: 1704067200, lt: 1706745600 } },
      },
    ],
  },
  {
    method: 'get',
    path: '/v1/balance_transactions/{id}',
    tag: TRANSACTIONS_TAG,
    summary: 'Retrieve a balance transaction',
    description: 'Retrieves the balance transaction with the given ID.',
    response: { type: 'BalanceTransaction' },
    example: { path: { id: 'txn_z_1MiN3gLkdIwHu7ixxapQrznl' } },
    returns:
      'Returns a balance transaction if a valid balance transaction ID was provided. Raises an error otherwise.',
  },
];
