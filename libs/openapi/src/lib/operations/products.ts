import {
  CreateProductSchema,
  ListProductsSchema,
  RetrieveProductSchema,
  UpdateProductSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Products';

export const PRODUCT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/products',
    tag: TAG,
    summary: 'Create a product',
    description: 'Creates a new product object.',
    body: CreateProductSchema,
    response: { type: 'Product' },
    status: 201,
  },
  {
    method: 'post',
    path: '/v1/products/{id}',
    tag: TAG,
    summary: 'Update a product',
    description:
      'Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    body: UpdateProductSchema,
    response: { type: 'Product' },
  },
  {
    method: 'get',
    path: '/v1/products/{id}',
    tag: TAG,
    summary: 'Retrieve a product',
    description:
      'Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list.',
    query: RetrieveProductSchema,
    response: { type: 'Product' },
  },
  {
    method: 'get',
    path: '/v1/products',
    tag: TAG,
    summary: 'List all products',
    description:
      'Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.',
    query: ListProductsSchema,
    response: { list: 'Product' },
  },
  {
    method: 'delete',
    path: '/v1/products/{id}',
    tag: TAG,
    summary: 'Delete a product',
    description: 'Deletes an existing product.',
    response: { type: 'ProductDeleted' },
  },
];
