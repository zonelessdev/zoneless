import {
  CreateTopUpSchema,
  ListTopUpsSchema,
  UpdateTopUpSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { CHECK_DEPOSITS_EXAMPLE } from '../resources/topups';

const TAG = 'Top-ups';

export const TOPUP_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/topups/check-deposits',
    tag: TAG,
    summary: 'Check for deposits',
    description:
      'Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.\n\nThis is the recommended way to detect live deposits after a user sends funds. The top-ups it creates have status `succeeded`. Simulated test mode does not watch the blockchain; use **Add test USDC** on the dashboard, or `POST /v1/test_helpers/treasury/topups`, instead.',
    response: { type: 'CheckDepositsResponse' },
    extension: true,
    notes: [
      {
        variant: 'info',
        title: 'Zoneless extension:',
        text: "This endpoint is specific to Zoneless and is not available in Stripe's API. It enables automatic detection of USDC deposits to your platform wallet.",
      },
    ],
    returns:
      'Returns a result object containing the number of deposits processed, any errors encountered, and an array of newly created `Top-up` objects.',
    responseExample: CHECK_DEPOSITS_EXAMPLE,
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
    notes: [
      {
        variant: 'info',
        title: 'Typical flow:',
        text: 'While you can create top-ups manually via this endpoint, most platforms use the [check-deposits](https://docs.zoneless.com/topups/check-deposits) endpoint which automatically creates top-ups when USDC deposits are detected on the blockchain.',
      },
    ],
    example: {
      params: {
        amount: 200000,
        currency: 'usdc',
        description: 'Platform balance top-up',
      },
    },
    returns: 'Returns a `Top-up` object if the call succeeds.',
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` top-ups. If no more top-ups are available, the resulting array is empty.',
  },
  {
    method: 'get',
    path: '/v1/topups/{topup}',
    tag: TAG,
    summary: 'Retrieve a top-up',
    description:
      'Retrieves the details of a top-up that has previously been created.',
    response: { type: 'TopUp' },
    example: { path: { topup: 'tu_z_1NG6yj2eZvKYlo2C1FOBiHya' } },
    returns:
      'Returns a `Top-up` object if a valid identifier was provided, and raises an error otherwise.',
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
    example: {
      path: { topup: 'tu_z_1NG6yj2eZvKYlo2C1FOBiHya' },
      params: {
        description: 'Q1 2024 operating funds',
        metadata: { order_id: '6735' },
      },
    },
    returns:
      'Returns the updated `Top-up` object if the call succeeds. If the top-up ID does not exist, this call raises an error.',
  },
  {
    method: 'post',
    path: '/v1/topups/{topup}/cancel',
    tag: TAG,
    summary: 'Cancel a top-up',
    description: 'Cancels a top-up. Only pending top-ups can be canceled.',
    response: { type: 'TopUp' },
    notes: [
      {
        variant: 'warning',
        title: 'Note:',
        text: 'Only top-ups with status `pending` can be canceled. Once a top-up has succeeded (funds have arrived), it cannot be canceled.',
      },
    ],
    example: { path: { topup: 'tu_z_1NG6yj2eZvKYlo2C1FOBiHya' } },
    returns:
      "Returns the canceled `Top-up` object. If the top-up is already canceled or can't be canceled, an error is returned.",
  },
];
