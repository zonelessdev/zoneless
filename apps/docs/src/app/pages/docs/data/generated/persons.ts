// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PERSONS_SUBSECTION: DocSubSection = {
  id: 'persons',
  title: 'Persons',
  children: [
    { id: 'object', title: 'The Person object' },
    { id: 'create', title: 'Create a person' },
    { id: 'update', title: 'Update a person' },
    { id: 'retrieve', title: 'Retrieve a person' },
    { id: 'list', title: 'List all persons' },
    { id: 'delete', title: 'Delete a person' },
  ],
};

export const PERSONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Person object',
    description:
      "This is an object representing a person associated with a Zoneless account. Persons are used to collect information about individuals associated with the account's legal entity, such as owners, directors, executives, and representatives.",
    stripeDocsUrl: 'https://docs.stripe.com/api/persons',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/accounts/:account/persons',
        pageId: 'create',
        title: 'Create a person',
      },
      {
        method: 'POST',
        path: '/v1/accounts/:account/persons/:person',
        pageId: 'update',
        title: 'Update a person',
      },
      {
        method: 'GET',
        path: '/v1/accounts/:account/persons/:person',
        pageId: 'retrieve',
        title: 'Retrieve a person',
      },
      {
        method: 'GET',
        path: '/v1/accounts/:account/persons',
        pageId: 'list',
        title: 'List all persons',
      },
      {
        method: 'DELETE',
        path: '/v1/accounts/:account/persons/:person',
        pageId: 'delete',
        title: 'Delete a person',
      },
    ],
    events: [
      {
        name: 'person.created',
        type: 'event',
        description:
          'Occurs whenever a person associated with an account is created.',
      },
      {
        name: 'person.updated',
        type: 'event',
        description:
          'Occurs whenever a person associated with an account is updated.',
      },
      {
        name: 'person.deleted',
        type: 'event',
        description:
          'Occurs whenever a person associated with an account is deleted.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Fewer fields: ',
            text: 'A person has fewer fields here than in Stripe. The Japan-specific fields (<code>address_kana</code>, <code>address_kanji</code>, <code>name_kana</code>, <code>name_kanji</code>) and some rarely used ones (<code>maiden_name</code>, <code>nationality</code>, <code>political_exposure</code>, <code>registered_address</code>, <code>gender</code>, <code>full_name_aliases</code>) are not supported.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'id',
                type: 'string',
                description:
                  'Unique identifier for the object. Zoneless person IDs are prefixed with <code>person_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'account',
                type: 'string',
                description: 'The account the person is associated with.',
              },
              {
                name: 'address',
                type: 'object',
                description: "The person's address.",
                nullable: true,
                children: [
                  {
                    name: 'city',
                    type: 'string',
                    description: 'City, district, suburb, town, or village.',
                    nullable: true,
                  },
                  {
                    name: 'country',
                    type: 'string',
                    description:
                      'Two-letter country code (ISO 3166-1 alpha-2).',
                    nullable: true,
                  },
                  {
                    name: 'line1',
                    type: 'string',
                    description:
                      'Address line 1, such as the street, PO Box, or company name.',
                    nullable: true,
                  },
                  {
                    name: 'line2',
                    type: 'string',
                    description:
                      'Address line 2, such as the apartment, suite, unit, or building.',
                    nullable: true,
                  },
                  {
                    name: 'postal_code',
                    type: 'string',
                    description: 'ZIP or postal code.',
                    nullable: true,
                  },
                  {
                    name: 'state',
                    type: 'string',
                    description:
                      'State, county, province, or region (<a href="https://en.wikipedia.org/wiki/ISO_3166-2">ISO 3166-2</a>).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'dob',
                type: 'object',
                description: "The person's date of birth.",
                nullable: true,
                children: [
                  {
                    name: 'day',
                    type: 'integer',
                    description: 'The day of birth, between 1 and 31.',
                    nullable: true,
                  },
                  {
                    name: 'month',
                    type: 'integer',
                    description: 'The month of birth, between 1 and 12.',
                    nullable: true,
                  },
                  {
                    name: 'year',
                    type: 'integer',
                    description: 'The four-digit year of birth.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'email',
                type: 'string',
                description: "The person's email address.",
                nullable: true,
              },
              {
                name: 'first_name',
                type: 'string',
                description: "The person's first name.",
                nullable: true,
              },
              {
                name: 'future_requirements',
                type: 'object',
                description:
                  'Information about the upcoming new requirements for this person, including what information needs to be collected, and by when.',
                nullable: true,
                children: [
                  {
                    name: 'alternatives',
                    type: 'array of objects',
                    description:
                      'Fields that are due and can be resolved by providing the corresponding alternative fields instead.',
                    nullable: true,
                    children: [
                      {
                        name: 'alternative_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that can be provided to resolve all fields in original_fields_due.',
                      },
                      {
                        name: 'original_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that are due and can be resolved by providing all fields in alternative_fields_due.',
                      },
                    ],
                  },
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      "Fields that need to be resolved to keep the person's account enabled.",
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation and verification failures for <code>due</code> requirements that must be resolved.',
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description: 'The code for the type of error.',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'An informative message that indicates the error type and provides additional details.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description:
                          'The specific user onboarding requirement field that needs to be resolved.',
                      },
                    ],
                  },
                  {
                    name: 'eventually_due',
                    type: 'array of strings',
                    description:
                      'Fields you must collect when all thresholds are reached.',
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by the account's <code>requirements.current_deadline</code>.",
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description:
                      'Fields that are being reviewed, or might become required depending on the results of a review.',
                  },
                ],
              },
              {
                name: 'id_number_provided',
                type: 'boolean',
                description:
                  "Whether the person's <code>id_number</code> was provided. True if the full ID number was provided (e.g., a social security number in the U.S.).",
              },
              {
                name: 'last_name',
                type: 'string',
                description: "The person's last name.",
                nullable: true,
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'phone',
                type: 'string',
                description: "The person's phone number.",
                nullable: true,
              },
              {
                name: 'relationship',
                type: 'object',
                description:
                  "Describes the person's relationship to the account.",
                children: [
                  {
                    name: 'authorizer',
                    type: 'boolean',
                    description:
                      "Whether the person is the authorizer of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'director',
                    type: 'boolean',
                    description:
                      "Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company.",
                    nullable: true,
                  },
                  {
                    name: 'executive',
                    type: 'boolean',
                    description:
                      'Whether the person has significant responsibility to control, manage, or direct the organization.',
                    nullable: true,
                  },
                  {
                    name: 'legal_guardian',
                    type: 'boolean',
                    description:
                      "Whether the person is the legal guardian of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'owner',
                    type: 'boolean',
                    description:
                      "Whether the person is an owner of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'percent_ownership',
                    type: 'float',
                    description:
                      "The percent owned by the person of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'representative',
                    type: 'boolean',
                    description:
                      'Whether the person is authorized as the primary representative of the account. There can only be one representative at any given time.',
                    nullable: true,
                  },
                  {
                    name: 'title',
                    type: 'string',
                    description:
                      "The person's title (e.g., CEO, Support Engineer).",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'requirements',
                type: 'object',
                description:
                  'Information about the requirements for this person, including what information needs to be collected, and by when.',
                nullable: true,
                children: [
                  {
                    name: 'alternatives',
                    type: 'array of objects',
                    description:
                      'Fields that are due and can be resolved by providing the corresponding alternative fields instead.',
                    nullable: true,
                    children: [
                      {
                        name: 'alternative_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that can be provided to resolve all fields in original_fields_due.',
                      },
                      {
                        name: 'original_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that are due and can be resolved by providing all fields in alternative_fields_due.',
                      },
                    ],
                  },
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      "Fields that need to be resolved to keep the person's account enabled.",
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation and verification failures for <code>due</code> requirements that must be resolved.',
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description: 'The code for the type of error.',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'An informative message that indicates the error type and provides additional details.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description:
                          'The specific user onboarding requirement field that needs to be resolved.',
                      },
                    ],
                  },
                  {
                    name: 'eventually_due',
                    type: 'array of strings',
                    description:
                      'Fields you must collect when all thresholds are reached.',
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by the account's <code>requirements.current_deadline</code>.",
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description:
                      'Fields that are being reviewed, or might become required depending on the results of a review.',
                  },
                ],
              },
              {
                name: 'ssn_last_4_provided',
                type: 'boolean',
                description:
                  "Whether the last four digits of the person's Social Security number have been provided (U.S. only).",
              },
              {
                name: 'verification',
                type: 'object',
                description: "The person's verification status.",
                children: [
                  {
                    name: 'additional_document',
                    type: 'object',
                    description:
                      'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
                    nullable: true,
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>.',
                        nullable: true,
                      },
                      {
                        name: 'details',
                        type: 'string',
                        description:
                          'A user-displayable string describing the verification state of this document.',
                        nullable: true,
                      },
                      {
                        name: 'details_code',
                        type: 'string',
                        description:
                          'A machine-readable code specifying the verification state for this document.',
                        nullable: true,
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'details',
                    type: 'string',
                    description:
                      'A user-displayable string describing the verification state for the person.',
                    nullable: true,
                  },
                  {
                    name: 'details_code',
                    type: 'string',
                    description:
                      'A machine-readable code specifying the verification state for the person.',
                    nullable: true,
                  },
                  {
                    name: 'document',
                    type: 'object',
                    description:
                      'An identifying document for the person, either a passport or local ID card.',
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>.',
                        nullable: true,
                      },
                      {
                        name: 'details',
                        type: 'string',
                        description:
                          'A user-displayable string describing the verification state of this document.',
                        nullable: true,
                      },
                      {
                        name: 'details_code',
                        type: 'string',
                        description:
                          'A machine-readable code specifying the verification state for this document.',
                        nullable: true,
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'status',
                    type: 'enum',
                    description: 'The state of verification for the person.',
                    enumValues: [
                      {
                        value: 'unverified',
                        description: 'Verification has not been attempted.',
                      },
                      {
                        value: 'pending',
                        description: 'Verification is in progress.',
                      },
                      {
                        value: 'verified',
                        description: 'Verification was successful.',
                      },
                    ],
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'platform_account',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).",
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE PERSON OBJECT',
            code: '{\n  "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  "object": "person",\n  "account": "acct_z_1032D82eZvKYlo2C",\n  "address": {\n    "city": "San Francisco",\n    "country": "US",\n    "line1": "123 Market St",\n    "line2": "Suite 400",\n    "postal_code": "94105",\n    "state": "CA"\n  },\n  "created": 1704067200,\n  "dob": {\n    "day": 15,\n    "month": 6,\n    "year": 1990\n  },\n  "email": "tom.jones@example.com",\n  "first_name": "Tom",\n  "future_requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "id_number_provided": false,\n  "last_name": "Jones",\n  "metadata": {},\n  "phone": "+14155551234",\n  "platform_account": "acct_z_Platform123abc",\n  "relationship": {\n    "authorizer": null,\n    "director": false,\n    "executive": false,\n    "legal_guardian": null,\n    "owner": true,\n    "percent_ownership": 100,\n    "representative": true,\n    "title": "CEO"\n  },\n  "requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "ssn_last_4_provided": true,\n  "verification": {\n    "additional_document": null,\n    "details": null,\n    "details_code": null,\n    "document": {\n      "back": null,\n      "details": null,\n      "details_code": null,\n      "front": null\n    },\n    "status": "unverified"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a person',
    description:
      'Creates a new person associated with an account. Persons represent the owners, directors, executives, or representatives of a business. All parameters are optional, so you can create a minimal person and update it later.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/create',
    endpoints: [{ method: 'POST', path: '/v1/accounts/:account/persons' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'address',
                type: 'object',
                description: "The person's address.",
                children: [
                  {
                    name: 'city',
                    type: 'string',
                    description:
                      'City, district, suburb, town, or village. Maximum 100 characters.',
                    nullable: true,
                  },
                  {
                    name: 'country',
                    type: 'string',
                    description:
                      'Two-letter country code (ISO 3166-1 alpha-2).',
                    nullable: true,
                  },
                  {
                    name: 'line1',
                    type: 'string',
                    description:
                      'Address line 1, such as the street, PO Box, or company name. Maximum 200 characters.',
                    nullable: true,
                  },
                  {
                    name: 'line2',
                    type: 'string',
                    description:
                      'Address line 2, such as the apartment, suite, unit, or building. Maximum 200 characters.',
                    nullable: true,
                  },
                  {
                    name: 'postal_code',
                    type: 'string',
                    description: 'ZIP or postal code.',
                    nullable: true,
                  },
                  {
                    name: 'state',
                    type: 'string',
                    description:
                      'State, county, province, or region (ISO 3166-2).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'dob',
                type: 'object',
                description: "The person's date of birth.",
                nullable: true,
                children: [
                  {
                    name: 'day',
                    type: 'integer',
                    description: 'The day of birth, between 1 and 31.',
                    nullable: true,
                    required: true,
                  },
                  {
                    name: 'month',
                    type: 'integer',
                    description: 'The month of birth, between 1 and 12.',
                    nullable: true,
                    required: true,
                  },
                  {
                    name: 'year',
                    type: 'integer',
                    description: 'The four-digit year of birth.',
                    nullable: true,
                    required: true,
                  },
                ],
              },
              {
                name: 'email',
                type: 'string',
                description:
                  "The person's email address. Maximum 800 characters.",
                nullable: true,
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'first_name',
                type: 'string',
                description: "The person's first name. Maximum 100 characters.",
                nullable: true,
              },
              {
                name: 'id_number',
                type: 'string',
                description:
                  "The person's ID number, as appropriate for their country, such as a social security number in the U.S. The value is not stored; only a flag indicating it was provided is set.",
              },
              {
                name: 'last_name',
                type: 'string',
                description: "The person's last name. Maximum 100 characters.",
                nullable: true,
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'phone',
                type: 'string',
                description: "The person's phone number.",
                nullable: true,
              },
              {
                name: 'relationship',
                type: 'object',
                description:
                  "The relationship that this person has with the account's legal entity.",
                children: [
                  {
                    name: 'authorizer',
                    type: 'boolean',
                    description:
                      "Whether the person is the authorizer of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'director',
                    type: 'boolean',
                    description:
                      "Whether the person is a director of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'executive',
                    type: 'boolean',
                    description:
                      'Whether the person has significant responsibility to control, manage, or direct the organization.',
                    nullable: true,
                  },
                  {
                    name: 'legal_guardian',
                    type: 'boolean',
                    description:
                      "Whether the person is the legal guardian of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'owner',
                    type: 'boolean',
                    description:
                      "Whether the person is an owner of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'percent_ownership',
                    type: 'float',
                    description:
                      "The percent owned by the person of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'representative',
                    type: 'boolean',
                    description:
                      'Whether the person is authorized as the primary representative of the account. There can only be one representative at any given time.',
                    nullable: true,
                  },
                  {
                    name: 'title',
                    type: 'string',
                    description:
                      "The person's title, for example CEO or Support Engineer. Maximum 100 characters.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'ssn_last_4',
                type: 'string',
                description:
                  "The last four digits of the person's Social Security number (U.S. only). The value is not stored; only a flag indicating it was provided is set.",
              },
              {
                name: 'verification',
                type: 'object',
                description: "The person's verification documents.",
                children: [
                  {
                    name: 'additional_document',
                    type: 'object',
                    description:
                      'A document showing address, either a passport, local ID card, or utility bill.',
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                    ],
                  },
                  {
                    name: 'document',
                    type: 'object',
                    description:
                      'An identifying document, either a passport or local ID card.',
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                    ],
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Person</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/accounts/:account/persons' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1032D82eZvKYlo2C/persons \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "first_name": "Tom",\n    "last_name": "Jones"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst person = await zoneless.accounts.createPerson(\n  'acct_z_1032D82eZvKYlo2C',\n  {\n    first_name: 'Tom',\n    last_name: 'Jones',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nperson = client.v1.accounts.persons.create(\n  "acct_z_1032D82eZvKYlo2C",\n  {"first_name": "Tom", "last_name": "Jones"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$person = $zoneless->accounts->createPerson(\n  'acct_z_1032D82eZvKYlo2C',\n  [\n    'first_name' => 'Tom',\n    'last_name' => 'Jones',\n  ]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  "object": "person",\n  "account": "acct_z_1032D82eZvKYlo2C",\n  "address": {\n    "city": "San Francisco",\n    "country": "US",\n    "line1": "123 Market St",\n    "line2": "Suite 400",\n    "postal_code": "94105",\n    "state": "CA"\n  },\n  "created": 1704067200,\n  "dob": {\n    "day": 15,\n    "month": 6,\n    "year": 1990\n  },\n  "email": "tom.jones@example.com",\n  "first_name": "Tom",\n  "future_requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "id_number_provided": false,\n  "last_name": "Jones",\n  "metadata": {},\n  "phone": "+14155551234",\n  "platform_account": "acct_z_Platform123abc",\n  "relationship": {\n    "authorizer": null,\n    "director": false,\n    "executive": false,\n    "legal_guardian": null,\n    "owner": true,\n    "percent_ownership": 100,\n    "representative": true,\n    "title": "CEO"\n  },\n  "requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "ssn_last_4_provided": true,\n  "verification": {\n    "additional_document": null,\n    "details": null,\n    "details_code": null,\n    "document": {\n      "back": null,\n      "details": null,\n      "details_code": null,\n      "front": null\n    },\n    "status": "unverified"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a person',
    description:
      'Updates an existing person. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/update',
    endpoints: [
      { method: 'POST', path: '/v1/accounts/:account/persons/:person' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'address',
                type: 'object',
                description: "The person's address.",
                children: [
                  {
                    name: 'city',
                    type: 'string',
                    description:
                      'City, district, suburb, town, or village. Maximum 100 characters.',
                    nullable: true,
                  },
                  {
                    name: 'country',
                    type: 'string',
                    description:
                      'Two-letter country code (ISO 3166-1 alpha-2).',
                    nullable: true,
                  },
                  {
                    name: 'line1',
                    type: 'string',
                    description:
                      'Address line 1, such as the street, PO Box, or company name. Maximum 200 characters.',
                    nullable: true,
                  },
                  {
                    name: 'line2',
                    type: 'string',
                    description:
                      'Address line 2, such as the apartment, suite, unit, or building. Maximum 200 characters.',
                    nullable: true,
                  },
                  {
                    name: 'postal_code',
                    type: 'string',
                    description: 'ZIP or postal code.',
                    nullable: true,
                  },
                  {
                    name: 'state',
                    type: 'string',
                    description:
                      'State, county, province, or region (ISO 3166-2).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'dob',
                type: 'object',
                description: "The person's date of birth.",
                nullable: true,
                children: [
                  {
                    name: 'day',
                    type: 'integer',
                    description: 'The day of birth, between 1 and 31.',
                    nullable: true,
                    required: true,
                  },
                  {
                    name: 'month',
                    type: 'integer',
                    description: 'The month of birth, between 1 and 12.',
                    nullable: true,
                    required: true,
                  },
                  {
                    name: 'year',
                    type: 'integer',
                    description: 'The four-digit year of birth.',
                    nullable: true,
                    required: true,
                  },
                ],
              },
              {
                name: 'email',
                type: 'string',
                description:
                  "The person's email address. Maximum 800 characters.",
                nullable: true,
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'first_name',
                type: 'string',
                description: "The person's first name. Maximum 100 characters.",
                nullable: true,
              },
              {
                name: 'id_number',
                type: 'string',
                description:
                  "The person's ID number, as appropriate for their country, such as a social security number in the U.S. The value is not stored; only a flag indicating it was provided is set.",
              },
              {
                name: 'last_name',
                type: 'string',
                description: "The person's last name. Maximum 100 characters.",
                nullable: true,
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'phone',
                type: 'string',
                description: "The person's phone number.",
                nullable: true,
              },
              {
                name: 'relationship',
                type: 'object',
                description:
                  "The relationship that this person has with the account's legal entity.",
                children: [
                  {
                    name: 'authorizer',
                    type: 'boolean',
                    description:
                      "Whether the person is the authorizer of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'director',
                    type: 'boolean',
                    description:
                      "Whether the person is a director of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'executive',
                    type: 'boolean',
                    description:
                      'Whether the person has significant responsibility to control, manage, or direct the organization.',
                    nullable: true,
                  },
                  {
                    name: 'legal_guardian',
                    type: 'boolean',
                    description:
                      "Whether the person is the legal guardian of the account's representative.",
                    nullable: true,
                  },
                  {
                    name: 'owner',
                    type: 'boolean',
                    description:
                      "Whether the person is an owner of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'percent_ownership',
                    type: 'float',
                    description:
                      "The percent owned by the person of the account's legal entity.",
                    nullable: true,
                  },
                  {
                    name: 'representative',
                    type: 'boolean',
                    description:
                      'Whether the person is authorized as the primary representative of the account. There can only be one representative at any given time.',
                    nullable: true,
                  },
                  {
                    name: 'title',
                    type: 'string',
                    description:
                      "The person's title, for example CEO or Support Engineer. Maximum 100 characters.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'ssn_last_4',
                type: 'string',
                description:
                  "The last four digits of the person's Social Security number (U.S. only). The value is not stored; only a flag indicating it was provided is set.",
              },
              {
                name: 'verification',
                type: 'object',
                description: "The person's verification documents.",
                children: [
                  {
                    name: 'additional_document',
                    type: 'object',
                    description:
                      'A document showing address, either a passport, local ID card, or utility bill.',
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                    ],
                  },
                  {
                    name: 'document',
                    type: 'object',
                    description:
                      'An identifying document, either a passport or local ID card.',
                    children: [
                      {
                        name: 'back',
                        type: 'string',
                        description:
                          'The back of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                      {
                        name: 'front',
                        type: 'string',
                        description:
                          'The front of an ID returned by a file upload with a <code>purpose</code> value of <code>identity_document</code>. Maximum 500 characters.',
                      },
                    ],
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Person</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/accounts/:account/persons/:person',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1032D82eZvKYlo2C/persons/person_z_1MqjB62eZvKYlo2CaeEJzKVR \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst person = await zoneless.accounts.updatePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nperson = client.v1.accounts.persons.update(\n  "acct_z_1032D82eZvKYlo2C",\n  "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$person = $zoneless->accounts->updatePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  "object": "person",\n  "account": "acct_z_1032D82eZvKYlo2C",\n  "address": {\n    "city": "San Francisco",\n    "country": "US",\n    "line1": "123 Market St",\n    "line2": "Suite 400",\n    "postal_code": "94105",\n    "state": "CA"\n  },\n  "created": 1704067200,\n  "dob": {\n    "day": 15,\n    "month": 6,\n    "year": 1990\n  },\n  "email": "tom.jones@example.com",\n  "first_name": "Tom",\n  "future_requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "id_number_provided": false,\n  "last_name": "Jones",\n  "metadata": {},\n  "phone": "+14155551234",\n  "platform_account": "acct_z_Platform123abc",\n  "relationship": {\n    "authorizer": null,\n    "director": false,\n    "executive": false,\n    "legal_guardian": null,\n    "owner": true,\n    "percent_ownership": 100,\n    "representative": true,\n    "title": "CEO"\n  },\n  "requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "ssn_last_4_provided": true,\n  "verification": {\n    "additional_document": null,\n    "details": null,\n    "details_code": null,\n    "document": {\n      "back": null,\n      "details": null,\n      "details_code": null,\n      "front": null\n    },\n    "status": "unverified"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a person',
    description: 'Retrieves an existing person.',
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/accounts/:account/persons/:person' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Person</code> object if the call succeeds. If the person ID does not exist or does not belong to the account, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/accounts/:account/persons/:person',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1032D82eZvKYlo2C/persons/person_z_1MqjB62eZvKYlo2CaeEJzKVR \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst person = await zoneless.accounts.retrievePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nperson = client.v1.accounts.persons.retrieve(\n  "acct_z_1032D82eZvKYlo2C",\n  "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$person = $zoneless->accounts->retrievePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  "object": "person",\n  "account": "acct_z_1032D82eZvKYlo2C",\n  "address": {\n    "city": "San Francisco",\n    "country": "US",\n    "line1": "123 Market St",\n    "line2": "Suite 400",\n    "postal_code": "94105",\n    "state": "CA"\n  },\n  "created": 1704067200,\n  "dob": {\n    "day": 15,\n    "month": 6,\n    "year": 1990\n  },\n  "email": "tom.jones@example.com",\n  "first_name": "Tom",\n  "future_requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "id_number_provided": false,\n  "last_name": "Jones",\n  "metadata": {},\n  "phone": "+14155551234",\n  "platform_account": "acct_z_Platform123abc",\n  "relationship": {\n    "authorizer": null,\n    "director": false,\n    "executive": false,\n    "legal_guardian": null,\n    "owner": true,\n    "percent_ownership": 100,\n    "representative": true,\n    "title": "CEO"\n  },\n  "requirements": {\n    "alternatives": [],\n    "currently_due": [],\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "ssn_last_4_provided": true,\n  "verification": {\n    "additional_document": null,\n    "details": null,\n    "details_code": null,\n    "document": {\n      "back": null,\n      "details": null,\n      "details_code": null,\n      "front": null\n    },\n    "status": "unverified"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all persons',
    description:
      "Returns a list of people associated with the account's legal entity. The people are returned sorted by creation date, with the most recent people appearing first.",
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/list',
    endpoints: [{ method: 'GET', path: '/v1/accounts/:account/persons' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [],
            moreAttributes: [
              {
                name: 'ending_before',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>ending_before</code> is an object ID that defines your place in the list. If a list request returns 100 objects starting with <code>obj_bar</code>, pass <code>ending_before=obj_bar</code> to fetch the previous page.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
              {
                name: 'relationship',
                type: 'object',
                description:
                  "Filters on the list of people returned based on the person's relationship to the account's company.",
                children: [
                  {
                    name: 'authorizer',
                    type: 'boolean',
                    description:
                      "Only return people who are authorizers of the account's representative.",
                  },
                  {
                    name: 'director',
                    type: 'boolean',
                    description:
                      "Only return people who are directors of the account's company.",
                  },
                  {
                    name: 'executive',
                    type: 'boolean',
                    description:
                      "Only return people who are executives of the account's company.",
                  },
                  {
                    name: 'legal_guardian',
                    type: 'boolean',
                    description:
                      "Only return people who are legal guardians of the account's representative.",
                  },
                  {
                    name: 'owner',
                    type: 'boolean',
                    description:
                      "Only return people who are owners of the account's company.",
                  },
                  {
                    name: 'representative',
                    type: 'boolean',
                    description:
                      "Only return the person who is the representative of the account's company.",
                  },
                ],
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> people, starting after person <code>starting_after</code>. Each entry in the array is a separate <code>Person</code> object. If no more people are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/accounts/:account/persons' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/accounts/acct_z_1032D82eZvKYlo2C/persons?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst persons = await zoneless.accounts.listPersons(\n  'acct_z_1032D82eZvKYlo2C',\n  {\n    limit: 3,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npersons = client.v1.accounts.persons.list("acct_z_1032D82eZvKYlo2C", {"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$persons = $zoneless->accounts->allPersons(\n  'acct_z_1032D82eZvKYlo2C',\n  ['limit' => 3]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/accounts/{account}/persons",\n  "has_more": false,\n  "data": [\n    {\n      "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n      "object": "person",\n      "account": "acct_z_1032D82eZvKYlo2C",\n      "address": {\n        "city": "San Francisco",\n        "country": "US",\n        "line1": "123 Market St",\n        "line2": "Suite 400",\n        "postal_code": "94105",\n        "state": "CA"\n      },\n      "created": 1704067200,\n      "dob": {\n        "day": 15,\n        "month": 6,\n        "year": 1990\n      },\n      "email": "tom.jones@example.com",\n      "first_name": "Tom",\n      "future_requirements": {\n        "alternatives": [],\n        "currently_due": [],\n        "errors": [],\n        "eventually_due": [],\n        "past_due": [],\n        "pending_verification": []\n      },\n      "id_number_provided": false,\n      "last_name": "Jones",\n      "metadata": {},\n      "phone": "+14155551234",\n      "platform_account": "acct_z_Platform123abc",\n      "relationship": {\n        "authorizer": null,\n        "director": false,\n        "executive": false,\n        "legal_guardian": null,\n        "owner": true,\n        "percent_ownership": 100,\n        "representative": true,\n        "title": "CEO"\n      },\n      "requirements": {\n        "alternatives": [],\n        "currently_due": [],\n        "errors": [],\n        "eventually_due": [],\n        "past_due": [],\n        "pending_verification": []\n      },\n      "ssn_last_4_provided": true,\n      "verification": {\n        "additional_document": null,\n        "details": null,\n        "details_code": null,\n        "document": {\n          "back": null,\n          "details": null,\n          "details_code": null,\n          "front": null\n        },\n        "status": "unverified"\n      }\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a person',
    description:
      "Deletes an existing person's relationship to the account's legal entity.",
    stripeDocsUrl: 'https://docs.stripe.com/api/persons/delete',
    endpoints: [
      { method: 'DELETE', path: '/v1/accounts/:account/persons/:person' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the ID of the deleted person, with a <code>deleted</code> property set to <code>true</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/accounts/:account/persons/:person',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/accounts/acct_z_1032D82eZvKYlo2C/persons/person_z_1MqjB62eZvKYlo2CaeEJzKVR \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.accounts.deletePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.accounts.persons.delete(\n  "acct_z_1032D82eZvKYlo2C",\n  "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->accounts->deletePerson(\n  'acct_z_1032D82eZvKYlo2C',\n  'person_z_1MqjB62eZvKYlo2CaeEJzKVR'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "person_z_1MqjB62eZvKYlo2CaeEJzKVR",\n  "object": "person",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
