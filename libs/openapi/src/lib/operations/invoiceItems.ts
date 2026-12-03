import {
  CreateInvoiceItemSchema,
  ListInvoiceItemsSchema,
  RetrieveInvoiceItemSchema,
  UpdateInvoiceItemSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Invoice Items';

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
  },
  {
    method: 'get',
    path: '/v1/invoiceitems/{invoiceitem}',
    tag: TAG,
    summary: 'Retrieve an invoice item',
    description: 'Retrieves the invoice item with the given ID.',
    query: RetrieveInvoiceItemSchema,
    response: { type: 'InvoiceItem' },
  },
  {
    method: 'delete',
    path: '/v1/invoiceitems/{invoiceitem}',
    tag: TAG,
    summary: 'Delete an invoice item',
    description:
      "Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.",
    response: { type: 'InvoiceItemDeleted' },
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
  },
];
