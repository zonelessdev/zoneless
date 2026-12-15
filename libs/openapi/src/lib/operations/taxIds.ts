import {
  CreateCustomerTaxIdSchema,
  ListCustomerTaxIdsSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { TAX_ID_EXAMPLE } from '../resources/taxIds';

const TAG = 'Tax IDs';
const CUSTOMER = { customer: TAX_ID_EXAMPLE.customer };
const TAX_ID = { ...CUSTOMER, id: TAX_ID_EXAMPLE.id };

export const TAX_ID_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/customers/{customer}/tax_ids',
    tag: TAG,
    summary: 'Create a customer tax ID',
    description:
      'Creates a new tax ID for a customer, who can have up to five. A tax ID cannot be changed: to correct one, delete it and create another.',
    body: CreateCustomerTaxIdSchema,
    response: { type: 'TaxId' },
    example: {
      path: CUSTOMER,
      params: { type: TAX_ID_EXAMPLE.type, value: TAX_ID_EXAMPLE.value },
    },
    returns:
      'The created `Tax ID` object. Raises [an error](https://docs.zoneless.com/errors) with the code `tax_id_invalid` if the value does not have the format of the type, or `resource_already_exists` if the customer has the tax ID already.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_create',
  },
  {
    method: 'get',
    path: '/v1/customers/{customer}/tax_ids/{id}',
    tag: TAG,
    summary: 'Retrieve a customer tax ID',
    description: 'Retrieves the tax ID of a customer with the given ID.',
    response: { type: 'TaxId' },
    example: { path: TAX_ID },
    returns:
      'Returns a `Tax ID` object if a valid identifier was provided. Raises [an error](https://docs.zoneless.com/errors) otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_retrieve',
  },
  {
    method: 'delete',
    path: '/v1/customers/{customer}/tax_ids/{id}',
    tag: TAG,
    summary: 'Delete a customer tax ID',
    description:
      'Deletes a tax ID of a customer. The invoices it was copied onto keep it.',
    response: { type: 'TaxIdDeleted' },
    example: { path: TAX_ID },
    returns:
      'Returns an object with a `deleted` parameter on success. If the tax ID does not exist, this call raises [an error](https://docs.zoneless.com/errors).',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_delete',
  },
  {
    method: 'get',
    path: '/v1/customers/{customer}/tax_ids',
    tag: TAG,
    summary: "List all of a customer's tax IDs",
    description:
      'Returns a list of the tax IDs of a customer, in the order they were added.',
    query: ListCustomerTaxIdsSchema,
    response: { list: 'TaxId' },
    example: { path: CUSTOMER, params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` tax IDs, starting after tax ID `starting_after`. Each entry in the array is a separate `Tax ID` object. If no more tax IDs are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_list',
  },
];
