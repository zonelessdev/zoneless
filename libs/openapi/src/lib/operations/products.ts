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
    example: { params: { name: 'Pro Plan' } },
    returns: 'Returns a `Product` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/create',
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
    example: {
      path: { id: 'prod_z_r3CvnB12vYj7exHh' },
      params: { name: 'Pro Plan' },
    },
    returns: 'Returns the `Product` object if the update succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/update',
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
    example: { path: { id: 'prod_z_r3CvnB12vYj7exHh' } },
    returns:
      'Returns a `Product` object if you provide a valid identifier. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/retrieve',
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` products. If no more products are available, the resulting array is empty.',
  },
  {
    method: 'delete',
    path: '/v1/products/{id}',
    tag: TAG,
    summary: 'Delete a product',
    description: 'Deletes an existing product.',
    response: { type: 'ProductDeleted' },
    example: { path: { id: 'prod_z_r3CvnB12vYj7exHh' } },
    returns:
      'Returns the deleted `Product` object with a `deleted` property set to `true`.',
  },
];
