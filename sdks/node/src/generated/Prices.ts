// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Price } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreatePriceInput,
  ListPricesInput,
  RetrievePriceInput,
  UpdatePriceInput,
} from './Inputs';

export class Prices extends BaseResource {
  /**
   * Creates a new price for an existing product.
   *
   * @see https://docs.zoneless.com/prices/create
   */
  create(
    params: CreatePriceInput,
    options?: RequestExtraOptions
  ): Promise<Price> {
    return this.Send<Price>('POST', `/prices`, params, options);
  }

  /**
   * Returns a list of your prices. The prices are returned sorted by creation date, with the most recently created prices appearing first.
   *
   * @see https://docs.zoneless.com/prices/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Price>;
  list(
    params?: ListPricesInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Price>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<Price> {
    return this.SendList<Price>(`/prices`, params, options);
  }

  /**
   * Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/prices/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Price>;
  update(
    id: string,
    params?: UpdatePriceInput,
    options?: RequestExtraOptions
  ): Promise<Price>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Price> {
    return this.Send<Price>('POST', `/prices/${id}`, params, options);
  }

  /**
   * Retrieves the price with the given ID.
   *
   * @see https://docs.zoneless.com/prices/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Price>;
  retrieve(
    id: string,
    params?: RetrievePriceInput,
    options?: RequestExtraOptions
  ): Promise<Price>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Price> {
    return this.Send<Price>('GET', `/prices/${id}`, params, options);
  }
}
