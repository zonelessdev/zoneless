// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Customer, CustomerDeleted } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateCustomerInput,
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
}
