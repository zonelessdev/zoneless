import {
  CreatePaymentLinkSchema,
  ListPaymentLinkLineItemsSchema,
  ListPaymentLinksSchema,
  RetrievePaymentLinkSchema,
  UpdatePaymentLinkSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import {
  LINE_ITEM_EXAMPLE,
  LineItemsExample,
} from '../resources/checkoutSessions';
import { PAYMENT_LINK_ID } from '../resources/paymentLinks';

const TAG = 'Payment Links';
const EXAMPLE_PATH = { payment_link: PAYMENT_LINK_ID };

export const PAYMENT_LINK_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/payment_links',
    tag: TAG,
    summary: 'Create a payment link',
    description: 'Creates a payment link.',
    body: CreatePaymentLinkSchema,
    response: { type: 'PaymentLink' },
    status: 201,
    notes: [
      {
        variant: 'info',
        title: 'Recommended flow:',
        text: 'Create a [Price](https://docs.zoneless.com/prices/object) for each item you sell, then reference its ID from `line_items`. Share the returned `url` with customers to begin checkout.',
      },
    ],
    example: {
      params: {
        line_items: [{ price: LINE_ITEM_EXAMPLE.price?.id, quantity: 1 }],
      },
    },
    returns: 'Returns the payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/create',
  },
  {
    method: 'get',
    path: '/v1/payment_links/{payment_link}/line_items',
    tag: TAG,
    summary: "Retrieve a payment link's line items",
    description:
      "Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few.",
    query: ListPaymentLinkLineItemsSchema,
    response: { list: 'CheckoutSessionLineItem' },
    example: { path: EXAMPLE_PATH },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` payment link line items, starting after line item `starting_after`. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
    responseExample: LineItemsExample(
      `/v1/payment_links/${PAYMENT_LINK_ID}/line_items`
    ),
    stripeDocsUrl:
      'https://docs.stripe.com/api/payment-link/retrieve-line-items',
  },
  {
    method: 'post',
    path: '/v1/payment_links/{payment_link}',
    tag: TAG,
    summary: 'Update a payment link',
    description: 'Updates a payment link.',
    body: UpdatePaymentLinkSchema,
    response: { type: 'PaymentLink' },
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '8492' } },
    },
    returns: 'Returns the updated payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/update',
  },
  {
    method: 'get',
    path: '/v1/payment_links/{payment_link}',
    tag: TAG,
    summary: 'Retrieve a payment link',
    description: 'Retrieves a payment link.',
    query: RetrievePaymentLinkSchema,
    response: { type: 'PaymentLink' },
    example: { path: EXAMPLE_PATH },
    returns: 'Returns the payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/retrieve',
  },
  {
    method: 'get',
    path: '/v1/payment_links',
    tag: TAG,
    summary: 'List all payment links',
    description: 'Returns a list of your payment links.',
    query: ListPaymentLinksSchema,
    response: { list: 'PaymentLink' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` payment links, starting after payment link `starting_after`. Each entry in the array is a separate payment link object. If no more payment links are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/list',
  },
];
