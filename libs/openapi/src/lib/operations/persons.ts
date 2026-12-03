import {
  CreatePersonSchema,
  ListPersonsSchema,
  UpdatePersonSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Persons';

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
  },
  {
    method: 'get',
    path: '/v1/accounts/{account}/persons/{person}',
    tag: TAG,
    summary: 'Retrieve a person',
    description: 'Retrieves an existing person.',
    response: { type: 'Person' },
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
  },
  {
    method: 'delete',
    path: '/v1/accounts/{account}/persons/{person}',
    tag: TAG,
    summary: 'Delete a person',
    description:
      "Deletes an existing person's relationship to the account's legal entity.",
    response: { type: 'PersonDeleted' },
  },
];
