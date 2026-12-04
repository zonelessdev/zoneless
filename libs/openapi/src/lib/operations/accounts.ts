import {
  CreateAccountSchema,
  ListAccountsSchema,
  RejectAccountSchema,
  UpdateAccountSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Accounts';
const EXAMPLE_PATH = { account: 'acct_z_1Nv0FGQ9RKHgCVdK' };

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
    notes: [
      {
        variant: 'info',
        title: 'Quick start:',
        text: 'For most use cases, you only need to provide `country` and `email`. The onboarding flow collects the rest.',
      },
    ],
    example: {
      params: {
        country: 'US',
        email: 'tom.jones@example.com',
        controller: {
          losses: { payments: 'application' },
          zoneless_dashboard: { type: 'express' },
        },
      },
    },
    returns: 'Returns an `Account` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/create',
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` accounts, starting after account `starting_after`. Each entry in the array is a separate `Account` object. If no more accounts are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/list',
  },
  {
    method: 'get',
    path: '/v1/accounts/me',
    tag: TAG,
    summary: 'Retrieve your own account',
    description: 'Retrieves the account that the API key belongs to.',
    response: { type: 'Account' },
    extension: true,
    notes: [
      {
        variant: 'info',
        title: 'Zoneless extension:',
        text: 'This endpoint is specific to Zoneless. Use it to find out which account an API key belongs to.',
      },
    ],
    returns: 'Returns the `Account` object of the API key.',
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}',
    tag: TAG,
    summary: 'Retrieve an account',
    description: 'Retrieves the details of an account.',
    response: { type: 'Account' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an `Account` object if the call succeeds. If the account ID does not exist, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/retrieve',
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
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '6735' } },
    },
    returns:
      'Returns an `Account` object if the call succeeds. If the account ID does not exist or another issue occurs, this call raises an error. Some validations do not raise an error and populate the `requirements.errors` array instead.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/update',
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}',
    tag: TAG,
    summary: 'Delete an account',
    description: 'Deletes a connected account that you manage.',
    response: { type: 'AccountDeletedResponse' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an object with a `deleted` parameter if the call succeeds. If the account ID does not exist, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/delete',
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
    example: { path: EXAMPLE_PATH, params: { reason: 'fraud' } },
    returns:
      'Returns an `Account` object with `payouts_enabled` and `charges_enabled` set to `false` on success. `requirements.disabled_reason` is set to `rejected.` followed by the reason, for example `rejected.fraud`. If the account ID does not exist, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/reject',
  },
  {
    method: 'post',
    path: '/v1/accounts/{account}/unreject',
    tag: TAG,
    summary: 'Unreject an account',
    description:
      'Unrejects an account that your platform rejected before. Payments and payouts are enabled again only if nothing else restricts them: one that you paused apart from the rejection stays paused.',
    response: { type: 'Account' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an `Account` object with `requirements.disabled_reason` no longer set to a rejection. If the account was not rejected by your platform, or the account ID does not exist, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/unreject',
  },
];
