import {
  CreatePriceSchema,
  ListPricesSchema,
  RetrievePriceSchema,
  UpdatePriceSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Prices';

export const PRICE_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/prices',
    tag: TAG,
    summary: 'Create a price',
    description: 'Creates a new price for an existing product.',
    body: CreatePriceSchema,
    response: { type: 'Price' },
    status: 201,
    example: {
      params: {
        currency: 'usdc',
        unit_amount: 1000,
        recurring: { interval: 'month' },
        product_data: { name: 'Pro Plan Price' },
      },
    },
    returns: 'Returns a `Price` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/create',
  },
  {
    method: 'post',
    path: '/v1/prices/{price}',
    tag: TAG,
    summary: 'Update a price',
    description:
      'Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    body: UpdatePriceSchema,
    response: { type: 'Price' },
    example: {
      path: { price: 'price_z_yXmLn04Bpw9Wbjx2' },
      params: { metadata: { order_id: '1234' } },
    },
    returns: 'Returns the `Price` object if the update succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/update',
  },
  {
    method: 'get',
    path: '/v1/prices/{price}',
    tag: TAG,
    summary: 'Retrieve a price',
    description: 'Retrieves the price with the given ID.',
    query: RetrievePriceSchema,
    response: { type: 'Price' },
    example: { path: { price: 'price_z_yXmLn04Bpw9Wbjx2' } },
    returns:
      'Returns a `Price` object if you provide a valid identifier. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/retrieve',
  },
  {
    method: 'get',
    path: '/v1/prices',
    tag: TAG,
    summary: 'List all prices',
    description:
      'Returns a list of your prices. The prices are returned sorted by creation date, with the most recently created prices appearing first.',
    query: ListPricesSchema,
    response: { list: 'Price' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` prices. If no more prices are available, the resulting array is empty.',
  },
];
