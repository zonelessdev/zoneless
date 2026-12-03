import {
  CreateTransferSchema,
  ListTransfersSchema,
  UpdateTransferSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Transfers';

export const TRANSFER_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/transfers',
    tag: TAG,
    summary: 'Create a transfer',
    description:
      'Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error.',
    body: CreateTransferSchema,
    response: { type: 'Transfer' },
    status: 201,
    connectedAccount: 'optional',
    notes: [
      {
        variant: 'info',
        title: 'Before you start:',
        text: 'Ensure your platform has sufficient USDC balance. You can check your balance using the [Balance API](https://docs.zoneless.com/balance/retrieve).',
      },
    ],
    example: {
      params: {
        amount: 40000,
        currency: 'usdc',
        destination: 'acct_z_1MTfjCQ9PRzxEwkZ',
        transfer_group: 'ORDER_95',
      },
    },
    returns:
      'Returns a `Transfer` object if there were no initial errors with the transfer creation (e.g., insufficient funds).',
  },
  {
    method: 'post',
    path: '/v1/transfers/{transfer}',
    tag: TAG,
    summary: 'Update a transfer',
    description:
      'Updates the specified transfer by setting the values of the parameters passed. Only `description` and `metadata` can be updated after a transfer is created.',
    body: UpdateTransferSchema,
    response: { type: 'Transfer' },
    example: {
      path: { transfer: 'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA' },
      params: { metadata: { order_id: '6735' } },
    },
    returns:
      'Returns the `Transfer` object if the update succeeded. This call raises an error if update parameters are invalid.',
  },
  {
    method: 'get',
    path: '/v1/transfers/{transfer}',
    tag: TAG,
    summary: 'Retrieve a transfer',
    description:
      'Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list.',
    response: { type: 'Transfer' },
    example: { path: { transfer: 'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA' } },
    returns:
      'Returns a `Transfer` object if a valid identifier was provided, and raises an error otherwise.',
  },
  {
    method: 'get',
    path: '/v1/transfers',
    tag: TAG,
    summary: 'List all transfers',
    description:
      'Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.',
    query: ListTransfersSchema,
    response: { list: 'Transfer' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` transfers, starting after transfer `starting_after`. Each entry in the array is a separate [Transfer](https://docs.zoneless.com/transfers/object) object. If no more transfers are available, the resulting array is empty.',
  },
];
