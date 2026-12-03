import {
  CreateExternalWalletSchema,
  ListExternalWalletsSchema,
  UpdateExternalWalletSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'External Accounts';
const ACCOUNT = { account: 'acct_z_1Nv0FGQ9RKHgCVdK' };
const WALLET = { ...ACCOUNT, id: 'wa_z_1Nv0FGQ9RKHgCVdK' };

export const EXTERNAL_ACCOUNT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/accounts/{account}/external_accounts',
    tag: TAG,
    summary: 'Create an external wallet',
    description:
      "Creates a new external wallet for a connected account. The wallet address is screened against sanctions lists before being added. The wallet becomes the default for USDC payouts if it's the first one added.",
    body: CreateExternalWalletSchema,
    response: { type: 'ExternalWallet' },
    status: 201,
    notes: [
      {
        variant: 'info',
        title: 'Quick start:',
        text: "Only `wallet_address` is required. The wallet becomes the default for USDC payouts if it's the first one added.",
      },
    ],
    example: {
      path: ACCOUNT,
      params: {
        wallet_address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD',
      },
    },
    returns:
      'Returns the `External Wallet` object if the wallet was created successfully. Returns an error if the wallet address is invalid, already in use, or on a sanctions list.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/create',
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/external_accounts',
    tag: TAG,
    summary: 'List all external wallets',
    description:
      'Returns a list of external wallets for a given connected account. The wallets are returned in sorted order, with the most recently created wallets appearing first.',
    query: ListExternalWalletsSchema,
    response: { list: 'ExternalWallet' },
    example: { path: ACCOUNT, params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` external wallets. If no wallets are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/list',
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    tag: TAG,
    summary: 'Retrieve an external wallet',
    description: 'Retrieves the details of an existing external wallet.',
    response: { type: 'ExternalWallet' },
    example: { path: WALLET },
    returns:
      "Returns the `External Wallet` object if a valid identifier was provided. Raises an error if the wallet doesn't exist or doesn't belong to the specified account.",
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/retrieve',
  },
  {
    method: 'post',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    tag: TAG,
    summary: 'Update an external wallet',
    description:
      'Updates the metadata, account holder name, account holder type, and default status of an external wallet. The wallet address cannot be changed; delete the wallet and create a new one instead.',
    body: UpdateExternalWalletSchema,
    response: { type: 'ExternalWallet' },
    example: {
      path: WALLET,
      params: {
        account_holder_name: 'Tom Jones',
        metadata: { order_id: '6735' },
      },
    },
    returns:
      'Returns the updated `External Wallet` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/update',
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    tag: TAG,
    summary: 'Delete an external wallet',
    description:
      'Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.',
    response: { type: 'ExternalWalletDeletedResponse' },
    notes: [
      {
        variant: 'warning',
        title: 'Default wallet restrictions:',
        text: "You cannot delete a wallet if it's the default for its currency and it's the only wallet for that currency. Add another wallet and set it as default first.",
      },
    ],
    example: { path: WALLET },
    returns:
      "Returns an object with a `deleted` parameter if the deletion succeeds. Returns an error if the wallet doesn't exist or cannot be deleted.",
    stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts/delete',
  },
];
