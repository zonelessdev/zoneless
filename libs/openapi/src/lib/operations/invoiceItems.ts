import {
  CreateInvoiceItemSchema,
  ListInvoiceItemsSchema,
  RetrieveInvoiceItemSchema,
  UpdateInvoiceItemSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Invoice Items';
const EXAMPLE_PATH = { invoiceitem: 'ii_z_1QfGHtLkdIwHu7ixBYwjAM42' };

export const INVOICE_ITEM_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/invoiceitems',
    tag: TAG,
    summary: 'Create an invoice item',
    description:
      'Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.',
    body: CreateInvoiceItemSchema,
    response: { type: 'InvoiceItem' },
    status: 201,
    example: {
      params: {
        customer: 'cus_z_KmR4eUfNV2Hib',
        pricing: { price: 'price_z_1QfGHsLkdIwHu7ix1be5Ljaj' },
      },
    },
    returns:
      'The created invoice item object is returned if successful. Otherwise, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/create',
  },
  {
    method: 'post',
    path: '/v1/invoiceitems/{invoiceitem}',
    tag: TAG,
    summary: 'Update an invoice item',
    description:
      "Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.",
    body: UpdateInvoiceItemSchema,
    response: { type: 'InvoiceItem' },
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '9284' } },
    },
    returns:
      'The updated invoice item object is returned upon success. Otherwise, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/update',
  },
  {
    method: 'get',
    path: '/v1/invoiceitems/{invoiceitem}',
    tag: TAG,
    summary: 'Retrieve an invoice item',
    description: 'Retrieves the invoice item with the given ID.',
    query: RetrieveInvoiceItemSchema,
    response: { type: 'InvoiceItem' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an invoice item if a valid invoice item ID was provided. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/retrieve',
  },
  {
    method: 'delete',
    path: '/v1/invoiceitems/{invoiceitem}',
    tag: TAG,
    summary: 'Delete an invoice item',
    description:
      "Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.",
    response: { type: 'InvoiceItemDeleted' },
    example: { path: EXAMPLE_PATH },
    returns:
      "An object with the deleted invoice item's ID and a deleted flag upon success. Otherwise, this call raises an error, such as if the invoice item has already been deleted.",
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/delete',
  },
  {
    method: 'get',
    path: '/v1/invoiceitems',
    tag: TAG,
    summary: 'List all invoice items',
    description:
      'Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.',
    query: ListInvoiceItemsSchema,
    response: { list: 'InvoiceItem' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` invoice items, starting after invoice item `starting_after`. Each entry in the array is a separate invoice item object. If no more invoice items are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/list',
  },
];
