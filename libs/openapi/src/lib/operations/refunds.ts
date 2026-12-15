import {
  BroadcastRefundsBatchSchema,
  BuildRefundsBatchSchema,
  CreateRefundSchema,
  ListRefundsSchema,
  UpdateRefundSchema,
} from '@zoneless/shared-schemas';
import type { ApiNote, ApiOperation } from '../OpenApi';
import {
  REFUND_BATCH_BROADCAST_EXAMPLE,
  REFUND_BATCH_BUILD_EXAMPLE,
  REFUND_BATCH_IDS,
  REFUND_EXAMPLE,
} from '../resources/refunds';

const TAG = 'Refunds';
const BUILD_URL = 'https://docs.zoneless.com/refunds/build';
const BROADCAST_URL = 'https://docs.zoneless.com/refunds/broadcast';

const EXTENSION_NOTE: ApiNote = {
  variant: 'info',
  title: 'Zoneless extension:',
  text: 'This endpoint is specific to Zoneless. Together, the build and broadcast endpoints let your platform sign refunds with its own wallet, so its secret key never leaves your servers.',
};

export const REFUND_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/refunds',
    tag: TAG,
    summary: 'Create a refund',
    description:
      'Refunds a payment that has succeeded, named by its charge or its PaymentIntent. Give an `amount` to refund part of it. You can do so more than once, until the whole payment has been refunded.\n\nThe refund goes to the wallet that paid.',
    body: CreateRefundSchema,
    response: { type: 'Refund' },
    notes: [
      {
        variant: 'warning',
        title: 'Platform requirements:',
        text: "Your platform's available balance must cover the refund. To send it, your platform's wallet needs the USDC, and SOL for the network fee.",
      },
    ],
    example: { params: { charge: REFUND_EXAMPLE.charge, amount: 1800 } },
    returns: `Returns the \`Refund\` object, with the status \`requires_action\`. Send it with the [build](${BUILD_URL}) and [broadcast](${BROADCAST_URL}) endpoints, or with the SDK helpers that call both.\n\nRaises an error if the payment has already been refunded in full, if the amount is more than what is left of it, or if your available balance does not cover it.`,
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/create',
  },
  {
    method: 'post',
    path: '/v1/refunds/build',
    tag: TAG,
    summary: 'Build a refund batch',
    description:
      'Builds the unsigned transaction that sends up to 10 refunds from your platform wallet to the wallets that paid. Each refund must have the status `requires_action`.',
    body: BuildRefundsBatchSchema,
    response: { type: 'RefundBatchBuildResponse' },
    extension: true,
    notes: [
      EXTENSION_NOTE,
      {
        variant: 'info',
        title: 'Self-custodial signing:',
        text: `Sign the transaction with your platform's secret key on your own server, then send it with the [broadcast endpoint](${BROADCAST_URL}). Do so within about a minute, after which Solana no longer accepts it. You can build another for the same refunds.`,
      },
    ],
    example: { params: { refunds: REFUND_BATCH_IDS } },
    returns:
      'Returns a `refund_batch_build` object with the unsigned transaction, its estimated network fee, and the refunds it sends. Raises an error, and leaves the refunds as they are, if your platform wallet lacks the USDC for them or the SOL for the fee.',
    responseExample: REFUND_BATCH_BUILD_EXAMPLE,
  },
  {
    method: 'post',
    path: '/v1/refunds/broadcast',
    tag: TAG,
    summary: 'Broadcast a refund batch',
    description:
      'Sends the signed transaction of a batch of refunds to the Solana network, and waits for it to be confirmed. The transaction must make the transfers it was built with. Otherwise the request is refused, and the refunds still wait to be signed.',
    body: BroadcastRefundsBatchSchema,
    response: { type: 'RefundBatchBroadcastResponse' },
    extension: true,
    notes: [
      EXTENSION_NOTE,
      {
        variant: 'warning',
        title: 'A refund that stays pending:',
        text: 'If the network does not answer in time, the `status` is `pending`, and so is that of each refund. The transaction may still go through, so do not create another refund. Broadcast the same signed transaction again, with the same refunds, to find out what became of it.',
      },
      {
        variant: 'info',
        title: 'Test mode:',
        text: `Simulated test mode takes the \`unsigned_transaction\` from the [build endpoint](${BUILD_URL}) as it is. Send \`sim_tx_fail\` in its place to test a refund that fails.`,
      },
    ],
    example: {
      params: {
        signed_transaction: REFUND_BATCH_BUILD_EXAMPLE.unsigned_transaction,
        refunds: REFUND_BATCH_IDS,
      },
    },
    returns:
      'Returns a `refund_batch_broadcast` object with the signature of the transaction, its status, and the refunds. Each refund has the status `succeeded` once the transaction is confirmed. If the transaction failed, each has the status `failed` and its amount is back on your balance.',
    responseExample: REFUND_BATCH_BROADCAST_EXAMPLE,
  },
  {
    method: 'post',
    path: '/v1/refunds/{refund}',
    tag: TAG,
    summary: 'Update a refund',
    description:
      'Updates the `metadata` of a refund. Nothing else of a refund can be changed.',
    body: UpdateRefundSchema,
    response: { type: 'Refund' },
    example: {
      path: { refund: REFUND_EXAMPLE.id },
      params: { metadata: { ticket: '7714' } },
    },
    returns:
      'Returns the `Refund` object if the update succeeds. Raises an error if a parameter is not valid.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/update',
  },
  {
    method: 'post',
    path: '/v1/refunds/{refund}/cancel',
    tag: TAG,
    summary: 'Cancel a refund',
    description:
      'Cancels a refund that has the status `requires_action`, and puts its amount back on your available balance. A refund that has been sent cannot be canceled.',
    response: { type: 'Refund' },
    example: { path: { refund: REFUND_EXAMPLE.id } },
    returns:
      'Returns the `Refund` object with the status `canceled`. Raises an error if the refund no longer waits to be signed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/cancel',
  },
  {
    method: 'get',
    path: '/v1/refunds/{refund}',
    tag: TAG,
    summary: 'Retrieve a refund',
    description: 'Retrieves the details of an existing refund.',
    response: { type: 'Refund' },
    example: { path: { refund: REFUND_EXAMPLE.id } },
    returns:
      'Returns the `Refund` object if you give a valid ID. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/retrieve',
  },
  {
    method: 'get',
    path: '/v1/refunds',
    tag: TAG,
    summary: 'List all refunds',
    description:
      'Returns a list of your refunds, the newest first. A charge also holds its 10 newest refunds in its `refunds` property.',
    query: ListRefundsSchema,
    response: { list: 'Refund' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that holds up to `limit` refunds, starting after the refund `starting_after`. If there are no more refunds, the array is empty. Raises an error if you give a charge or a PaymentIntent that does not exist.',
    stripeDocsUrl: 'https://docs.stripe.com/api/refunds/list',
  },
];
