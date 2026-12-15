import {
  CreateTransferReversalSchema,
  ListTransferReversalsSchema,
  UpdateTransferReversalSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { TRANSFER_REVERSAL_EXAMPLE } from '../resources/transferReversals';

const TAG = 'Transfer Reversals';
const { id, transfer } = TRANSFER_REVERSAL_EXAMPLE;

export const TRANSFER_REVERSAL_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/transfers/{id}/reversals',
    tag: TAG,
    summary: 'Create a transfer reversal',
    description:
      "Reverses a transfer. Give an `amount` to reverse part of it. You can do so more than once, until the whole transfer has been reversed.\n\nThe amount is added to your available balance and taken off the connected account's.",
    body: CreateTransferReversalSchema,
    response: { type: 'TransferReversal' },
    connectedAccount: 'optional',
    example: { path: { id: transfer }, params: { amount: 1500 } },
    returns:
      "Returns the `Transfer Reversal` object if the reversal succeeded. Raises [an error](https://docs.zoneless.com/errors) if the transfer has already been reversed in full, if the amount is more than what is left of it, or if the connected account's available balance does not cover it.",
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/create',
  },
  {
    method: 'post',
    path: '/v1/transfers/{transfer}/reversals/{id}',
    tag: TAG,
    summary: 'Update a transfer reversal',
    description:
      'Updates the `metadata` of a reversal. Nothing else of a reversal can be changed.',
    body: UpdateTransferReversalSchema,
    response: { type: 'TransferReversal' },
    connectedAccount: 'optional',
    example: {
      path: { transfer, id },
      params: { metadata: { order_id: '5512' } },
    },
    returns:
      'Returns the `Transfer Reversal` object if the update succeeded. Raises [an error](https://docs.zoneless.com/errors) if a parameter is not valid.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/update',
  },
  {
    method: 'get',
    path: '/v1/transfers/{transfer}/reversals/{id}',
    tag: TAG,
    summary: 'Retrieve a transfer reversal',
    description:
      'Retrieves a reversal of a transfer. The transfer itself holds its 10 newest.',
    response: { type: 'TransferReversal' },
    connectedAccount: 'optional',
    example: { path: { transfer, id } },
    returns:
      'Returns the `Transfer Reversal` object if you give valid IDs. Raises [an error](https://docs.zoneless.com/errors) otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/retrieve',
  },
  {
    method: 'get',
    path: '/v1/transfers/{id}/reversals',
    tag: TAG,
    summary: 'List all reversals',
    description:
      'Returns a list of the reversals of a transfer, the newest first. The transfer holds the 10 newest in its `reversals` property. Use this endpoint to page through the rest.',
    query: ListTransferReversalsSchema,
    response: { list: 'TransferReversal' },
    connectedAccount: 'optional',
    example: { path: { id: transfer }, params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` reversals, starting after reversal `starting_after`. Each entry in the array is a separate `Transfer Reversal` object. If there are no more reversals, the array is empty. Raises [an error](https://docs.zoneless.com/errors) if the transfer does not exist.',
    stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals/list',
  },
];
