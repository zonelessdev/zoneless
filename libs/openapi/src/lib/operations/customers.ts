import {
  CreateCustomerSchema,
  ListCustomersSchema,
  RetrieveCustomerSchema,
  UpdateCustomerSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Customers';
const EXAMPLE_ID = 'cus_z_NffrFeUfNV2Hib';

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
    example: { params: { name: 'Tom Jones', email: 'tomjones@example.com' } },
    returns:
      'Returns the `Customer` object after successful customer creation. Raises [an error](https://docs.zoneless.com/errors) if create parameters are invalid (for example, specifying an invalid source).',
    stripeDocsUrl: 'https://docs.stripe.com/api/customers/create',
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
    example: {
      path: { customer: EXAMPLE_ID },
      params: { metadata: { order_id: '6735' } },
    },
    returns:
      'Returns the `Customer` object if the update succeeded. Raises [an error](https://docs.zoneless.com/errors) if update parameters are invalid (for example, specifying an invalid source).',
    stripeDocsUrl: 'https://docs.stripe.com/api/customers/update',
  },
  {
    method: 'get',
    path: '/v1/customers/{customer}',
    tag: TAG,
    summary: 'Retrieve a customer',
    description: 'Retrieves a Customer object.',
    query: RetrieveCustomerSchema,
    response: { type: 'Customer' },
    example: { path: { customer: EXAMPLE_ID } },
    returns:
      "Returns the `Customer` object for a valid identifier. If it's for a deleted customer, a subset of the customer's information is returned, including a `deleted` property that's set to `true`.",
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` customers, starting after customer `starting_after`. Passing an optional `email` results in filtering to customers with only that exact email address. Each entry in the array is a separate customer object. If no more customers are available, the resulting array is empty.',
  },
  {
    method: 'delete',
    path: '/v1/customers/{customer}',
    tag: TAG,
    summary: 'Delete a customer',
    description:
      'Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.',
    response: { type: 'CustomerDeleted' },
    example: { path: { customer: EXAMPLE_ID } },
    returns:
      'Returns an object with a `deleted` parameter on success. If the customer ID does not exist, this call raises [an error](https://docs.zoneless.com/errors).\n\nUnlike other objects, deleted customers can still be retrieved through the API in order to be able to track their history. Deleting customers removes all wallet details and prevents any further operations to be performed (such as adding a new subscription).',
  },
];
