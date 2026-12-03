import {
  CancelPaymentIntentSchema,
  CreatePaymentIntentSchema,
  ListPaymentIntentLineItemsSchema,
  ListPaymentIntentsSchema,
  RetrievePaymentIntentSchema,
  UpdatePaymentIntentSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import {
  PAYMENT_INTENT_ID,
  PAYMENT_INTENT_LINE_ITEMS_EXAMPLE,
} from '../resources/paymentIntents';

const TAG = 'Payment Intents';
const EXAMPLE_PATH = { intent: PAYMENT_INTENT_ID };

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
    example: {
      params: {
        amount: 3500,
        currency: 'usdc',
        automatic_payment_methods: { enabled: true },
      },
    },
    returns: 'Returns a PaymentIntent object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/create',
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
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '9142' } },
    },
    returns: 'Returns a PaymentIntent object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/update',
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
    example: {
      path: EXAMPLE_PATH,
      params: { cancellation_reason: 'requested_by_customer' },
    },
    returns:
      "Returns a PaymentIntent object if the cancellation succeeds. Returns an error if the PaymentIntent is already canceled or isn't in a cancelable state.",
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/cancel',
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
    example: { path: EXAMPLE_PATH },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` line items for the given PaymentIntent, starting after line item `starting_after`. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
    responseExample: PAYMENT_INTENT_LINE_ITEMS_EXAMPLE,
    stripeDocsUrl:
      'https://docs.stripe.com/api/payment_intents/amount_details_line_items',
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
    example: { path: EXAMPLE_PATH },
    returns: 'Returns a PaymentIntent if a valid identifier was provided.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/retrieve',
  },
  {
    method: 'get',
    path: '/v1/payment_intents',
    tag: TAG,
    summary: 'List all PaymentIntents',
    description: 'Returns a list of PaymentIntents.',
    query: ListPaymentIntentsSchema,
    response: { list: 'PaymentIntent' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` PaymentIntents, starting after PaymentIntent `starting_after`. Each entry in the array is a separate `PaymentIntent` object. If no more PaymentIntents are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/list',
  },
];
