import {
  CreateTopUpSchema,
  ListTopUpsSchema,
  UpdateTopUpSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Top-ups';

export const TOPUP_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/topups/check-deposits',
    tag: TAG,
    summary: 'Check for deposits',
    description:
      'Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.',
    response: { type: 'CheckDepositsResponse' },
    extension: true,
  },
  {
    method: 'post',
    path: '/v1/topups',
    tag: TAG,
    summary: 'Create a top-up',
    description:
      'Creates a new top-up in `pending` status. Most top-ups are created automatically when the check-deposits endpoint detects incoming USDC transfers to your platform wallet.',
    body: CreateTopUpSchema,
    response: { type: 'TopUp' },
    status: 201,
  },
  {
    method: 'get',
    path: '/v1/topups',
    tag: TAG,
    summary: 'List all top-ups',
    description:
      'Returns a list of top-ups. The top-ups are returned in sorted order, with the most recently created top-ups appearing first.',
    query: ListTopUpsSchema,
    response: { list: 'TopUp' },
  },
  {
    method: 'get',
    path: '/v1/topups/{topup}',
    tag: TAG,
    summary: 'Retrieve a top-up',
    description:
      'Retrieves the details of a top-up that has previously been created.',
    response: { type: 'TopUp' },
  },
  {
    method: 'post',
    path: '/v1/topups/{topup}',
    tag: TAG,
    summary: 'Update a top-up',
    description:
      'Updates the description and metadata of a top-up. Other top-up details are not editable by design.',
    body: UpdateTopUpSchema,
    response: { type: 'TopUp' },
  },
  {
    method: 'post',
    path: '/v1/topups/{topup}/cancel',
    tag: TAG,
    summary: 'Cancel a top-up',
    description: 'Cancels a top-up. Only pending top-ups can be canceled.',
    response: { type: 'TopUp' },
  },
];
