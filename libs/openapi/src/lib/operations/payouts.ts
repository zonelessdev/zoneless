import {
  BroadcastPayoutsBatchSchema,
  BuildPayoutsBatchSchema,
  CreatePayoutSchema,
  ListPayoutsSchema,
  UpdatePayoutSchema,
} from '@zoneless/shared-schemas';
import type { ApiNote, ApiOperation } from '../OpenApi';
import {
  PAYOUT_BATCH_BROADCAST_EXAMPLE,
  PAYOUT_BATCH_BUILD_EXAMPLE,
  PAYOUT_BATCH_IDS,
} from '../resources/payouts';

const TAG = 'Payouts';
const BUILD_URL = 'https://docs.zoneless.com/payouts/build';
const BROADCAST_URL = 'https://docs.zoneless.com/payouts/broadcast';

const EXTENSION_NOTE: ApiNote = {
  variant: 'info',
  title: 'Zoneless extension:',
  text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign payout transactions with its own wallet, so its secret key never leaves your servers.',
};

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
    connectedAccount: 'required',
    notes: [
      {
        variant: 'info',
        title: 'Platform requirements:',
        text: "Your platform's wallet must have sufficient USDC to cover the payout amount, plus SOL for network fees. Zoneless transfers USDC from the platform wallet to the connected account's wallet.",
      },
    ],
    example: {
      params: { amount: 110000, currency: 'usdc' },
      account: 'acct_z_1Nv0FGQ9RKHgCVdK',
    },
    returns: `Returns a \`Payout\` object if the call succeeds. The payout is created in \`pending\` status in both test and live mode. Process it with the [build](${BUILD_URL}) and [broadcast](${BROADCAST_URL}) endpoints, or with the SDK helpers that wrap them. Simulated test mode still requires this step; broadcast the unsigned transaction instead of a signed one.`,
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/create',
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
    notes: [
      EXTENSION_NOTE,
      {
        variant: 'info',
        title: 'Self-custodial signing:',
        text: `This endpoint returns an unsigned Solana transaction. Sign it locally with your platform's secret key, then use the [broadcast endpoint](${BROADCAST_URL}) to submit it to the blockchain.`,
      },
    ],
    example: { params: { payouts: PAYOUT_BATCH_IDS } },
    returns:
      'Returns a `payout_batch_build` object containing the unsigned transaction (base64-encoded), the blockhash, estimated fees, and the payout objects included in the batch. In live mode, this call raises an error and leaves the payouts `pending` if the platform wallet lacks the USDC for the batch or the SOL for network fees, or if a destination is the platform wallet itself.',
    responseExample: PAYOUT_BATCH_BUILD_EXAMPLE,
  },
  {
    method: 'post',
    path: '/v1/payouts/broadcast',
    tag: TAG,
    summary: 'Broadcast a payout batch',
    description:
      'Broadcasts a signed batch payout transaction to the Solana network, once it is checked to pay each payout and nobody else, and updates all included payouts to `paid` or `failed`. The transaction must be the signed form of the one returned by the build endpoint.',
    body: BroadcastPayoutsBatchSchema,
    response: { type: 'PayoutBatchBroadcastResponse' },
    extension: true,
    notes: [
      EXTENSION_NOTE,
      {
        variant: 'warning',
        title: 'Important:',
        text: `The transaction must be signed before calling this endpoint. Use your Solana wallet to sign the \`unsigned_transaction\` returned by the [build endpoint](${BUILD_URL}).`,
      },
    ],
    example: {
      params: {
        signed_transaction: PAYOUT_BATCH_BUILD_EXAMPLE.unsigned_transaction,
        payouts: PAYOUT_BATCH_IDS,
        blockhash: PAYOUT_BATCH_BUILD_EXAMPLE.blockhash,
        last_valid_block_height:
          PAYOUT_BATCH_BUILD_EXAMPLE.last_valid_block_height,
      },
    },
    returns:
      'Returns a `payout_batch_broadcast` object containing the transaction signature, status, viewer URL, and the updated payout objects. Every payout has its status set to `paid` on success, or `failed` if the transaction failed.\n\nIf the network does not answer in time, the status is `in_transit`: the amounts stay off the balances, since the transaction may still land. Broadcast the same signed transaction again to find out, and do not create the payouts again.\n\nOnce the payouts are settled, Zoneless sends a `payout.paid` or `payout.failed` event for each payout in the batch. If the transaction does not pay the payouts as they were built, this call raises an error and leaves them `pending`.',
    responseExample: PAYOUT_BATCH_BROADCAST_EXAMPLE,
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
    example: {
      path: { payout: 'po_z_1Nv0FGQ9RKHgCVdK' },
      params: { metadata: { order_id: '6735' } },
    },
    returns:
      'Returns the `Payout` object if the update succeeds. This call raises an error if update parameters are invalid.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/update',
  },
  {
    method: 'post',
    path: '/v1/payouts/{payout}/cancel',
    tag: TAG,
    summary: 'Cancel a payout',
    description:
      "Cancels a previously created payout if its status is `pending`, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.",
    response: { type: 'Payout' },
    notes: [
      {
        variant: 'warning',
        title: 'Important:',
        text: 'Payouts can only be canceled while in `pending` status. Once a payout transitions to `in_transit` or `paid`, it cannot be canceled or reversed. Blockchain transactions are final.',
      },
    ],
    example: { path: { payout: 'po_z_1Nv0FGQ9RKHgCVdK' } },
    returns:
      'Returns the `Payout` object with `status` set to `canceled` if the cancellation succeeds. Returns an error if the payout has already been sent or is not in `pending` status.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/cancel',
  },
  {
    method: 'get',
    path: '/v1/payouts/{payout}',
    tag: TAG,
    summary: 'Retrieve a payout',
    description:
      'Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list.',
    response: { type: 'Payout' },
    example: { path: { payout: 'po_z_1Nv0FGQ9RKHgCVdK' } },
    returns:
      'Returns a `Payout` object if you provide a valid identifier. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/retrieve',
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` payouts, starting after payout `starting_after`. Each entry in the array is a separate `Payout` object. If no other payouts are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payouts/list',
  },
];
