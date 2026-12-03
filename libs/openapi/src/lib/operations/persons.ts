import {
  CreatePersonSchema,
  ListPersonsSchema,
  UpdatePersonSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { PERSON_EXAMPLE } from '../resources/persons';

const TAG = 'Persons';
const ACCOUNT = { account: PERSON_EXAMPLE.account };
const PERSON = { ...ACCOUNT, person: PERSON_EXAMPLE.id };

export const PERSON_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/accounts/{account}/persons',
    tag: TAG,
    summary: 'Create a person',
    description:
      'Creates a new person associated with an account. Persons represent the owners, directors, executives, or representatives of a business. All parameters are optional, so you can create a minimal person and update it later.',
    body: CreatePersonSchema,
    response: { type: 'Person' },
    status: 201,
    example: {
      path: ACCOUNT,
      params: { first_name: 'Tom', last_name: 'Jones' },
    },
    returns: 'Returns a `Person` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/create',
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/persons',
    tag: TAG,
    summary: 'List all persons',
    description:
      "Returns a list of people associated with the account's legal entity. The people are returned sorted by creation date, with the most recent people appearing first.",
    query: ListPersonsSchema,
    response: { list: 'Person' },
    example: { path: ACCOUNT, params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` people, starting after person `starting_after`. Each entry in the array is a separate `Person` object. If no more people are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/list',
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/persons/{person}',
    tag: TAG,
    summary: 'Retrieve a person',
    description: 'Retrieves an existing person.',
    response: { type: 'Person' },
    example: { path: PERSON },
    returns:
      'Returns a `Person` object if the call succeeds. If the person ID does not exist or does not belong to the account, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/retrieve',
  },
  {
    method: 'post',
    path: '/v1/accounts/{account}/persons/{person}',
    tag: TAG,
    summary: 'Update a person',
    description:
      'Updates an existing person. Any parameters not provided are left unchanged.',
    body: UpdatePersonSchema,
    response: { type: 'Person' },
    example: {
      path: PERSON,
      params: { metadata: { order_id: '6735' } },
    },
    returns: 'Returns a `Person` object if the call succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/update',
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}/persons/{person}',
    tag: TAG,
    summary: 'Delete a person',
    description:
      "Deletes an existing person's relationship to the account's legal entity.",
    response: { type: 'PersonDeleted' },
    example: { path: PERSON },
    returns:
      'Returns the ID of the deleted person, with a `deleted` property set to `true`.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/delete',
  },
];
