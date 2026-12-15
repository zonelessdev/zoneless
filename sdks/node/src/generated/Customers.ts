// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  Customer,
  CustomerDeleted,
  TaxId,
  TaxIdDeleted,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateCustomerInput,
  CreateCustomerTaxIdInput,
  ListCustomerTaxIdsInput,
  ListCustomersInput,
  RetrieveCustomerInput,
  UpdateCustomerInput,
} from './Inputs';

export class Customers extends BaseResource {
  /**
   * Creates a new customer object.
   *
   * @see https://docs.zoneless.com/customers/create
   */
  create(options?: RequestExtraOptions): Promise<Customer>;
  create(
    params?: CreateCustomerInput,
    options?: RequestExtraOptions
  ): Promise<Customer>;
  create(params?: object, options?: RequestExtraOptions): Promise<Customer> {
    return this.Send<Customer>('POST', `/customers`, params, options);
  }

  /**
   * Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.
   *
   * @see https://docs.zoneless.com/customers/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Customer>;
  list(
    params?: ListCustomersInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Customer>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Customer> {
    return this.SendList<Customer>(`/customers`, params, options);
  }

  /**
   * Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/customers/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Customer>;
  update(
    id: string,
    params?: UpdateCustomerInput,
    options?: RequestExtraOptions
  ): Promise<Customer>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Customer> {
    return this.Send<Customer>('POST', `/customers/${id}`, params, options);
  }

  /**
   * Retrieves a Customer object.
   *
   * @see https://docs.zoneless.com/customers/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Customer>;
  retrieve(
    id: string,
    params?: RetrieveCustomerInput,
    options?: RequestExtraOptions
  ): Promise<Customer>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Customer> {
    return this.Send<Customer>('GET', `/customers/${id}`, params, options);
  }

  /**
   * Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.
   *
   * @see https://docs.zoneless.com/customers/delete
   */
  del(id: string, options?: RequestExtraOptions): Promise<CustomerDeleted>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<CustomerDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CustomerDeleted> {
    return this.Send<CustomerDeleted>(
      'DELETE',
      `/customers/${id}`,
      params,
      options
    );
  }

  /**
   * Creates a new tax ID for a customer, who can have up to five. A tax ID cannot be changed: to correct one, delete it and create another.
   *
   * @see https://docs.zoneless.com/tax-ids/create
   */
  createTaxId(
    id: string,
    params: CreateCustomerTaxIdInput,
    options?: RequestExtraOptions
  ): Promise<TaxId> {
    return this.Send<TaxId>(
      'POST',
      `/customers/${id}/tax_ids`,
      params,
      options
    );
  }

  /**
   * Returns a list of the tax IDs of a customer, in the order they were added.
   *
   * @see https://docs.zoneless.com/tax-ids/list
   */
  listTaxIds(id: string, options?: RequestExtraOptions): ApiListPromise<TaxId>;
  listTaxIds(
    id: string,
    params?: ListCustomerTaxIdsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<TaxId>;
  listTaxIds(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<TaxId> {
    return this.SendList<TaxId>(`/customers/${id}/tax_ids`, params, options);
  }

  /**
   * Retrieves the tax ID of a customer with the given ID.
   *
   * @see https://docs.zoneless.com/tax-ids/retrieve
   */
  retrieveTaxId(
    customer: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<TaxId>;
  retrieveTaxId(
    customer: string,
    id: string,
    params?: RetrieveCustomerInput,
    options?: RequestExtraOptions
  ): Promise<TaxId>;
  retrieveTaxId(
    customer: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TaxId> {
    return this.Send<TaxId>(
      'GET',
      `/customers/${customer}/tax_ids/${id}`,
      params,
      options
    );
  }

  /**
   * Deletes a tax ID of a customer. The invoices it was copied onto keep it.
   *
   * @see https://docs.zoneless.com/tax-ids/delete
   */
  deleteTaxId(
    customer: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<TaxIdDeleted>;
  deleteTaxId(
    customer: string,
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<TaxIdDeleted>;
  deleteTaxId(
    customer: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TaxIdDeleted> {
    return this.Send<TaxIdDeleted>(
      'DELETE',
      `/customers/${customer}/tax_ids/${id}`,
      params,
      options
    );
  }
}
