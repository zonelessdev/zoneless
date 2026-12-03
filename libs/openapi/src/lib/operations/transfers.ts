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
  },
  {
    method: 'get',
    path: '/v1/transfers/{transfer}',
    tag: TAG,
    summary: 'Retrieve a transfer',
    description: 'Retrieves the details of an existing transfer.',
    response: { type: 'Transfer' },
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
  },
];
