import {
  CancelPaymentIntentSchema,
  CreatePaymentIntentSchema,
  ListPaymentIntentLineItemsSchema,
  ListPaymentIntentsSchema,
  RetrievePaymentIntentSchema,
  UpdatePaymentIntentSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Payment Intents';

export const PAYMENT_INTENT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/payment_intents',
    tag: TAG,
    summary: 'Create a PaymentIntent',
    description:
      'Creates a PaymentIntent object. After creation, attach a payment method and confirm the PaymentIntent to continue the payment. Create exactly one PaymentIntent per order or checkout session.',
    body: CreatePaymentIntentSchema,
    response: { type: 'PaymentIntent' },
    status: 201,
  },
  {
    method: 'post',
    path: '/v1/payment_intents/{intent}',
    tag: TAG,
    summary: 'Update a PaymentIntent',
    description:
      'Updates properties on a PaymentIntent object without confirming. A PaymentIntent can only be updated while its status is `requires_payment_method`, `requires_confirmation`, or `requires_action`.',
    body: UpdatePaymentIntentSchema,
    response: { type: 'PaymentIntent' },
  },
  {
    method: 'post',
    path: '/v1/payment_intents/{intent}/cancel',
    tag: TAG,
    summary: 'Cancel a PaymentIntent',
    description:
      'Cancels a PaymentIntent whose status is `requires_payment_method`, `requires_capture`, `requires_confirmation`, `requires_action`, or (in rare cases) `processing`. After cancellation, no additional charges are made and operations on the PaymentIntent fail with an error.',
    body: CancelPaymentIntentSchema,
    response: { type: 'PaymentIntent' },
  },
  {
    method: 'get',
    path: '/v1/payment_intents/{intent}/amount_details_line_items',
    tag: TAG,
    summary: 'List amount details line items',
    description:
      'Lists all line items under `amount_details` for a given PaymentIntent.',
    query: ListPaymentIntentLineItemsSchema,
    response: { list: 'PaymentIntentAmountDetailsLineItem' },
  },
  {
    method: 'get',
    path: '/v1/payment_intents/{intent}',
    tag: TAG,
    summary: 'Retrieve a PaymentIntent',
    description:
      'Retrieves the details of a PaymentIntent that has previously been created.',
    query: RetrievePaymentIntentSchema,
    response: { type: 'PaymentIntent' },
  },
  {
    method: 'get',
    path: '/v1/payment_intents',
    tag: TAG,
    summary: 'List all PaymentIntents',
    description: 'Returns a list of PaymentIntents.',
    query: ListPaymentIntentsSchema,
    response: { list: 'PaymentIntent' },
  },
];
