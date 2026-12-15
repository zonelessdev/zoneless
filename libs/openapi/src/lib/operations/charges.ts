import {
  CaptureChargeSchema,
  CreateChargeRefundSchema,
  CreateChargeSchema,
  ListChargeRefundsSchema,
  ListChargesSchema,
  RetrieveChargeSchema,
  UpdateChargeSchema,
  UpdateRefundSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Charges';

/**
 * Stripe's older paths for the refunds of a charge. They take no charge or
 * PaymentIntent, since the path names the charge, and otherwise do what the
 * endpoints at `/v1/refunds` do.
 */
const CHARGE_REFUND_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/charges/{charge}/refund',
    tag: TAG,
    summary: 'Refund a charge, and give the charge back',
    description:
      'Creates a refund of the charge and returns the charge. To get the refund itself, create it at `/v1/refunds`.',
    body: CreateChargeRefundSchema,
    response: { type: 'Charge' },
    alternativeTo: '/v1/refunds',
    returns: 'Returns the `Charge` object, with the refund in its `refunds`.',
  },
  {
    method: 'post',
    path: '/v1/charges/{charge}/refunds',
    tag: TAG,
    summary: 'Create a refund of a charge',
    description:
      'Refunds the charge, as a refund created at `/v1/refunds` does.',
    body: CreateChargeRefundSchema,
    response: { type: 'Refund' },
    alternativeTo: '/v1/refunds',
    returns: 'Returns the `Refund` object, with the status `requires_action`.',
  },
  {
    method: 'get',
    path: '/v1/charges/{charge}/refunds',
    tag: TAG,
    summary: 'List the refunds of a charge',
    description: 'Returns the refunds of the charge, the newest first.',
    query: ListChargeRefundsSchema,
    response: { list: 'Refund' },
    alternativeTo: '/v1/refunds',
    returns:
      'A dictionary with a `data` property that holds up to `limit` refunds of the charge.',
  },
  {
    method: 'post',
    path: '/v1/charges/{charge}/refunds/{refund}',
    tag: TAG,
    summary: 'Update a refund of a charge',
    description: 'Updates the `metadata` of a refund of the charge.',
    body: UpdateRefundSchema,
    response: { type: 'Refund' },
    alternativeTo: '/v1/refunds/{refund}',
    returns: 'Returns the `Refund` object if the update succeeds.',
  },
  {
    method: 'get',
    path: '/v1/charges/{charge}/refunds/{refund}',
    tag: TAG,
    summary: 'Retrieve a refund of a charge',
    description: 'Retrieves the details of a refund of the charge.',
    response: { type: 'Refund' },
    alternativeTo: '/v1/refunds/{refund}',
    returns:
      'Returns the `Refund` object. Raises an error if it is not a refund of the charge.',
  },
];

export const CHARGE_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/charges',
    tag: TAG,
    summary: 'Create a charge',
    description:
      'Creates a charge directly. This is retained for API compatibility; for new integrations, create and confirm a PaymentIntent, which creates the Charge for you.',
    body: CreateChargeSchema,
    response: { type: 'Charge' },
    notes: [
      {
        variant: 'warning',
        title: 'Prefer Payment Intents:',
        text: 'Creating Charges directly is retained for API compatibility. For new integrations, create and confirm a PaymentIntent so wallet authorization and on-chain settlement are handled correctly.',
      },
    ],
    example: {
      params: {
        amount: 2500,
        currency: 'usdc',
        source: 'pm_z_1NqR2xLkdIwHu7ixWallet9',
        customer: 'cus_z_NffrFeUfNV2Hib',
        description: 'Order #4821',
      },
    },
    returns:
      'Returns the charge object if the charge succeeded. This call raises an error if something goes wrong, for example an invalid source or insufficient available balance.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/create',
  },
  {
    method: 'post',
    path: '/v1/charges/{charge}/capture',
    tag: TAG,
    summary: 'Capture a charge',
    description:
      'Captures the payment of an existing, uncaptured charge that was created with `capture` set to `false`. Uncaptured payments expire a set number of days after they are created (7 by default), after which capture attempts fail.',
    body: CaptureChargeSchema,
    response: { type: 'Charge' },
    example: { path: { charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a' } },
    returns:
      'Returns the charge object, with an updated `captured` property (set to `true`). Capturing a charge succeeds unless the charge is already refunded, expired, captured, or an invalid capture amount is specified, in which case this method raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/capture',
  },
  {
    method: 'post',
    path: '/v1/charges/{charge}',
    tag: TAG,
    summary: 'Update a charge',
    description:
      'Updates the specified charge by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    body: UpdateChargeSchema,
    response: { type: 'Charge' },
    example: {
      path: { charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a' },
      params: { metadata: { shipping: 'express' } },
    },
    returns:
      'Returns the charge object if the update succeeded. This call raises an error if update parameters are invalid.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/update',
  },
  {
    method: 'get',
    path: '/v1/charges/{charge}',
    tag: TAG,
    summary: 'Retrieve a charge',
    description:
      'Retrieves the details of a charge that has previously been created.',
    query: RetrieveChargeSchema,
    response: { type: 'Charge' },
    example: { path: { charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a' } },
    returns:
      'Returns a charge if a valid identifier was provided, and raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/retrieve',
  },
  {
    method: 'get',
    path: '/v1/charges',
    tag: TAG,
    summary: 'List all charges',
    description:
      "Returns a list of charges you've previously created. The charges are returned in sorted order, with the most recent charges appearing first.",
    query: ListChargesSchema,
    response: { list: 'Charge' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` charges, starting after charge `starting_after`. Each entry in the array is a separate `Charge` object. If no more charges are available, the resulting array is empty. If you provide a non-existent customer ID, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/list',
  },
  ...CHARGE_REFUND_OPERATIONS,
];
