// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PRODUCTS_SUBSECTION: DocSubSection = {
  id: 'products',
  title: 'Products',
  children: [
    { id: 'object', title: 'The Product object' },
    { id: 'create', title: 'Create a product' },
    { id: 'update', title: 'Update a product' },
    { id: 'retrieve', title: 'Retrieve a product' },
    { id: 'list', title: 'List all products' },
    { id: 'delete', title: 'Delete a product' },
  ],
};

export const PRODUCTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Product object',
    description:
      'Products describe the specific goods or services you offer to your customers. For example, you might offer a Standard and Premium version of your goods or service; each version would be a separate Product. They can be used in conjunction with Prices to configure pricing in Payment Links, Checkout, and Subscriptions.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/products',
        pageId: 'create',
        title: 'Create a product',
      },
      {
        method: 'POST',
        path: '/v1/products/:id',
        pageId: 'update',
        title: 'Update a product',
      },
      {
        method: 'GET',
        path: '/v1/products/:id',
        pageId: 'retrieve',
        title: 'Retrieve a product',
      },
      {
        method: 'GET',
        path: '/v1/products',
        pageId: 'list',
        title: 'List all products',
      },
      {
        method: 'DELETE',
        path: '/v1/products/:id',
        pageId: 'delete',
        title: 'Delete a product',
      },
    ],
    events: [
      {
        name: 'product.created',
        type: 'event',
        description: 'Occurs whenever a product is created.',
      },
      {
        name: 'product.updated',
        type: 'event',
        description: 'Occurs whenever a product is updated.',
      },
      {
        name: 'product.deleted',
        type: 'event',
        description: 'Occurs whenever a product is deleted.',
      },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'id',
                type: 'string',
                description:
                  'Unique identifier for the object. Zoneless product IDs are prefixed with <code>prod_z_</code>.',
              },
              {
                name: 'active',
                type: 'boolean',
                description:
                  'Whether the product is currently available for purchase.',
              },
              {
                name: 'default_price',
                type: 'string',
                description:
                  'The ID of the Price object that is the default price for this product.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
                nullable: true,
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
                  "The product's name, meant to be displayable to the customer.",
              },
              {
                name: 'tax_code',
                type: 'string',
                description: 'A tax code ID.',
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
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'images',
                type: 'array of strings',
                description:
                  'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
              },
              {
                name: 'marketing_features',
                type: 'array of objects',
                description:
                  'A list of up to 15 marketing features for this product. These are displayed in pricing tables.',
                children: [
                  {
                    name: 'name',
                    type: 'string',
                    description:
                      'The marketing feature name. Up to 80 characters long.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
              },
              {
                name: 'package_dimensions',
                type: 'object',
                description:
                  'The dimensions of this product for shipping purposes.',
                nullable: true,
                children: [
                  {
                    name: 'height',
                    type: 'float',
                    description: 'Height, in inches.',
                  },
                  {
                    name: 'length',
                    type: 'float',
                    description: 'Length, in inches.',
                  },
                  {
                    name: 'weight',
                    type: 'float',
                    description: 'Weight, in ounces.',
                  },
                  {
                    name: 'width',
                    type: 'float',
                    description: 'Width, in inches.',
                  },
                ],
              },
              {
                name: 'shippable',
                type: 'boolean',
                description:
                  'Whether this product is shipped (i.e., physical goods).',
                nullable: true,
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about a product which will appear on your customer's statements. In the case that multiple products are billed at once, the first statement descriptor will be used. Only used for subscription payments.",
                nullable: true,
              },
              {
                name: 'unit_label',
                type: 'string',
                description:
                  "A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
                nullable: true,
              },
              {
                name: 'updated',
                type: 'timestamp',
                description:
                  'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'A URL of a publicly-accessible webpage for this product.',
                nullable: true,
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
            title: 'THE PRODUCT OBJECT',
            code: '{\n  "id": "prod_z_r3CvnB12vYj7exHh",\n  "object": "product",\n  "active": true,\n  "created": 1778510761,\n  "default_price": null,\n  "description": null,\n  "images": [],\n  "marketing_features": [],\n  "livemode": false,\n  "metadata": {},\n  "name": "Pro Plan",\n  "package_dimensions": null,\n  "shippable": null,\n  "statement_descriptor": null,\n  "tax_code": null,\n  "unit_label": null,\n  "updated": 1778510761,\n  "url": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a product',
    description: 'Creates a new product object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/create',
    endpoints: [{ method: 'POST', path: '/v1/products' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'name',
                type: 'string',
                description:
                  "The product's name, meant to be displayable to the customer.",
                required: true,
              },
              {
                name: 'active',
                type: 'boolean',
                description:
                  'Whether the product is currently available for purchase. Defaults to <code>true</code>.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
                nullable: true,
              },
              {
                name: 'id',
                type: 'string',
                description:
                  'An identifier is randomly generated by default. You can override it, but the ID must be unique across all products in your account.',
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
                name: 'tax_code',
                type: 'string',
                description: 'A tax code ID.',
                nullable: true,
              },
              {
                name: 'tax_details',
                type: 'object',
                description:
                  'Tax details for this product, including the tax code and an optional performance location.',
                children: [
                  {
                    name: 'performance_locations',
                    type: 'string',
                    description:
                      'A tax location ID. Depending on the tax code, this is required, optional, or not supported.',
                  },
                  {
                    name: 'tax_code',
                    type: 'string',
                    description: 'A tax code ID.',
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'default_price_data',
                type: 'object',
                description:
                  'Data used to generate a new Price object. This Price will be set as the default price for this product.',
                children: [
                  {
                    name: 'currency',
                    type: 'string',
                    description:
                      'ISO currency code, in lowercase. Should always be <code>usdc</code>.',
                    required: true,
                  },
                  {
                    name: 'currency_options',
                    type: 'object',
                    description:
                      'Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.',
                    children: [
                      {
                        name: 'custom_unit_amount',
                        type: 'object',
                        description:
                          'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
                        children: [
                          {
                            name: 'enabled',
                            type: 'boolean',
                            description:
                              'Whether the custom unit amount is enabled.',
                          },
                          {
                            name: 'maximum',
                            type: 'integer',
                            description:
                              'The maximum unit amount the customer can specify for this item.',
                            required: true,
                          },
                          {
                            name: 'minimum',
                            type: 'integer',
                            description:
                              'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
                            required: true,
                          },
                          {
                            name: 'preset',
                            type: 'integer',
                            description:
                              'The starting unit amount which can be updated by the customer.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'tax_behavior',
                        type: 'enum',
                        description:
                          'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                        enumValues: ['exclusive', 'inclusive', 'unspecified'],
                      },
                      {
                        name: 'tiers',
                        type: 'array of objects',
                        description:
                          'Each element represents a pricing tier. This parameter requires <code>billing_scheme</code> to be set to <code>tiered</code>.',
                        children: [
                          {
                            name: 'flat_amount',
                            type: 'integer',
                            description: 'Price for the entire tier.',
                            required: true,
                          },
                          {
                            name: 'flat_amount_decimal',
                            type: 'string',
                            description:
                              'Same as <code>flat_amount</code>, but contains a decimal value with at most 12 decimal places.',
                          },
                          {
                            name: 'unit_amount',
                            type: 'integer',
                            description:
                              'Per unit price for units relevant to the tier.',
                          },
                          {
                            name: 'unit_amount_decimal',
                            type: 'string',
                            description:
                              'Same as <code>unit_amount</code>, but contains a decimal value with at most 12 decimal places.',
                          },
                          {
                            name: 'up_to',
                            type: 'integer',
                            description:
                              'Up to and including to this quantity will be contained in the tier.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'unit_amount',
                        type: 'integer',
                        description:
                          'The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if <code>billing_scheme=per_unit</code>.',
                      },
                      {
                        name: 'unit_amount_decimal',
                        type: 'string',
                        description:
                          'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if <code>billing_scheme=per_unit</code>.',
                      },
                    ],
                  },
                  {
                    name: 'custom_unit_amount',
                    type: 'object',
                    description:
                      'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Whether the custom unit amount is enabled.',
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum unit amount the customer can specify for this item.',
                        required: true,
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
                        required: true,
                      },
                      {
                        name: 'preset',
                        type: 'integer',
                        description:
                          'The starting unit amount which can be updated by the customer.',
                        required: true,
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
                    name: 'product',
                    type: 'string',
                    description:
                      'The ID of the product this price is associated with.',
                  },
                  {
                    name: 'recurring',
                    type: 'object',
                    description:
                      'The recurring components of a price such as <code>interval</code> and <code>usage_type</code>.',
                    children: [
                      {
                        name: 'interval',
                        type: 'enum',
                        description:
                          'The frequency at which a subscription is billed. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code> or <code>year</code>.',
                        required: true,
                        enumValues: [
                          {
                            value: 'hour',
                            description: '<strong>Zoneless extension:</strong>',
                          },
                          'day',
                          'week',
                          'month',
                          'year',
                        ],
                      },
                      {
                        name: 'interval_count',
                        type: 'integer',
                        description:
                          'The number of intervals (specified in the <code>interval</code> attribute) between subscription billings. For example, <code>interval=month</code> and <code>interval_count=3</code> bills every 3 months.',
                      },
                      {
                        name: 'meter',
                        type: 'string',
                        description:
                          'The meter tracking the usage of a metered price.',
                      },
                      {
                        name: 'trial_period_days',
                        type: 'integer',
                        description:
                          'The number of trial days before the customer is charged for the first time.',
                      },
                      {
                        name: 'usage_type',
                        type: 'enum',
                        description:
                          'Configures how the quantity per period should be determined. <code>licensed</code> automatically bills the quantity set when adding it to a subscription. <code>metered</code> aggregates the total usage based on usage records. Defaults to <code>licensed</code>.',
                        enumValues: ['metered', 'licensed'],
                      },
                    ],
                  },
                  {
                    name: 'tax_behavior',
                    type: 'enum',
                    description:
                      'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                    enumValues: ['exclusive', 'inclusive', 'unspecified'],
                  },
                  {
                    name: 'unit_amount',
                    type: 'integer',
                    description:
                      'The unit amount in the smallest currency unit to be charged, represented as a whole integer.',
                    required: true,
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places.',
                  },
                ],
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'identifiers',
                type: 'object',
                description: 'Standard identifiers for this product.',
                children: [
                  {
                    name: 'ean',
                    type: 'string',
                    description: 'European Article Number (EAN).',
                  },
                  {
                    name: 'gtin',
                    type: 'string',
                    description: 'Global Trade Item Number (GTIN).',
                  },
                  {
                    name: 'isbn',
                    type: 'string',
                    description: 'International Standard Book Number (ISBN).',
                  },
                  {
                    name: 'jan',
                    type: 'string',
                    description: 'Japanese Article Number (JAN).',
                  },
                  {
                    name: 'mpn',
                    type: 'string',
                    description: 'Manufacturer Part Number (MPN).',
                  },
                  {
                    name: 'nsn',
                    type: 'string',
                    description: 'National Stock Number (NSN).',
                  },
                  {
                    name: 'upc',
                    type: 'string',
                    description: 'Universal Product Code (UPC).',
                  },
                ],
              },
              {
                name: 'images',
                type: 'array of strings',
                description:
                  'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
                nullable: true,
              },
              {
                name: 'marketing_features',
                type: 'array of objects',
                description:
                  'A list of up to 15 marketing features for this product. These are displayed in pricing tables.',
                nullable: true,
                children: [
                  {
                    name: 'name',
                    type: 'string',
                    description:
                      'The marketing feature name. Up to 80 characters long.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'package_dimensions',
                type: 'object',
                description:
                  'The dimensions of this product for shipping purposes.',
                nullable: true,
                children: [
                  {
                    name: 'height',
                    type: 'float',
                    description: 'Height, in inches.',
                    required: true,
                  },
                  {
                    name: 'length',
                    type: 'float',
                    description: 'Length, in inches.',
                    required: true,
                  },
                  {
                    name: 'weight',
                    type: 'float',
                    description: 'Weight, in ounces.',
                    required: true,
                  },
                  {
                    name: 'width',
                    type: 'float',
                    description: 'Width, in inches.',
                    required: true,
                  },
                ],
              },
              {
                name: 'shippable',
                type: 'boolean',
                description:
                  'Whether this product is shipped (i.e., physical goods).',
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about a product which will appear on your customer's statements. If multiple products are billed at once, the first statement descriptor is used. Only used for subscription payments.",
                nullable: true,
              },
              {
                name: 'unit_label',
                type: 'string',
                description:
                  "A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal.",
                nullable: true,
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'A URL of a publicly-accessible webpage for this product.',
                nullable: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Product</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/products' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/products \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "name": "Pro Plan"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst product = await zoneless.products.create({\n  name: 'Pro Plan',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nproduct = client.v1.products.create({"name": "Pro Plan"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$product = $zoneless->products->create(['name' => 'Pro Plan']);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "prod_z_r3CvnB12vYj7exHh",\n  "object": "product",\n  "active": true,\n  "created": 1778510761,\n  "default_price": null,\n  "description": null,\n  "images": [],\n  "marketing_features": [],\n  "livemode": false,\n  "metadata": {},\n  "name": "Pro Plan",\n  "package_dimensions": null,\n  "shippable": null,\n  "statement_descriptor": null,\n  "tax_code": null,\n  "unit_label": null,\n  "updated": 1778510761,\n  "url": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a product',
    description:
      'Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/update',
    endpoints: [{ method: 'POST', path: '/v1/products/:id' }],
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
                  'Whether the product is currently available for purchase.',
              },
              {
                name: 'default_price',
                type: 'string',
                description:
                  'The ID of the Price object that is the default price for this product.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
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
                name: 'name',
                type: 'string',
                description:
                  "The product's name, meant to be displayable to the customer.",
              },
              {
                name: 'tax_code',
                type: 'string',
                description: 'A tax code ID.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'images',
                type: 'array of strings',
                description:
                  'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
                nullable: true,
              },
              {
                name: 'marketing_features',
                type: 'array of objects',
                description:
                  'A list of up to 15 marketing features for this product. These are displayed in pricing tables.',
                nullable: true,
                children: [
                  {
                    name: 'name',
                    type: 'string',
                    description:
                      'The marketing feature name. Up to 80 characters long.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'package_dimensions',
                type: 'object',
                description:
                  'The dimensions of this product for shipping purposes.',
                nullable: true,
                children: [
                  {
                    name: 'height',
                    type: 'float',
                    description: 'Height, in inches.',
                    required: true,
                  },
                  {
                    name: 'length',
                    type: 'float',
                    description: 'Length, in inches.',
                    required: true,
                  },
                  {
                    name: 'weight',
                    type: 'float',
                    description: 'Weight, in ounces.',
                    required: true,
                  },
                  {
                    name: 'width',
                    type: 'float',
                    description: 'Width, in inches.',
                    required: true,
                  },
                ],
              },
              {
                name: 'shippable',
                type: 'boolean',
                description:
                  'Whether this product is shipped (i.e., physical goods).',
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about a product which will appear on your customer's statements. If multiple products are billed at once, the first statement descriptor is used. Only used for subscription payments.",
                nullable: true,
              },
              {
                name: 'unit_label',
                type: 'string',
                description:
                  "A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal.",
                nullable: true,
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'A URL of a publicly-accessible webpage for this product.',
                nullable: true,
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Product</code> object if the update succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/products/:id' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/products/prod_z_r3CvnB12vYj7exHh \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "name": "Pro Plan"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst product = await zoneless.products.update(\n  'prod_z_r3CvnB12vYj7exHh',\n  {\n    name: 'Pro Plan',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nproduct = client.v1.products.update("prod_z_r3CvnB12vYj7exHh", {"name": "Pro Plan"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$product = $zoneless->products->update(\n  'prod_z_r3CvnB12vYj7exHh',\n  ['name' => 'Pro Plan']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "prod_z_r3CvnB12vYj7exHh",\n  "object": "product",\n  "active": true,\n  "created": 1778510761,\n  "default_price": null,\n  "description": null,\n  "images": [],\n  "marketing_features": [],\n  "livemode": false,\n  "metadata": {},\n  "name": "Pro Plan",\n  "package_dimensions": null,\n  "shippable": null,\n  "statement_descriptor": null,\n  "tax_code": null,\n  "unit_label": null,\n  "updated": 1778510761,\n  "url": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a product',
    description:
      'Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list.',
    stripeDocsUrl: 'https://docs.stripe.com/api/products/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/products/:id' }],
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
            text: 'Returns a <code>Product</code> object if you provide a valid identifier. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/products/:id' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/products/prod_z_r3CvnB12vYj7exHh \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst product = await zoneless.products.retrieve('prod_z_r3CvnB12vYj7exHh');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nproduct = client.v1.products.retrieve("prod_z_r3CvnB12vYj7exHh")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$product = $zoneless->products->retrieve('prod_z_r3CvnB12vYj7exHh');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "prod_z_r3CvnB12vYj7exHh",\n  "object": "product",\n  "active": true,\n  "created": 1778510761,\n  "default_price": null,\n  "description": null,\n  "images": [],\n  "marketing_features": [],\n  "livemode": false,\n  "metadata": {},\n  "name": "Pro Plan",\n  "package_dimensions": null,\n  "shippable": null,\n  "statement_descriptor": null,\n  "tax_code": null,\n  "unit_label": null,\n  "updated": 1778510761,\n  "url": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all products',
    description:
      'Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/products' }],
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
                  'Only return products that are active or inactive (for example, pass <code>false</code> to list all inactive products).',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'object',
                description:
                  'Only return products that were created during the given date interval.',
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
                name: 'ids',
                type: 'array of strings',
                description:
                  'Only return products with the given IDs. Cannot be used with <code>starting_after</code> or <code>ending_before</code>.',
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
              {
                name: 'shippable',
                type: 'boolean',
                description:
                  'Only return products that can be shipped (i.e., physical, not digital products).',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'url',
                type: 'string',
                description: 'Only return products with the given URL.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> products. If no more products are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/products' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/products?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst products = await zoneless.products.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nproducts = client.v1.products.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$products = $zoneless->products->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/products",\n  "has_more": false,\n  "data": [\n    {\n      "id": "prod_z_r3CvnB12vYj7exHh",\n      "object": "product",\n      "active": true,\n      "created": 1778510761,\n      "default_price": null,\n      "description": null,\n      "images": [],\n      "marketing_features": [],\n      "livemode": false,\n      "metadata": {},\n      "name": "Pro Plan",\n      "package_dimensions": null,\n      "shippable": null,\n      "statement_descriptor": null,\n      "tax_code": null,\n      "unit_label": null,\n      "updated": 1778510761,\n      "url": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a product',
    description: 'Deletes an existing product.',
    endpoints: [{ method: 'DELETE', path: '/v1/products/:id' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the deleted <code>Product</code> object with a <code>deleted</code> property set to <code>true</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'DELETE', path: '/v1/products/:id' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/products/prod_z_r3CvnB12vYj7exHh \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.products.del('prod_z_r3CvnB12vYj7exHh');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.products.delete("prod_z_r3CvnB12vYj7exHh")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->products->delete('prod_z_r3CvnB12vYj7exHh');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "prod_z_r3CvnB12vYj7exHh",\n  "object": "product",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
