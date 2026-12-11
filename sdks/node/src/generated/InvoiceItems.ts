// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { InvoiceItem, InvoiceItemDeleted } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateInvoiceItemInput,
  ListInvoiceItemsInput,
  RetrieveInvoiceItemInput,
  UpdateInvoiceItemInput,
} from './Inputs';

export class InvoiceItems extends BaseResource {
  /**
   * Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.
   *
   * @see https://docs.zoneless.com/invoiceitems/create
   */
  create(options?: RequestExtraOptions): Promise<InvoiceItem>;
  create(
    params?: CreateInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem>;
  create(params?: object, options?: RequestExtraOptions): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>('POST', `/invoiceitems`, params, options);
  }

  /**
   * Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.
   *
   * @see https://docs.zoneless.com/invoiceitems/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<InvoiceItem>;
  list(
    params?: ListInvoiceItemsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<InvoiceItem>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<InvoiceItem> {
    return this.SendList<InvoiceItem>(`/invoiceitems`, params, options);
  }

  /**
   * Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.
   *
   * @see https://docs.zoneless.com/invoiceitems/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<InvoiceItem>;
  update(
    id: string,
    params?: UpdateInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>(
      'POST',
      `/invoiceitems/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves the invoice item with the given ID.
   *
   * @see https://docs.zoneless.com/invoiceitems/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<InvoiceItem>;
  retrieve(
    id: string,
    params?: RetrieveInvoiceItemInput,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<InvoiceItem> {
    return this.Send<InvoiceItem>(
      'GET',
      `/invoiceitems/${id}`,
      params,
      options
    );
  }

  /**
   * Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.
   *
   * @see https://docs.zoneless.com/invoiceitems/delete
   */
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
