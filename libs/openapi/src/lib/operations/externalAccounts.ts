import {
  CreateExternalWalletSchema,
  ListExternalWalletsSchema,
  UpdateExternalWalletSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'External Accounts';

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
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    tag: TAG,
    summary: 'Retrieve an external wallet',
    description: 'Retrieves the details of an existing external wallet.',
    response: { type: 'ExternalWallet' },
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
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    tag: TAG,
    summary: 'Delete an external wallet',
    description:
      'Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.',
    response: { type: 'ExternalWalletDeletedResponse' },
  },
];
