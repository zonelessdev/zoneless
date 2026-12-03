import {
  CreatePaymentLinkSchema,
  ListPaymentLinkLineItemsSchema,
  ListPaymentLinksSchema,
  RetrievePaymentLinkSchema,
  UpdatePaymentLinkSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Payment Links';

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
  },
  {
    method: 'post',
    path: '/v1/payment_links/{payment_link}',
    tag: TAG,
    summary: 'Update a payment link',
    description: 'Updates a payment link.',
    body: UpdatePaymentLinkSchema,
    response: { type: 'PaymentLink' },
  },
  {
    method: 'get',
    path: '/v1/payment_links/{payment_link}',
    tag: TAG,
    summary: 'Retrieve a payment link',
    description: 'Retrieves a payment link.',
    query: RetrievePaymentLinkSchema,
    response: { type: 'PaymentLink' },
  },
  {
    method: 'get',
    path: '/v1/payment_links',
    tag: TAG,
    summary: 'List all payment links',
    description: 'Returns a list of your payment links.',
    query: ListPaymentLinksSchema,
    response: { list: 'PaymentLink' },
  },
];
