// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Invoice, InvoiceDeleted } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateInvoiceInput,
  FinalizeInvoiceInput,
  ListInvoicesInput,
  MarkInvoiceUncollectibleInput,
  PayInvoiceInput,
  RetrieveInvoiceInput,
  UpdateInvoiceInput,
  VoidInvoiceInput,
} from './Inputs';

export class Invoices extends BaseResource {
  /**
   * Creates a draft invoice for a given customer. The invoice remains a draft until you finalize it, which allows you to pay or send the invoice to your customer.
   *
   * @see https://docs.zoneless.com/invoices/create
   */
  create(options?: RequestExtraOptions): Promise<Invoice>;
  create(
    params?: CreateInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  create(params?: object, options?: RequestExtraOptions): Promise<Invoice> {
    return this.Send<Invoice>('POST', `/invoices`, params, options);
  }

  /**
   * Lists all invoices, or the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.
   *
   * @see https://docs.zoneless.com/invoices/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Invoice>;
  list(
    params?: ListInvoicesInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Invoice>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Invoice> {
    return this.SendList<Invoice>(`/invoices`, params, options);
  }

  /**
   * Drafts are finalized automatically before sending and attempting payment on invoices. Use this method to finalize a draft invoice manually.
   *
   * @see https://docs.zoneless.com/invoices/finalize
   */
  finalizeInvoice(id: string, options?: RequestExtraOptions): Promise<Invoice>;
  finalizeInvoice(
    id: string,
    params?: FinalizeInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  finalizeInvoice(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>(
      'POST',
      `/invoices/${id}/finalize`,
      params,
      options
    );
  }

  /**
   * Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.
   *
   * @see https://docs.zoneless.com/invoices/mark_uncollectible
   */
  markUncollectible(
    id: string,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  markUncollectible(
    id: string,
    params?: MarkInvoiceUncollectibleInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  markUncollectible(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>(
      'POST',
      `/invoices/${id}/mark_uncollectible`,
      params,
      options
    );
  }

  /**
   * Payment is collected automatically on invoices for customers on subscriptions. Use this endpoint to attempt payment on an invoice outside of the normal collection schedule. Collection settles in USDC on Solana.
   *
   * @see https://docs.zoneless.com/invoices/pay
   */
  pay(id: string, options?: RequestExtraOptions): Promise<Invoice>;
  pay(
    id: string,
    params?: PayInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  pay(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>('POST', `/invoices/${id}/pay`, params, options);
  }

  /**
   * Marks a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to deletion, but it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.
   *
   * @see https://docs.zoneless.com/invoices/void
   */
  voidInvoice(id: string, options?: RequestExtraOptions): Promise<Invoice>;
  voidInvoice(
    id: string,
    params?: VoidInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  voidInvoice(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>('POST', `/invoices/${id}/void`, params, options);
  }

  /**
   * Draft invoices are fully editable. Once an invoice is finalized, monetary values and `collection_method` become uneditable. To stop automatic finalization, payment reattempts and reminders, pass `auto_advance=false`.
   *
   * @see https://docs.zoneless.com/invoices/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Invoice>;
  update(
    id: string,
    params?: UpdateInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>('POST', `/invoices/${id}`, params, options);
  }

  /**
   * Retrieves the invoice with the given ID.
   *
   * @see https://docs.zoneless.com/invoices/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Invoice>;
  retrieve(
    id: string,
    params?: RetrieveInvoiceInput,
    options?: RequestExtraOptions
  ): Promise<Invoice>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Invoice> {
    return this.Send<Invoice>('GET', `/invoices/${id}`, params, options);
  }

  /**
   * Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized, or if it is for a subscription, it must be voided.
   *
   * @see https://docs.zoneless.com/invoices/delete
   */
  del(id: string, options?: RequestExtraOptions): Promise<InvoiceDeleted>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<InvoiceDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<InvoiceDeleted> {
    return this.Send<InvoiceDeleted>(
      'DELETE',
      `/invoices/${id}`,
      params,
      options
    );
  }
}
