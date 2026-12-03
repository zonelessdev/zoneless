import {
  BroadcastPayoutsBatchSchema,
  BuildPayoutsBatchSchema,
  CreatePayoutSchema,
  ListPayoutsSchema,
  UpdatePayoutSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Payouts';

export const PAYOUT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/payouts',
    tag: TAG,
    summary: 'Create a payout',
    description:
      'Sends funds from a connected account\'s balance to their Solana wallet. The connected account\'s balance must cover the payout amount, or you receive an "Insufficient Funds" error.',
    body: CreatePayoutSchema,
    response: { type: 'Payout' },
    status: 201,
    connectedAccount: 'required',
  },
  {
    method: 'post',
    path: '/v1/payouts/build',
    tag: TAG,
    summary: 'Build a payout batch',
    description:
      "Builds an unsigned batch payout transaction for multiple pending payouts. This enables self-custodial payouts: sign the returned Solana transaction locally with your platform's wallet, then submit it with the broadcast endpoint.",
    body: BuildPayoutsBatchSchema,
    response: { type: 'PayoutBatchBuildResponse' },
    extension: true,
  },
  {
    method: 'post',
    path: '/v1/payouts/broadcast',
    tag: TAG,
    summary: 'Broadcast a payout batch',
    description:
      'Broadcasts a signed batch payout transaction to the Solana network and updates all included payouts to `paid` or `failed`. The transaction must be the signed form of the one returned by the build endpoint.',
    body: BroadcastPayoutsBatchSchema,
    response: { type: 'PayoutBatchBroadcastResponse' },
    extension: true,
  },
  {
    method: 'post',
    path: '/v1/payouts/{payout}',
    tag: TAG,
    summary: 'Update a payout',
    description:
      'Updates the specified payout. This request only accepts `metadata`.',
    body: UpdatePayoutSchema,
    response: { type: 'Payout' },
  },
  {
    method: 'post',
    path: '/v1/payouts/{payout}/cancel',
    tag: TAG,
    summary: 'Cancel a payout',
    description:
      "Cancels a previously created payout if its status is `pending`, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.",
    response: { type: 'Payout' },
  },
  {
    method: 'get',
    path: '/v1/payouts/{payout}',
    tag: TAG,
    summary: 'Retrieve a payout',
    description: 'Retrieves the details of an existing payout.',
    response: { type: 'Payout' },
  },
  {
    method: 'get',
    path: '/v1/payouts',
    tag: TAG,
    summary: 'List all payouts',
    description:
      'Returns a list of existing payouts sent to connected account wallets. The payouts are returned in sorted order, with the most recently created payouts appearing first.',
    query: ListPayoutsSchema,
    response: { list: 'Payout' },
    connectedAccount: 'optional',
  },
];
