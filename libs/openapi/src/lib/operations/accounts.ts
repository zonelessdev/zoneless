import {
  CreateAccountSchema,
  ListAccountsSchema,
  RejectAccountSchema,
  UpdateAccountSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Accounts';

export const ACCOUNT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/accounts',
    tag: TAG,
    summary: 'Create an account',
    description:
      'Creates a connected account for one of your users. For most use cases you only need to provide `country` and `email`; the onboarding flow collects the rest.',
    body: CreateAccountSchema,
    response: { type: 'Account' },
    status: 201,
  },
  {
    method: 'get',
    path: '/v1/accounts',
    tag: TAG,
    summary: 'List all connected accounts',
    description:
      'Returns a list of accounts connected to your platform. This endpoint requires a platform API key.',
    query: ListAccountsSchema,
    response: { list: 'Account' },
  },
  {
    method: 'get',
    path: '/v1/accounts/me',
    tag: TAG,
    summary: 'Retrieve your own account',
    description: 'Retrieves the account that the API key belongs to.',
    response: { type: 'Account' },
    extension: true,
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}',
    tag: TAG,
    summary: 'Retrieve an account',
    description: 'Retrieves the details of an account.',
    response: { type: 'Account' },
  },
  {
    method: 'post',
    path: '/v1/accounts/{account}',
    tag: TAG,
    summary: 'Update an account',
    description:
      'Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    body: UpdateAccountSchema,
    response: { type: 'Account' },
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}',
    tag: TAG,
    summary: 'Delete an account',
    description: 'Deletes a connected account that you manage.',
    response: { type: 'AccountDeletedResponse' },
  },
  {
    method: 'post',
    path: '/v1/accounts/{account}/reject',
    tag: TAG,
    summary: 'Reject an account',
    description:
      'Rejects an account that you have flagged as suspicious. Only accounts where your platform is liable for negative account balances, which includes Custom and Express accounts, can be rejected, and only after all balances are zero.',
    body: RejectAccountSchema,
    response: { type: 'Account' },
  },
];
