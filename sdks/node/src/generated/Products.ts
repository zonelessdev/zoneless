// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  ListResponse,
  Product,
  ProductDeleted,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateProductInput,
  ListProductsInput,
  RetrieveProductInput,
  UpdateProductInput,
} from './Inputs';

export class Products extends BaseResource {
  /** Creates a new product object. */
  create(
    params: CreateProductInput,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('POST', `/products`, params, options);
  }

  /** Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first. */
  list(
    params?: ListProductsInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<Product>> {
    return this.Send<ListResponse<Product>>(
      'GET',
      `/products`,
      params,
      options
    );
  }

  /** Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged. */
  update(
    id: string,
    params?: UpdateProductInput,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('POST', `/products/${id}`, params, options);
  }

  /** Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list. */
  retrieve(
    id: string,
    params?: RetrieveProductInput,
    options?: RequestExtraOptions
  ): Promise<Product> {
    return this.Send<Product>('GET', `/products/${id}`, params, options);
  }

  /** Deletes an existing product. */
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
