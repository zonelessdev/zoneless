// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PROMOTION_CODES_SUBSECTION: DocSubSection = {
  id: 'promotion-codes',
  title: 'Promotion Codes',
  children: [
    { id: 'object', title: 'The Promotion Code object' },
    { id: 'create', title: 'Create a promotion code' },
    { id: 'update', title: 'Update a promotion code' },
    { id: 'retrieve', title: 'Retrieve a promotion code' },
    { id: 'list', title: 'List all promotion codes' },
  ],
};

export const PROMOTION_CODES_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Promotion Code object',
    description:
      'A promotion code is what a customer enters at checkout to use a <a href="/coupons">coupon</a>. A coupon can have many, each with its own limits: one customer, a first order, a minimum amount, a number of redemptions, or a date.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/object',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/promotion_codes',
        pageId: 'create',
        title: 'Create a promotion code',
      },
      {
        method: 'POST',
        path: '/v1/promotion_codes/:promotion_code',
        pageId: 'update',
        title: 'Update a promotion code',
      },
      {
        method: 'GET',
        path: '/v1/promotion_codes/:promotion_code',
        pageId: 'retrieve',
        title: 'Retrieve a promotion code',
      },
      {
        method: 'GET',
        path: '/v1/promotion_codes',
        pageId: 'list',
        title: 'List all promotion codes',
      },
    ],
    events: [
      {
        name: 'promotion_code.created',
        type: 'event',
        description: 'Occurs whenever a promotion code is created.',
      },
      {
        name: 'promotion_code.updated',
        type: 'event',
        description:
          'Occurs whenever a promotion code is updated, and when it can no longer be used because it, or its coupon, has been used as often as it can be.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'paragraph',
            text: 'Set <code>allow_promotion_codes</code> on a <a href="/checkout-sessions">Checkout Session</a> or a <a href="/payment-links">payment link</a> to let customers enter one.',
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
                  'Unique identifier for the object. Zoneless promotion code IDs are prefixed with <code>promo_z_</code>.',
              },
              {
                name: 'code',
                type: 'string',
                description:
                  'The code a customer enters, in any case. No two active codes for the same customer have the same text.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'promotion',
                type: 'object',
                description: 'What the code gives to a customer who uses it.',
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description: 'The coupon the code is for.',
                    nullable: true,
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description: 'The type of promotion.',
                  },
                ],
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
                name: 'active',
                type: 'boolean',
                description:
                  'Whether the code can be used. It cannot once it has expired or been used as often as it can be, or once its coupon is no longer valid.',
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
                description:
                  'The customer who can use the code. Null if every customer can.',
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
                  "Always null: a code for an account is given the account's customer.",
                nullable: true,
              },
              {
                name: 'expires_at',
                type: 'timestamp',
                description: 'Time at which the code can no longer be used.',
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
                  'The number of times the code can be used, by all customers together.',
                nullable: true,
              },
              {
                name: 'restrictions',
                type: 'object',
                description:
                  'What an order has to be for the code to be used on it.',
                children: [
                  {
                    name: 'first_time_transaction',
                    type: 'boolean',
                    description:
                      'Whether the code is only for customers who have not paid before.',
                  },
                  {
                    name: 'minimum_amount',
                    type: 'integer',
                    description:
                      'The least an order can come to before the discount, in the smallest unit of <code>minimum_amount_currency</code>.',
                    nullable: true,
                  },
                  {
                    name: 'minimum_amount_currency',
                    type: 'string',
                    description:
                      'The currency of <code>minimum_amount</code>, in lowercase.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'times_redeemed',
                type: 'integer',
                description: 'The number of times the code has been used.',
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
            title: 'THE PROMOTION CODE OBJECT',
            code: '{\n  "id": "promo_z_4Kd8WnYt2RsVq7Lm",\n  "object": "promotion_code",\n  "active": true,\n  "code": "ORCHARD",\n  "created": 1779184377,\n  "customer": null,\n  "customer_account": null,\n  "expires_at": null,\n  "livemode": false,\n  "max_redemptions": null,\n  "metadata": {},\n  "promotion": {\n    "type": "coupon",\n    "coupon": "HARVEST15"\n  },\n  "restrictions": {\n    "first_time_transaction": false,\n    "minimum_amount": null,\n    "minimum_amount_currency": null\n  },\n  "times_redeemed": 0,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a promotion code',
    description:
      'Creates a promotion code for a coupon. What you leave out has no limit, except that a code expires when its coupon does.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/create',
    endpoints: [{ method: 'POST', path: '/v1/promotion_codes' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'promotion',
                type: 'object',
                description: 'What the code gives to a customer who uses it.',
                required: true,
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description: 'The ID of the coupon the code is for.',
                    required: true,
                    requiredText: 'Required if type is coupon',
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description: 'The type of promotion.',
                    required: true,
                  },
                ],
              },
              {
                name: 'code',
                type: 'string',
                description:
                  'The code a customer enters, in any case. No two active codes for the same customer can have the same text. One is generated if you give none.',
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
            ],
            moreAttributes: [
              {
                name: 'active',
                type: 'boolean',
                description:
                  'Whether the code can be used. Defaults to <code>true</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the customer who can use the code. Every customer can if you give none.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'expires_at',
                type: 'integer',
                description:
                  'Time at which the code can no longer be used, as a Unix timestamp. It cannot be later than the <code>redeem_by</code> of the coupon, which it defaults to.',
              },
              {
                name: 'max_redemptions',
                type: 'integer',
                description:
                  'The number of times the code can be used, by all customers together. It cannot be more than the <code>max_redemptions</code> of the coupon.',
              },
              {
                name: 'restrictions',
                type: 'object',
                description:
                  'What an order has to be for the code to be used on it.',
                children: [
                  {
                    name: 'first_time_transaction',
                    type: 'boolean',
                    description:
                      'Whether the code is only for customers who have not paid before.',
                  },
                  {
                    name: 'minimum_amount',
                    type: 'integer',
                    description:
                      'The least an order can come to before the discount, in the smallest currency unit.',
                  },
                  {
                    name: 'minimum_amount_currency',
                    type: 'string',
                    description:
                      'ISO currency code of <code>minimum_amount</code>, in lowercase. Should always be <code>usdc</code>.',
                    required: true,
                    requiredText: 'Required if minimum_amount is provided',
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Promotion Code</code> object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/promotion_codes' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/promotion_codes \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "promotion": {\n      "type": "coupon",\n      "coupon": "HARVEST15"\n    },\n    "code": "ORCHARD"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst promotionCode = await zoneless.promotionCodes.create({\n  promotion: {\n    type: 'coupon',\n    coupon: 'HARVEST15',\n  },\n  code: 'ORCHARD',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npromotion_code = client.v1.promotion_codes.create({\n  "promotion": {"type": "coupon", "coupon": "HARVEST15"},\n  "code": "ORCHARD",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$promotionCode = $zoneless->promotionCodes->create([\n  'promotion' => [\n    'type' => 'coupon',\n    'coupon' => 'HARVEST15',\n  ],\n  'code' => 'ORCHARD',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "promo_z_4Kd8WnYt2RsVq7Lm",\n  "object": "promotion_code",\n  "active": true,\n  "code": "ORCHARD",\n  "created": 1779184377,\n  "customer": null,\n  "customer_account": null,\n  "expires_at": null,\n  "livemode": false,\n  "max_redemptions": null,\n  "metadata": {},\n  "promotion": {\n    "type": "coupon",\n    "coupon": "HARVEST15"\n  },\n  "restrictions": {\n    "first_time_transaction": false,\n    "minimum_amount": null,\n    "minimum_amount_currency": null\n  },\n  "times_redeemed": 0,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a promotion code',
    description:
      'Turns a promotion code off or on, or updates its metadata. Nothing else of it can be changed. A code that is off cannot be entered at checkout; a discount that was given with it stays.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/update',
    endpoints: [
      { method: 'POST', path: '/v1/promotion_codes/:promotion_code' },
    ],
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
            ],
            moreAttributes: [
              {
                name: 'active',
                type: 'boolean',
                description:
                  'Whether the code can be used. It can be turned on again only while its coupon is valid and the code has not expired or been used as often as it can be.',
              },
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
            text: 'Returns the <code>Promotion Code</code> object if the update succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/promotion_codes/:promotion_code',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/promotion_codes/promo_z_4Kd8WnYt2RsVq7Lm \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "active": false\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst promotionCode = await zoneless.promotionCodes.update(\n  'promo_z_4Kd8WnYt2RsVq7Lm',\n  {\n    active: false,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npromotion_code = client.v1.promotion_codes.update(\n  "promo_z_4Kd8WnYt2RsVq7Lm",\n  {"active": False},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$promotionCode = $zoneless->promotionCodes->update(\n  'promo_z_4Kd8WnYt2RsVq7Lm',\n  ['active' => false]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "promo_z_4Kd8WnYt2RsVq7Lm",\n  "object": "promotion_code",\n  "active": true,\n  "code": "ORCHARD",\n  "created": 1779184377,\n  "customer": null,\n  "customer_account": null,\n  "expires_at": null,\n  "livemode": false,\n  "max_redemptions": null,\n  "metadata": {},\n  "promotion": {\n    "type": "coupon",\n    "coupon": "HARVEST15"\n  },\n  "restrictions": {\n    "first_time_transaction": false,\n    "minimum_amount": null,\n    "minimum_amount_currency": null\n  },\n  "times_redeemed": 0,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a promotion code',
    description:
      'Retrieves the promotion code with the given ID. To find one by the code a customer enters, <a href="/promotion-codes/list">list the promotion codes</a> with that <code>code</code>.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/promotion_codes/:promotion_code' }],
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
            text: 'Returns a <code>Promotion Code</code> object if a valid identifier was provided. Raises <a href="/errors">an error</a> otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/promotion_codes/:promotion_code',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/promotion_codes/promo_z_4Kd8WnYt2RsVq7Lm \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst promotionCode = await zoneless.promotionCodes.retrieve(\n  'promo_z_4Kd8WnYt2RsVq7Lm'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npromotion_code = client.v1.promotion_codes.retrieve("promo_z_4Kd8WnYt2RsVq7Lm")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$promotionCode = $zoneless->promotionCodes->retrieve(\n  'promo_z_4Kd8WnYt2RsVq7Lm'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "promo_z_4Kd8WnYt2RsVq7Lm",\n  "object": "promotion_code",\n  "active": true,\n  "code": "ORCHARD",\n  "created": 1779184377,\n  "customer": null,\n  "customer_account": null,\n  "expires_at": null,\n  "livemode": false,\n  "max_redemptions": null,\n  "metadata": {},\n  "promotion": {\n    "type": "coupon",\n    "coupon": "HARVEST15"\n  },\n  "restrictions": {\n    "first_time_transaction": false,\n    "minimum_amount": null,\n    "minimum_amount_currency": null\n  },\n  "times_redeemed": 0,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all promotion codes',
    description: 'Returns a list of your promotion codes, the newest first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/list',
    endpoints: [{ method: 'GET', path: '/v1/promotion_codes' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'active',
                type: 'boolean',
                description:
                  'Only return promotion codes that can, or cannot, be used.',
              },
              {
                name: 'code',
                type: 'string',
                description:
                  'Only return promotion codes with this text, in any case.',
              },
              {
                name: 'coupon',
                type: 'string',
                description: 'Only return promotion codes for this coupon.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'Only return promotion codes that are for this customer alone.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return promotion codes that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> promotion codes. If no more promotion codes are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/promotion_codes' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/promotion_codes?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst promotionCodes = await zoneless.promotionCodes.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npromotion_codes = client.v1.promotion_codes.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$promotionCodes = $zoneless->promotionCodes->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/promotion_codes",\n  "has_more": false,\n  "data": [\n    {\n      "id": "promo_z_4Kd8WnYt2RsVq7Lm",\n      "object": "promotion_code",\n      "active": true,\n      "code": "ORCHARD",\n      "created": 1779184377,\n      "customer": null,\n      "customer_account": null,\n      "expires_at": null,\n      "livemode": false,\n      "max_redemptions": null,\n      "metadata": {},\n      "promotion": {\n        "type": "coupon",\n        "coupon": "HARVEST15"\n      },\n      "restrictions": {\n        "first_time_transaction": false,\n        "minimum_amount": null,\n        "minimum_amount_currency": null\n      },\n      "times_redeemed": 0,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
