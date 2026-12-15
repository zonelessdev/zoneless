// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const TAX_IDS_SUBSECTION: DocSubSection = {
  id: 'tax-ids',
  title: 'Tax IDs',
  children: [
    { id: 'object', title: 'The Tax ID object' },
    { id: 'create', title: 'Create a customer tax ID' },
    { id: 'retrieve', title: 'Retrieve a customer tax ID' },
    { id: 'list', title: "List all of a customer's tax IDs" },
    { id: 'delete', title: 'Delete a customer tax ID' },
  ],
};

export const TAX_IDS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Tax ID object',
    description:
      'A tax ID is a number a government gives a business or a person for tax, such as a VAT number. You can add up to five to a <a href="/customers">customer</a>, and they\'re copied onto the invoices you then create for them.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/object',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/customers/:customer/tax_ids',
        pageId: 'create',
        title: 'Create a customer tax ID',
      },
      {
        method: 'GET',
        path: '/v1/customers/:customer/tax_ids/:id',
        pageId: 'retrieve',
        title: 'Retrieve a customer tax ID',
      },
      {
        method: 'GET',
        path: '/v1/customers/:customer/tax_ids',
        pageId: 'list',
        title: "List all of a customer's tax IDs",
      },
      {
        method: 'DELETE',
        path: '/v1/customers/:customer/tax_ids/:id',
        pageId: 'delete',
        title: 'Delete a customer tax ID',
      },
    ],
    events: [
      {
        name: 'customer.tax_id.created',
        type: 'event',
        description:
          'Occurs whenever a tax ID is added to a customer, which includes each one a customer is created with.',
      },
      {
        name: 'customer.tax_id.deleted',
        type: 'event',
        description:
          'Occurs whenever a tax ID is deleted from a customer. It is not sent when the customer is deleted.',
      },
      {
        name: 'customer.tax_id.updated',
        type: 'event',
        description:
          "Occurs whenever the verification of a customer's tax ID changes. Zoneless does not look tax IDs up in a government register, so it does not send this event.",
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Not verified: ',
            text: "Zoneless checks that a tax ID has the format of its type. It doesn't look the tax ID up in a government register, so <code>verification.status</code> is always <code>unavailable</code>. Verify a tax ID yourself where you have to.",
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
                  'Unique identifier for the object. It is prefixed with <code>txi_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'country',
                type: 'string',
                description:
                  'Two-letter ISO code representing the country of the tax ID.',
                nullable: true,
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'customer',
                type: 'string',
                description: 'ID of the customer.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'customer_account',
                type: 'string',
                description: 'ID of the Account representing the customer.',
                nullable: true,
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
              },
              {
                name: 'owner',
                type: 'object',
                description: 'The account or customer the tax ID belongs to.',
                nullable: true,
                children: [
                  {
                    name: 'account',
                    type: 'string',
                    description:
                      'The account being referenced when type is account.',
                    nullable: true,
                  },
                  {
                    name: 'application',
                    type: 'string',
                    description:
                      'The Connect Application being referenced when type is application.',
                    nullable: true,
                  },
                  {
                    name: 'customer',
                    type: 'string',
                    description:
                      'The customer being referenced when type is customer.',
                    nullable: true,
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                  {
                    name: 'customer_account',
                    type: 'string',
                    description:
                      'The Account representing the customer being referenced when type is customer.',
                    nullable: true,
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description: 'Type of owner referenced.',
                    enumValues: [
                      {
                        value: 'account',
                        description:
                          'Indicates an account is being referenced.',
                      },
                      {
                        value: 'application',
                        description:
                          'Indicates an application is being referenced.',
                      },
                      {
                        value: 'customer',
                        description:
                          'Indicates a customer is being referenced.',
                      },
                      {
                        value: 'self',
                        description:
                          'Indicates that the account being referenced is the account making the API request.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'type',
                type: 'string',
                description:
                  'Type of the tax ID, such as <code>eu_vat</code>, <code>gb_vat</code> or <code>us_ein</code>. It is <code>unknown</code> for a tax ID that a buyer entered at checkout.',
              },
              {
                name: 'value',
                type: 'string',
                description: 'Value of the tax ID.',
              },
              {
                name: 'verification',
                type: 'object',
                description: 'Tax ID verification information.',
                nullable: true,
                children: [
                  {
                    name: 'status',
                    type: 'enum',
                    description:
                      'Verification status, one of <code>pending</code>, <code>verified</code>, <code>unverified</code>, or <code>unavailable</code>.',
                    enumValues: [
                      {
                        value: 'pending',
                        description: 'The tax ID is being looked up.',
                      },
                      {
                        value: 'unavailable',
                        description: 'The tax ID has not been looked up.',
                      },
                      {
                        value: 'unverified',
                        description: 'The tax ID was looked up and not found.',
                      },
                      {
                        value: 'verified',
                        description: 'The tax ID was looked up and found.',
                      },
                    ],
                    enumNote:
                      "The format of a tax ID is checked, and it is not looked up in a government register, so this is always <code>unavailable</code>. Check that a tax ID is the customer's yourself where you have to.",
                  },
                  {
                    name: 'verified_address',
                    type: 'string',
                    description: 'Verified address.',
                    nullable: true,
                  },
                  {
                    name: 'verified_name',
                    type: 'string',
                    description: 'Verified name.',
                    nullable: true,
                  },
                ],
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE TAX ID OBJECT',
            code: '{\n  "id": "txi_z_7Hq2MvXc9RtLpN4s",\n  "object": "tax_id",\n  "country": "DE",\n  "created": 1778894772,\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "customer_account": null,\n  "livemode": false,\n  "owner": {\n    "account": null,\n    "application": null,\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "type": "customer"\n  },\n  "type": "eu_vat",\n  "value": "DE312457896",\n  "verification": {\n    "status": "unavailable",\n    "verified_address": null,\n    "verified_name": null\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a customer tax ID',
    description:
      'Creates a new tax ID for a customer, who can have up to five. A tax ID cannot be changed: to correct one, delete it and create another.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_create',
    endpoints: [{ method: 'POST', path: '/v1/customers/:customer/tax_ids' }],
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
              {
                name: 'type',
                type: 'string',
                description:
                  'Type of the tax ID, such as <code>eu_vat</code>, <code>gb_vat</code> or <code>us_ein</code>.',
                required: true,
              },
              {
                name: 'value',
                type: 'string',
                description:
                  'Value of the tax ID. It has to have the format of its type, and can be given with or without spaces and punctuation.',
                required: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'The created <code>Tax ID</code> object. Raises <a href="/errors">an error</a> with the code <code>tax_id_invalid</code> if the value does not have the format of the type, or <code>resource_already_exists</code> if the customer has the tax ID already.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/customers/:customer/tax_ids',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "type": "eu_vat",\n    "value": "DE312457896"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst taxID = await zoneless.customers.createTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  {\n    type: 'eu_vat',\n    value: 'DE312457896',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntax_i_d = client.v1.customers.tax_ids.create(\n  "cus_z_NffrFeUfNV2Hib",\n  {"type": "eu_vat", "value": "DE312457896"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$taxID = $zoneless->customers->createTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  [\n    'type' => 'eu_vat',\n    'value' => 'DE312457896',\n  ]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "txi_z_7Hq2MvXc9RtLpN4s",\n  "object": "tax_id",\n  "country": "DE",\n  "created": 1778894772,\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "customer_account": null,\n  "livemode": false,\n  "owner": {\n    "account": null,\n    "application": null,\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "type": "customer"\n  },\n  "type": "eu_vat",\n  "value": "DE312457896",\n  "verification": {\n    "status": "unavailable",\n    "verified_address": null,\n    "verified_name": null\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a customer tax ID',
    description: 'Retrieves the tax ID of a customer with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_retrieve',
    endpoints: [{ method: 'GET', path: '/v1/customers/:customer/tax_ids/:id' }],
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
            text: 'Returns a <code>Tax ID</code> object if a valid identifier was provided. Raises <a href="/errors">an error</a> otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/customers/:customer/tax_ids/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids/txi_z_7Hq2MvXc9RtLpN4s \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst taxID = await zoneless.customers.retrieveTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  'txi_z_7Hq2MvXc9RtLpN4s'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntax_i_d = client.v1.customers.tax_ids.retrieve(\n  "cus_z_NffrFeUfNV2Hib",\n  "txi_z_7Hq2MvXc9RtLpN4s",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$taxID = $zoneless->customers->retrieveTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  'txi_z_7Hq2MvXc9RtLpN4s'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "txi_z_7Hq2MvXc9RtLpN4s",\n  "object": "tax_id",\n  "country": "DE",\n  "created": 1778894772,\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "customer_account": null,\n  "livemode": false,\n  "owner": {\n    "account": null,\n    "application": null,\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "type": "customer"\n  },\n  "type": "eu_vat",\n  "value": "DE312457896",\n  "verification": {\n    "status": "unavailable",\n    "verified_address": null,\n    "verified_name": null\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: "List all of a customer's tax IDs",
    description:
      'Returns a list of the tax IDs of a customer, in the order they were added.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_list',
    endpoints: [{ method: 'GET', path: '/v1/customers/:customer/tax_ids' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> tax IDs, starting after tax ID <code>starting_after</code>. Each entry in the array is a separate <code>Tax ID</code> object. If no more tax IDs are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/customers/:customer/tax_ids',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst taxIDs = await zoneless.customers.listTaxIds(\n  'cus_z_NffrFeUfNV2Hib',\n  {\n    limit: 3,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ntax_i_ds = client.v1.customers.tax_ids.list("cus_z_NffrFeUfNV2Hib", {"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$taxIDs = $zoneless->customers->allTaxIds(\n  'cus_z_NffrFeUfNV2Hib',\n  ['limit' => 3]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/customers/{customer}/tax_ids",\n  "has_more": false,\n  "data": [\n    {\n      "id": "txi_z_7Hq2MvXc9RtLpN4s",\n      "object": "tax_id",\n      "country": "DE",\n      "created": 1778894772,\n      "customer": "cus_z_NffrFeUfNV2Hib",\n      "customer_account": null,\n      "livemode": false,\n      "owner": {\n        "account": null,\n        "application": null,\n        "customer": "cus_z_NffrFeUfNV2Hib",\n        "customer_account": null,\n        "type": "customer"\n      },\n      "type": "eu_vat",\n      "value": "DE312457896",\n      "verification": {\n        "status": "unavailable",\n        "verified_address": null,\n        "verified_name": null\n      }\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a customer tax ID',
    description:
      'Deletes a tax ID of a customer. The invoices it was copied onto keep it.',
    stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/customer_delete',
    endpoints: [
      { method: 'DELETE', path: '/v1/customers/:customer/tax_ids/:id' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an object with a <code>deleted</code> parameter on success. If the tax ID does not exist, this call raises <a href="/errors">an error</a>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/customers/:customer/tax_ids/:id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids/txi_z_7Hq2MvXc9RtLpN4s \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.customers.deleteTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  'txi_z_7Hq2MvXc9RtLpN4s'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.customers.tax_ids.delete(\n  "cus_z_NffrFeUfNV2Hib",\n  "txi_z_7Hq2MvXc9RtLpN4s",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->customers->deleteTaxId(\n  'cus_z_NffrFeUfNV2Hib',\n  'txi_z_7Hq2MvXc9RtLpN4s'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "txi_z_7Hq2MvXc9RtLpN4s",\n  "object": "tax_id",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
