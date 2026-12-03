import {
  CreateCheckoutSessionSchema,
  ListCheckoutSessionLineItemsSchema,
  ListCheckoutSessionsSchema,
  RetrieveCheckoutSessionSchema,
  UpdateCheckoutSessionSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Checkout Sessions';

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
  },
  {
    method: 'get',
    path: '/v1/checkout/sessions/{session}',
    tag: TAG,
    summary: 'Retrieve a Checkout Session',
    description: 'Retrieves a Checkout Session object.',
    query: RetrieveCheckoutSessionSchema,
    response: { type: 'CheckoutSession' },
  },
  {
    method: 'post',
    path: '/v1/checkout/sessions/{session}/expire',
    tag: TAG,
    summary: 'Expire a Checkout Session',
    description:
      'Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.',
    response: { type: 'CheckoutSession' },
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
  },
  {
    method: 'get',
    path: '/v1/checkout/sessions',
    tag: TAG,
    summary: 'List all Checkout Sessions',
    description: 'Returns a list of Checkout Sessions.',
    query: ListCheckoutSessionsSchema,
    response: { list: 'CheckoutSession' },
  },
];
