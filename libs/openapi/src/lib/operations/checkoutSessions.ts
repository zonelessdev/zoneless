import {
  CreateCheckoutSessionSchema,
  ListCheckoutSessionLineItemsSchema,
  ListCheckoutSessionsSchema,
  RetrieveCheckoutSessionSchema,
  UpdateCheckoutSessionSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import {
  CHECKOUT_SESSION_ID,
  LINE_ITEM_EXAMPLE,
  LineItemsExample,
} from '../resources/checkoutSessions';

const TAG = 'Checkout Sessions';
const EXAMPLE_PATH = { session: CHECKOUT_SESSION_ID };

export const CHECKOUT_SESSION_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/checkout/sessions',
    tag: TAG,
    summary: 'Create a Checkout Session',
    description:
      'Creates a Checkout Session object. After creating the Session, redirect your customer to its `url` to begin Checkout.',
    body: CreateCheckoutSessionSchema,
    response: { type: 'CheckoutSession' },
    status: 201,
    notes: [
      {
        variant: 'info',
        title: 'Recommended flow:',
        text: 'Create a [Price](https://docs.zoneless.com/prices/object) for each item you sell, then reference its ID from `line_items`. After creating the Session, redirect your customer to its `url` to begin Checkout.',
      },
    ],
    example: {
      params: {
        success_url: 'https://shop.example.com/order/complete',
        line_items: [{ price: LINE_ITEM_EXAMPLE.price?.id, quantity: 2 }],
        mode: 'payment',
      },
    },
    returns: 'Returns a Checkout Session object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/create',
  },
  {
    method: 'post',
    path: '/v1/checkout/sessions/{session}',
    tag: TAG,
    summary: 'Update a Checkout Session',
    description:
      'Updates a Checkout Session object. You can only update Sessions that are in an `open` state.',
    body: UpdateCheckoutSessionSchema,
    response: { type: 'CheckoutSession' },
    notes: [
      {
        variant: 'info',
        title: 'Note:',
        text: 'A Checkout Session can only be updated while its status is `open`. Use this to attach order metadata, update shipping details after collection, or adjust line items before the customer pays.',
      },
    ],
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '8841' } },
    },
    returns: 'Returns a Checkout Session object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/update',
  },
  {
    method: 'get',
    path: '/v1/checkout/sessions/{session}',
    tag: TAG,
    summary: 'Retrieve a Checkout Session',
    description: 'Retrieves a Checkout Session object.',
    query: RetrieveCheckoutSessionSchema,
    response: { type: 'CheckoutSession' },
    example: { path: EXAMPLE_PATH },
    returns: 'Returns a Checkout Session if a valid identifier was provided.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/retrieve',
  },
  {
    method: 'post',
    path: '/v1/checkout/sessions/{session}/expire',
    tag: TAG,
    summary: 'Expire a Checkout Session',
    description:
      'Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.',
    response: { type: 'CheckoutSession' },
    notes: [
      {
        variant: 'warning',
        title: 'Note:',
        text: 'Only Checkout Sessions in `open` status can be expired. Attempting to expire an already-completed or already-expired Session returns an error.',
      },
    ],
    example: { path: EXAMPLE_PATH },
    returns:
      "Returns a Checkout Session object if the expiration succeeds. Returns an error if the Session has already expired or isn't in an expirable state.",
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/expire',
  },
  {
    method: 'get',
    path: '/v1/checkout/sessions/{session}/line_items',
    tag: TAG,
    summary: "Retrieve a Checkout Session's line items",
    description:
      "Returns a Checkout Session's line items directly, without expanding `line_items` on the whole Session.",
    query: ListCheckoutSessionLineItemsSchema,
    response: { list: 'CheckoutSessionLineItem' },
    example: { path: EXAMPLE_PATH },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` line items for the given Checkout Session, starting after line item `starting_after`. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
    responseExample: LineItemsExample(
      `/v1/checkout/sessions/${CHECKOUT_SESSION_ID}/line_items`
    ),
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/line_items',
  },
  {
    method: 'get',
    path: '/v1/checkout/sessions',
    tag: TAG,
    summary: 'List all Checkout Sessions',
    description: 'Returns a list of Checkout Sessions.',
    query: ListCheckoutSessionsSchema,
    response: { list: 'CheckoutSession' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` Checkout Sessions, starting after Checkout Session `starting_after`. Each entry in the array is a separate `Checkout Session` object. If no more Checkout Sessions are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/list',
  },
];
