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
  },
  {
    method: 'get',
    path: '/v1/prices/{price}',
    tag: TAG,
    summary: 'Retrieve a price',
    description: 'Retrieves the price with the given ID.',
    query: RetrievePriceSchema,
    response: { type: 'Price' },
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
  },
];
