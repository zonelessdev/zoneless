import {
  CaptureChargeSchema,
  CreateChargeSchema,
  ListChargesSchema,
  RetrieveChargeSchema,
  UpdateChargeSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Charges';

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
    status: 201,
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
  },
];
