// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const COUPONS_SUBSECTION: DocSubSection = {
  id: 'coupons',
  title: 'Coupons',
  children: [
    { id: 'object', title: 'The Coupon object' },
    { id: 'create', title: 'Create a coupon' },
    { id: 'update', title: 'Update a coupon' },
    { id: 'retrieve', title: 'Retrieve a coupon' },
    { id: 'list', title: 'List all coupons' },
    { id: 'delete', title: 'Delete a coupon' },
  ],
};

export const COUPONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Coupon object',
    description:
      'A coupon takes a percentage or an amount off what a customer pays. You can limit it to some of your products, to a number of redemptions, or to a date.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/object',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/coupons',
        pageId: 'create',
        title: 'Create a coupon',
      },
      {
        method: 'POST',
        path: '/v1/coupons/:coupon',
        pageId: 'update',
        title: 'Update a coupon',
      },
      {
        method: 'GET',
        path: '/v1/coupons/:coupon',
        pageId: 'retrieve',
        title: 'Retrieve a coupon',
      },
      {
        method: 'GET',
        path: '/v1/coupons',
        pageId: 'list',
        title: 'List all coupons',
      },
      {
        method: 'DELETE',
        path: '/v1/coupons/:coupon',
        pageId: 'delete',
        title: 'Delete a coupon',
      },
    ],
    events: [
      {
        name: 'coupon.created',
        type: 'event',
        description: 'Occurs whenever a coupon is created.',
      },
      {
        name: 'coupon.deleted',
        type: 'event',
        description: 'Occurs whenever a coupon is deleted.',
      },
      {
        name: 'coupon.updated',
        type: 'event',
        description:
          'Occurs whenever a coupon is updated, and when it has been redeemed as often as it can be and so is no longer valid.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'One-time payments: ',
            text: 'Coupons apply to Checkout Sessions in <code>payment</code> mode. Subscriptions, invoices and customers do not take them yet, so <code>duration</code> has no effect.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Give a coupon to a <a href="/checkout-sessions">Checkout Session</a> in <code>discounts</code>, or create <a href="/promotion-codes">promotion codes</a> for it that customers enter at checkout.',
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
                  'Unique identifier for the object. It is the ID the coupon was created with, or one that was generated for it.',
              },
              {
                name: 'amount_off',
                type: 'integer',
                description:
                  'Amount that the coupon takes off, in the smallest unit of <code>currency</code>. Null if it takes off a percentage.',
                nullable: true,
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'The currency of <code>amount_off</code>, in lowercase.',
                nullable: true,
              },
              {
                name: 'duration',
                type: 'enum',
                description:
                  'How long a customer who uses the coupon has the discount. A one-time payment has it once, whatever the duration.',
                enumValues: [
                  {
                    value: 'forever',
                    description:
                      'The discount applies to every payment, for as long as the customer has it.',
                  },
                  {
                    value: 'once',
                    description: 'The discount applies to the first payment.',
                  },
                  {
                    value: 'repeating',
                    description:
                      'The discount applies to the payments of the first <code>duration_in_months</code> months.',
                  },
                ],
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'name',
                type: 'string',
                description:
                  'The name of the coupon, which a customer sees at checkout.',
                nullable: true,
              },
              {
                name: 'percent_off',
                type: 'float',
                description:
                  'Percentage that the coupon takes off. Null if it takes off an amount.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'applies_to',
                type: 'object',
                description:
                  'The products the coupon applies to. Included when it is expanded, and the coupon does not apply to every product.',
                children: [
                  {
                    name: 'products',
                    type: 'array of strings',
                    description:
                      'The IDs of the products the coupon applies to.',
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
                name: 'duration_in_months',
                type: 'integer',
                description:
                  'The number of months the coupon applies for. Null unless <code>duration</code> is <code>repeating</code>.',
                nullable: true,
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'Has the value <code>true</code> if the object exists in live mode or the value <code>false</code> if the object exists in test mode.',
              },
              {
                name: 'max_redemptions',
                type: 'integer',
                description:
                  'The number of times the coupon can be redeemed, by all customers together. After that it is no longer valid.',
                nullable: true,
              },
              {
                name: 'redeem_by',
                type: 'timestamp',
                description:
                  'Time after which the coupon can no longer be redeemed.',
                nullable: true,
              },
              {
                name: 'times_redeemed',
                type: 'integer',
                description:
                  'The number of times the coupon has been redeemed.',
              },
              {
                name: 'valid',
                type: 'boolean',
                description:
                  'Whether the coupon can still be redeemed, given <code>redeem_by</code>, <code>max_redemptions</code> and <code>times_redeemed</code>.',
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE COUPON OBJECT',
            code: '{\n  "id": "HARVEST15",\n  "object": "coupon",\n  "amount_off": null,\n  "created": 1779184320,\n  "currency": null,\n  "duration": "once",\n  "duration_in_months": null,\n  "livemode": false,\n  "max_redemptions": 200,\n  "metadata": {},\n  "name": "Harvest sale",\n  "percent_off": 15,\n  "redeem_by": null,\n  "times_redeemed": 0,\n  "valid": true,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a coupon',
    description:
      'Creates a coupon that takes off a percentage, in <code>percent_off</code>, or an amount, in <code>amount_off</code> and <code>currency</code>. What it takes off cannot be changed afterwards. A percentage is rounded to the nearest cent, and an amount that is more than the total makes it zero.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/create',
    endpoints: [{ method: 'POST', path: '/v1/coupons' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'amount_off',
                type: 'integer',
                description:
                  'Amount to take off, in the smallest currency unit. It is taken off once, whatever the quantity of what is bought.',
                required: true,
                requiredText: 'Required unless percent_off is provided',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'ISO currency code of <code>amount_off</code>, in lowercase. Should always be <code>usdc</code>.',
                required: true,
                requiredText: 'Required if amount_off is provided',
              },
              {
                name: 'duration',
                type: 'enum',
                description:
                  'How long a customer who uses the coupon has the discount. Defaults to <code>once</code>. A one-time payment has it once, whatever the duration.',
                enumValues: [
                  {
                    value: 'forever',
                    description:
                      'The discount applies to every payment, for as long as the customer has it.',
                  },
                  {
                    value: 'once',
                    description: 'The discount applies to the first payment.',
                  },
                  {
                    value: 'repeating',
                    description:
                      'The discount applies to the payments of the first <code>duration_in_months</code> months.',
                  },
                ],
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
                name: 'name',
                type: 'string',
                description:
                  'The name of the coupon, which a customer sees at checkout. Up to 40 characters long.',
              },
              {
                name: 'percent_off',
                type: 'float',
                description:
                  'Percentage to take off, from 0.01 to 100, with at most two decimal places.',
                required: true,
                requiredText: 'Required unless amount_off is provided',
              },
            ],
            moreAttributes: [
              {
                name: 'applies_to',
                type: 'object',
                description:
                  'What the coupon applies to. It applies to every product unless you name some.',
                children: [
                  {
                    name: 'products',
                    type: 'array of strings',
                    description:
                      'The IDs of the products the coupon applies to.',
                  },
                ],
              },
              {
                name: 'duration_in_months',
                type: 'integer',
                description:
                  'The number of months the coupon applies for. Give it only when <code>duration</code> is <code>repeating</code>.',
                required: true,
                requiredText: 'Required if duration is repeating',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'id',
                type: 'string',
                description:
                  'An ID of your choice, such as <code>SPRING25</code>. One is generated if you give none.',
              },
              {
                name: 'max_redemptions',
                type: 'integer',
                description:
                  'The number of times the coupon can be redeemed, by all customers together.',
              },
              {
                name: 'redeem_by',
                type: 'integer',
                description:
                  'Time after which the coupon can no longer be redeemed, as a Unix timestamp at most five years away.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Coupon</code> object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/coupons' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/coupons \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "percent_off": 15,\n    "name": "Harvest sale"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst coupon = await zoneless.coupons.create({\n  percent_off: 15,\n  name: 'Harvest sale',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncoupon = client.v1.coupons.create({"percent_off": 15, "name": "Harvest sale"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$coupon = $zoneless->coupons->create([\n  'percent_off' => 15,\n  'name' => 'Harvest sale',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "HARVEST15",\n  "object": "coupon",\n  "amount_off": null,\n  "created": 1779184320,\n  "currency": null,\n  "duration": "once",\n  "duration_in_months": null,\n  "livemode": false,\n  "max_redemptions": 200,\n  "metadata": {},\n  "name": "Harvest sale",\n  "percent_off": 15,\n  "redeem_by": null,\n  "times_redeemed": 0,\n  "valid": true,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a coupon',
    description:
      'Updates the name or the metadata of a coupon. What it takes off, and its limits, cannot be changed.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/update',
    endpoints: [{ method: 'POST', path: '/v1/coupons/:coupon' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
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
                name: 'name',
                type: 'string',
                description:
                  'The name of the coupon, which a customer sees at checkout. Up to 40 characters long.',
              },
            ],
            moreAttributes: [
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
            text: 'Returns the <code>Coupon</code> object if the update succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/coupons/:coupon' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/coupons/HARVEST15 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "name": "Late harvest sale"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst coupon = await zoneless.coupons.update(\n  'HARVEST15',\n  {\n    name: 'Late harvest sale',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncoupon = client.v1.coupons.update("HARVEST15", {"name": "Late harvest sale"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$coupon = $zoneless->coupons->update(\n  'HARVEST15',\n  ['name' => 'Late harvest sale']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "HARVEST15",\n  "object": "coupon",\n  "amount_off": null,\n  "created": 1779184320,\n  "currency": null,\n  "duration": "once",\n  "duration_in_months": null,\n  "livemode": false,\n  "max_redemptions": 200,\n  "metadata": {},\n  "name": "Harvest sale",\n  "percent_off": 15,\n  "redeem_by": null,\n  "times_redeemed": 0,\n  "valid": true,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a coupon',
    description: 'Retrieves the coupon with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/coupons/:coupon' }],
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
            text: 'Returns a <code>Coupon</code> object if a valid identifier was provided. Raises <a href="/errors">an error</a> otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/coupons/:coupon' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/coupons/HARVEST15 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst coupon = await zoneless.coupons.retrieve('HARVEST15');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncoupon = client.v1.coupons.retrieve("HARVEST15")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$coupon = $zoneless->coupons->retrieve('HARVEST15');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "HARVEST15",\n  "object": "coupon",\n  "amount_off": null,\n  "created": 1779184320,\n  "currency": null,\n  "duration": "once",\n  "duration_in_months": null,\n  "livemode": false,\n  "max_redemptions": 200,\n  "metadata": {},\n  "name": "Harvest sale",\n  "percent_off": 15,\n  "redeem_by": null,\n  "times_redeemed": 0,\n  "valid": true,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all coupons',
    description: 'Returns a list of your coupons, the newest first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/list',
    endpoints: [{ method: 'GET', path: '/v1/coupons' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return coupons that were created during the given date interval.',
                children: [
                  {
                    name: 'gt',
                    type: 'integer',
                    description: 'Minimum value to filter by (exclusive).',
                  },
                  {
                    name: 'gte',
                    type: 'integer',
                    description: 'Minimum value to filter by (inclusive).',
                  },
                  {
                    name: 'lt',
                    type: 'integer',
                    description: 'Maximum value to filter by (exclusive).',
                  },
                  {
                    name: 'lte',
                    type: 'integer',
                    description: 'Maximum value to filter by (inclusive).',
                  },
                ],
              },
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> coupons. If no more coupons are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/coupons' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/coupons?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst coupons = await zoneless.coupons.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncoupons = client.v1.coupons.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$coupons = $zoneless->coupons->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/coupons",\n  "has_more": false,\n  "data": [\n    {\n      "id": "HARVEST15",\n      "object": "coupon",\n      "amount_off": null,\n      "created": 1779184320,\n      "currency": null,\n      "duration": "once",\n      "duration_in_months": null,\n      "livemode": false,\n      "max_redemptions": 200,\n      "metadata": {},\n      "name": "Harvest sale",\n      "percent_off": 15,\n      "redeem_by": null,\n      "times_redeemed": 0,\n      "valid": true,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a coupon',
    description:
      'Deletes a coupon and turns its promotion codes off. No new discount can be given with it. One that was given stays, on a Checkout Session that is still open too. Once a coupon is deleted, its ID can be used for a new one.',
    stripeDocsUrl: 'https://docs.stripe.com/api/coupons/delete',
    endpoints: [{ method: 'DELETE', path: '/v1/coupons/:coupon' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an object with a <code>deleted</code> parameter on success. If the coupon does not exist, this call raises <a href="/errors">an error</a>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'DELETE', path: '/v1/coupons/:coupon' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/coupons/HARVEST15 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.coupons.del('HARVEST15');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.coupons.delete("HARVEST15")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->coupons->delete('HARVEST15');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "HARVEST15",\n  "object": "coupon",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
