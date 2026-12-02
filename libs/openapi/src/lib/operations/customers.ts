import {
  CreateCustomerSchema,
  ListCustomersSchema,
  RetrieveCustomerSchema,
  UpdateCustomerSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Customers';

export const CUSTOMER_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/customers',
    tag: TAG,
    summary: 'Create a customer',
    description: 'Creates a new customer object.',
    body: CreateCustomerSchema,
    response: { type: 'Customer' },
    status: 201,
  },
  {
    method: 'post',
    path: '/v1/customers/{customer}',
    tag: TAG,
    summary: 'Update a customer',
    description:
      'Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    body: UpdateCustomerSchema,
    response: { type: 'Customer' },
  },
  {
    method: 'get',
    path: '/v1/customers/{customer}',
    tag: TAG,
    summary: 'Retrieve a customer',
    description: 'Retrieves a Customer object.',
    query: RetrieveCustomerSchema,
    response: { type: 'Customer' },
  },
  {
    method: 'get',
    path: '/v1/customers',
    tag: TAG,
    summary: 'List all customers',
    description:
      'Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.',
    query: ListCustomersSchema,
    response: { list: 'Customer' },
  },
  {
    method: 'delete',
    path: '/v1/customers/{customer}',
    tag: TAG,
    summary: 'Delete a customer',
    description:
      'Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.',
    response: { type: 'CustomerDeleted' },
  },
];
