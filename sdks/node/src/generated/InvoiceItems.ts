// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  InvoiceItem,
  InvoiceItemDeleted,
  ListResponse,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateInvoiceItemInput,
  ListInvoiceItemsInput,
  RetrieveInvoiceItemInput,
  UpdateInvoiceItemInput,
} from './Inputs';

export class InvoiceItems extends BaseResource {
  /** Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified. */
  create(
    params?: CreateInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>('POST', `/invoiceitems`, params, options);
  }

  /** Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first. */
  list(
    params?: ListInvoiceItemsInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<InvoiceItem>> {
    return this.Send<ListResponse<InvoiceItem>>(
      'GET',
      `/invoiceitems`,
      params,
      options
    );
  }

  /** Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed. */
  update(
    id: string,
    params?: UpdateInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>(
      'POST',
      `/invoiceitems/${id}`,
      params,
      options
    );
  }

  /** Retrieves the invoice item with the given ID. */
  retrieve(
    id: string,
    params?: RetrieveInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>(
      'GET',
      `/invoiceitems/${id}`,
      params,
      options
    );
  }

  /** Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice. */
  del(id: string, options?: RequestExtraOptions): Promise<InvoiceItemDeleted>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<InvoiceItemDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<InvoiceItemDeleted> {
    return this.Send<InvoiceItemDeleted>(
      'DELETE',
      `/invoiceitems/${id}`,
      params,
      options
    );
  }
}
