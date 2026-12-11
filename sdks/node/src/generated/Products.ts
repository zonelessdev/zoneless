// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Product, ProductDeleted } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateProductInput,
  ListProductsInput,
  RetrieveProductInput,
  UpdateProductInput,
} from './Inputs';

export class Products extends BaseResource {
  /**
   * Creates a new product object.
   *
   * @see https://docs.zoneless.com/products/create
   */
  create(
    params: CreateProductInput,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('POST', `/products`, params, options);
  }

  /**
   * Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.
   *
   * @see https://docs.zoneless.com/products/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Product>;
  list(
    params?: ListProductsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Product>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Product> {
    return this.SendList<Product>(`/products`, params, options);
  }

  /**
   * Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/products/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Product>;
  update(
    id: string,
    params?: UpdateProductInput,
    options?: RequestExtraOptions
  ): Promise<Product>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('POST', `/products/${id}`, params, options);
  }

  /**
   * Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list.
   *
   * @see https://docs.zoneless.com/products/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Product>;
  retrieve(
    id: string,
    params?: RetrieveProductInput,
    options?: RequestExtraOptions
  ): Promise<Product>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('GET', `/products/${id}`, params, options);
  }

  /**
   * Deletes an existing product.
   *
   * @see https://docs.zoneless.com/products/delete
   */
  del(id: string, options?: RequestExtraOptions): Promise<ProductDeleted>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<ProductDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<ProductDeleted> {
    return this.Send<ProductDeleted>(
      'DELETE',
      `/products/${id}`,
      params,
      options
    );
  }
}
