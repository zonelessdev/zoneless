// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PRICES_SUBSECTION: DocSubSection = {
  id: 'prices',
  title: 'Prices',
  children: [
    { id: 'object', title: 'The Price object' },
    { id: 'create', title: 'Create a price' },
    { id: 'update', title: 'Update a price' },
    { id: 'retrieve', title: 'Retrieve a price' },
    { id: 'list', title: 'List all prices' },
  ],
};

export const PRICES_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Price object',
    description:
      'Prices define the unit cost, currency, and (optional) billing cycle for both recurring and one-time purchases of products. Products help you track inventory or provisioning, and prices help you track payment terms. Different physical goods or levels of service should be represented by products, and pricing options should be represented by prices. This approach lets you change prices without having to change your provisioning scheme. For example, you might have a single "Pro pass" product that has prices for $10 USDC/month, $100 USDC/year, and $9 USDC once-off.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/prices',
        pageId: 'create',
        title: 'Create a price',
      },
      {
        method: 'POST',
        path: '/v1/prices/:price',
        pageId: 'update',
        title: 'Update a price',
      },
      {
        method: 'GET',
        path: '/v1/prices/:price',
        pageId: 'retrieve',
        title: 'Retrieve a price',
      },
      {
        method: 'GET',
        path: '/v1/prices',
        pageId: 'list',
        title: 'List all prices',
      },
    ],
    events: [
      {
        name: 'price.created',
        type: 'event',
        description: 'Occurs whenever a price is created.',
      },
      {
        name: 'price.updated',
        type: 'event',
        description: 'Occurs whenever a price is updated.',
      },
      {
        name: 'price.deleted',
        type: 'event',
        description: 'Occurs whenever a price is deleted.',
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
                description: 'Unique identifier for the object.',
              },
              {
                name: 'active',
                type: 'boolean',
                description: 'Whether the price can be used for new purchases.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'ISO currency code, in lowercase. Should always be <code>usdc</code>.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'nickname',
                type: 'string',
                description:
                  'A brief description of the price, hidden from customers.',
                nullable: true,
              },
              {
                name: 'product',
                type: 'string',
                description:
                  'The ID of the product this price is associated with.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'recurring',
                type: 'object',
                description:
                  'The recurring components of a price such as interval and usage_type.',
                nullable: true,
                children: [
                  {
                    name: 'interval',
                    type: 'enum',
                    description:
                      'The frequency at which a subscription is billed. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code> or <code>year</code>.',
                    enumValues: [
                      {
                        value: 'hour',
                        description:
                          '<strong>Zoneless extension:</strong> Billed hourly, for subscription periods on Solana.',
                      },
                      { value: 'day', description: 'Billed daily.' },
                      { value: 'week', description: 'Billed weekly.' },
                      { value: 'month', description: 'Billed monthly.' },
                      { value: 'year', description: 'Billed yearly.' },
                    ],
                  },
                  {
                    name: 'interval_count',
                    type: 'integer',
                    description:
                      'The number of intervals (specified in the <code>interval</code> attribute) between subscription billings. For example, <code>interval=month</code> and <code>interval_count=3</code> bills every 3 months.',
                  },
                  {
                    name: 'trial_period_days',
                    type: 'integer',
                    description:
                      'The number of trial days before the customer is charged for the first time.',
                    nullable: true,
                  },
                  {
                    name: 'usage_type',
                    type: 'enum',
                    description:
                      'Configures how the quantity per period should be determined. Can be either <code>metered</code> or <code>licensed</code>. <code>licensed</code> automatically bills the quantity set when adding it to a subscription. <code>metered</code> aggregates the total usage based on usage records. Defaults to <code>licensed</code>.',
                    enumValues: [
                      {
                        value: 'metered',
                        description: 'Usage is aggregated from usage records.',
                      },
                      {
                        value: 'licensed',
                        description:
                          'Bills the configured quantity automatically.',
                      },
                    ],
                  },
                  {
                    name: 'meter',
                    type: 'string',
                    description:
                      'The meter tracking the usage of a metered price',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'tax_behavior',
                type: 'enum',
                description:
                  'Only required if a default tax behavior was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                nullable: true,
                enumValues: [
                  {
                    value: 'exclusive',
                    description: 'Tax is added on top of the price.',
                  },
                  {
                    value: 'inclusive',
                    description: 'Tax is included in the price.',
                  },
                  {
                    value: 'unspecified',
                    description: 'No explicit tax behavior is set.',
                  },
                ],
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'One of <code>one_time</code> or <code>recurring</code> depending on whether the price is for a one-time purchase or a recurring (subscription) purchase.',
                enumValues: [
                  {
                    value: 'one_time',
                    description: 'A one-time purchase price.',
                  },
                  {
                    value: 'recurring',
                    description: 'A subscription (recurring) price.',
                  },
                ],
              },
              {
                name: 'unit_amount',
                type: 'integer',
                description:
                  'The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if billing_scheme=per_unit.',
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
                name: 'billing_scheme',
                type: 'enum',
                description:
                  'Describes how to compute the price per period. Either <code>per_unit</code> or <code>tiered</code>. <code>per_unit</code> indicates that the fixed amount (specified in <code>unit_amount</code> or <code>unit_amount_decimal</code>) will be charged per unit in <code>quantity</code> (for prices with <code>usage_type=licensed</code>), or per unit of total usage (for prices with <code>usage_type=metered</code>). <code>tiered</code> indicates that the unit pricing will be computed using a tiering strategy as defined using the <code>tiers</code> and <code>tiers_mode</code> attributes.',
                enumValues: [
                  {
                    value: 'per_unit',
                    description: 'A fixed amount is charged per unit.',
                  },
                  {
                    value: 'tiered',
                    description: 'Pricing is computed using configured tiers.',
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
                name: 'currency_options',
                type: 'object',
                description:
                  'Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.',
                nullable: true,
                children: [
                  {
                    name: 'custom_unit_amount',
                    type: 'object',
                    description:
                      'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
                    nullable: true,
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          '<strong>Zoneless extension:</strong> Whether the custom unit amount is enabled.',
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum unit amount the customer can specify for this item.',
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
                      },
                      {
                        name: 'preset',
                        type: 'integer',
                        description:
                          'The starting unit amount which can be updated by the customer.',
                      },
                    ],
                  },
                  {
                    name: 'tax_behavior',
                    type: 'enum',
                    description:
                      'Only required if a default tax behavior was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of inclusive, exclusive, or unspecified. Once specified as either inclusive or exclusive, it cannot be changed.',
                    nullable: true,
                    enumValues: ['exclusive', 'inclusive', 'unspecified'],
                  },
                  {
                    name: 'tiers',
                    type: 'array of objects',
                    description:
                      'Each element represents a pricing tier. This parameter requires billing_scheme to be set to tiered. See also the documentation for billing_scheme.',
                    nullable: true,
                    children: [
                      {
                        name: 'flat_amount',
                        type: 'integer',
                        description: 'Price for the entire tier.',
                        nullable: true,
                      },
                      {
                        name: 'flat_amount_decimal',
                        type: 'string',
                        description:
                          'Same as flat_amount, but contains a decimal value with at most 12 decimal places.',
                        nullable: true,
                      },
                      {
                        name: 'unit_amount',
                        type: 'integer',
                        description:
                          'Per unit price for units relevant to the tier.',
                        nullable: true,
                      },
                      {
                        name: 'unit_amount_decimal',
                        type: 'string',
                        description:
                          'Same as unit_amount, but contains a decimal value with at most 12 decimal places.',
                        nullable: true,
                      },
                      {
                        name: 'up_to',
                        type: 'integer',
                        description:
                          'Up to and including to this quantity will be contained in the tier.',
                      },
                    ],
                  },
                  {
                    name: 'unit_amount',
                    type: 'integer',
                    description:
                      'The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if billing_scheme=per_unit.',
                    nullable: true,
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if billing_scheme=per_unit.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'custom_unit_amount',
                type: 'object',
                description:
                  'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      '<strong>Zoneless extension:</strong> Whether the custom unit amount is enabled.',
                  },
                  {
                    name: 'maximum',
                    type: 'integer',
                    description:
                      'The maximum unit amount the customer can specify for this item.',
                  },
                  {
                    name: 'minimum',
                    type: 'integer',
                    description:
                      'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
                  },
                  {
                    name: 'preset',
                    type: 'integer',
                    description:
                      'The starting unit amount which can be updated by the customer.',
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
                name: 'lookup_key',
                type: 'string',
                description:
                  'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.',
                nullable: true,
              },
              {
                name: 'tiers',
                type: 'array of objects',
                description:
                  'Each element represents a pricing tier. This parameter requires billing_scheme to be set to tiered. See also the documentation for billing_scheme.',
                nullable: true,
                children: [
                  {
                    name: 'flat_amount',
                    type: 'integer',
                    description: 'Price for the entire tier.',
                    nullable: true,
                  },
                  {
                    name: 'flat_amount_decimal',
                    type: 'string',
                    description:
                      'Same as flat_amount, but contains a decimal value with at most 12 decimal places.',
                    nullable: true,
                  },
                  {
                    name: 'unit_amount',
                    type: 'integer',
                    description:
                      'Per unit price for units relevant to the tier.',
                    nullable: true,
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'Same as unit_amount, but contains a decimal value with at most 12 decimal places.',
                    nullable: true,
                  },
                  {
                    name: 'up_to',
                    type: 'integer',
                    description:
                      'Up to and including to this quantity will be contained in the tier.',
                  },
                ],
              },
              {
                name: 'tiers_mode',
                type: 'enum',
                description:
                  'Defines if the tiering price should be <code>graduated</code> or <code>volume</code> based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.',
                nullable: true,
                enumValues: [
                  {
                    value: 'graduated',
                    description:
                      'Pricing changes progressively as quantity increases.',
                  },
                  {
                    value: 'volume',
                    description:
                      'One unit price is applied based on the maximum quantity tier reached.',
                  },
                ],
              },
              {
                name: 'transform_quantity',
                type: 'object',
                description:
                  'Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with tiers.',
                nullable: true,
                children: [
                  {
                    name: 'divide_by',
                    type: 'integer',
                    description: 'Divide usage by this number.',
                  },
                  {
                    name: 'round',
                    type: 'enum',
                    description:
                      'After division, either round the result <code>up</code> or <code>down</code>',
                    enumValues: [
                      { value: 'up', description: 'Round up after division.' },
                      {
                        value: 'down',
                        description: 'Round down after division.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'unit_amount_decimal',
                type: 'string',
                description:
                  'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if billing_scheme=per_unit.',
                nullable: true,
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
              },
              {
                name: 'subscription_plan_pda',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Solana subscriptions program plan PDA for this recurring price. Set by the API when the on-chain plan is created; not customer-editable. Null for one-time prices or before plan creation succeeds.',
                nullable: true,
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE PRICE OBJECT',
            code: '{\n  "id": "price_z_yXmLn04Bpw9Wbjx2",\n  "object": "price",\n  "active": true,\n  "billing_scheme": "per_unit",\n  "created": 1778605292,\n  "currency": "usdc",\n  "custom_unit_amount": null,\n  "livemode": false,\n  "lookup_key": null,\n  "metadata": {},\n  "nickname": "Pro Plan Price",\n  "product": "prod_z_oJaYlHpf6YmRzCMm",\n  "recurring": {\n    "interval": "month",\n    "interval_count": 1,\n    "meter": null,\n    "trial_period_days": null,\n    "usage_type": "licensed"\n  },\n  "tax_behavior": "unspecified",\n  "tiers_mode": null,\n  "transform_quantity": null,\n  "type": "recurring",\n  "unit_amount": 1000,\n  "unit_amount_decimal": "1000",\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_plan_pda": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a price',
    description: 'Creates a new price for an existing product.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/create',
    endpoints: [{ method: 'POST', path: '/v1/prices' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'currency',
                type: 'string',
                description:
                  'ISO currency code, in lowercase. Should always be <code>usdc</code>.',
                required: true,
              },
              {
                name: 'active',
                type: 'boolean',
                description: 'Whether the price can be used for new purchases.',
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
                name: 'nickname',
                type: 'string',
                description:
                  'A brief description of the price, hidden from customers.',
                nullable: true,
              },
              {
                name: 'product',
                type: 'string',
                description:
                  'The ID of the product this price is associated with.',
                required: true,
                requiredText: 'Required unless product_data is provided',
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
                  'The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if <code>billing_scheme=per_unit</code>.',
                required: true,
              },
            ],
            moreAttributes: [
              {
                name: 'billing_scheme',
                type: 'enum',
                description:
                  'Describes how to compute the price per period. <code>per_unit</code> charges the fixed amount in <code>unit_amount</code> or <code>unit_amount_decimal</code> per unit of <code>quantity</code> (for <code>usage_type=licensed</code>) or per unit of total usage (for <code>usage_type=metered</code>). <code>tiered</code> computes the unit pricing with a tiering strategy defined by <code>tiers</code> and <code>tiers_mode</code>.',
                enumValues: ['per_unit', 'tiered'],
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
                    description: 'Whether the custom unit amount is enabled.',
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
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'lookup_key',
                type: 'string',
                description:
                  'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.',
                nullable: true,
              },
              {
                name: 'product_data',
                type: 'object',
                description:
                  'These fields can be used to create a new product that this price will belong to.',
                required: true,
                requiredText: 'Required unless product is provided',
                children: [
                  {
                    name: 'active',
                    type: 'boolean',
                    description:
                      'Whether the product is currently available for purchase. Defaults to <code>true</code>.',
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
                    required: true,
                  },
                  {
                    name: 'statement_descriptor',
                    type: 'string',
                    description:
                      "An arbitrary string to appear on your customer's statements.",
                  },
                  {
                    name: 'tax_code',
                    type: 'string',
                    description: 'A tax code ID.',
                  },
                  {
                    name: 'tax_details',
                    type: 'object',
                    description:
                      'Tax details for this product, including the tax code and an optional performance location.',
                    children: [
                      {
                        name: 'performance_location',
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
                  {
                    name: 'unit_label',
                    type: 'string',
                    description:
                      "A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal. The maximum length is 12 characters.",
                  },
                ],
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
                name: 'tiers_mode',
                type: 'enum',
                description:
                  'Defines if the tiering price should be <code>graduated</code> or <code>volume</code> based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.',
                enumValues: ['graduated', 'volume'],
              },
              {
                name: 'transfer_lookup_key',
                type: 'boolean',
                description:
                  'If set to true, atomically removes the lookup key from the existing price and assigns it to this price.',
              },
              {
                name: 'transform_quantity',
                type: 'object',
                description:
                  'Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with <code>tiers</code>.',
                children: [
                  {
                    name: 'divide_by',
                    type: 'integer',
                    description: 'Divide usage by this number.',
                    required: true,
                  },
                  {
                    name: 'round',
                    type: 'enum',
                    description:
                      'After division, either round the result <code>up</code> or <code>down</code>.',
                    required: true,
                    enumValues: ['up', 'down'],
                  },
                ],
              },
              {
                name: 'unit_amount_decimal',
                type: 'string',
                description:
                  'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if <code>billing_scheme=per_unit</code>.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>Price</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/prices' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/prices \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "currency": "usdc",\n    "unit_amount": 1000,\n    "recurring": {\n      "interval": "month"\n    },\n    "product_data": {\n      "name": "Pro Plan Price"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst price = await zoneless.prices.create({\n  currency: 'usdc',\n  unit_amount: 1000,\n  recurring: {\n    interval: 'month',\n  },\n  product_data: {\n    name: 'Pro Plan Price',\n  },\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nprice = client.v1.prices.create({\n  "currency": "usdc",\n  "unit_amount": 1000,\n  "recurring": {"interval": "month"},\n  "product_data": {"name": "Pro Plan Price"},\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$price = $zoneless->prices->create([\n  'currency' => 'usdc',\n  'unit_amount' => 1000,\n  'recurring' => ['interval' => 'month'],\n  'product_data' => ['name' => 'Pro Plan Price'],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "price_z_yXmLn04Bpw9Wbjx2",\n  "object": "price",\n  "active": true,\n  "billing_scheme": "per_unit",\n  "created": 1778605292,\n  "currency": "usdc",\n  "custom_unit_amount": null,\n  "livemode": false,\n  "lookup_key": null,\n  "metadata": {},\n  "nickname": "Pro Plan Price",\n  "product": "prod_z_oJaYlHpf6YmRzCMm",\n  "recurring": {\n    "interval": "month",\n    "interval_count": 1,\n    "meter": null,\n    "trial_period_days": null,\n    "usage_type": "licensed"\n  },\n  "tax_behavior": "unspecified",\n  "tiers_mode": null,\n  "transform_quantity": null,\n  "type": "recurring",\n  "unit_amount": 1000,\n  "unit_amount_decimal": "1000",\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_plan_pda": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a price',
    description:
      'Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/update',
    endpoints: [{ method: 'POST', path: '/v1/prices/:price' }],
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
                description: 'Whether the price can be used for new purchases.',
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
                name: 'nickname',
                type: 'string',
                description:
                  'A brief description of the price, hidden from customers.',
                nullable: true,
              },
              {
                name: 'tax_behavior',
                type: 'enum',
                description:
                  'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                enumValues: ['exclusive', 'inclusive', 'unspecified'],
              },
            ],
            moreAttributes: [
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
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'lookup_key',
                type: 'string',
                description:
                  'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.',
                nullable: true,
              },
              {
                name: 'transfer_lookup_key',
                type: 'boolean',
                description:
                  'If set to true, atomically removes the lookup key from the existing price and assigns it to this price.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Price</code> object if the update succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/prices/:price' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/prices/price_z_yXmLn04Bpw9Wbjx2 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "1234"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst price = await zoneless.prices.update(\n  'price_z_yXmLn04Bpw9Wbjx2',\n  {\n    metadata: {\n      order_id: '1234',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nprice = client.v1.prices.update(\n  "price_z_yXmLn04Bpw9Wbjx2",\n  {"metadata": {"order_id": "1234"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$price = $zoneless->prices->update(\n  'price_z_yXmLn04Bpw9Wbjx2',\n  ['metadata' => ['order_id' => '1234']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "price_z_yXmLn04Bpw9Wbjx2",\n  "object": "price",\n  "active": true,\n  "billing_scheme": "per_unit",\n  "created": 1778605292,\n  "currency": "usdc",\n  "custom_unit_amount": null,\n  "livemode": false,\n  "lookup_key": null,\n  "metadata": {},\n  "nickname": "Pro Plan Price",\n  "product": "prod_z_oJaYlHpf6YmRzCMm",\n  "recurring": {\n    "interval": "month",\n    "interval_count": 1,\n    "meter": null,\n    "trial_period_days": null,\n    "usage_type": "licensed"\n  },\n  "tax_behavior": "unspecified",\n  "tiers_mode": null,\n  "transform_quantity": null,\n  "type": "recurring",\n  "unit_amount": 1000,\n  "unit_amount_decimal": "1000",\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_plan_pda": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a price',
    description: 'Retrieves the price with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/prices/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/prices/:price' }],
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
            text: 'Returns a <code>Price</code> object if you provide a valid identifier. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/prices/:price' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/prices/price_z_yXmLn04Bpw9Wbjx2 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst price = await zoneless.prices.retrieve('price_z_yXmLn04Bpw9Wbjx2');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nprice = client.v1.prices.retrieve("price_z_yXmLn04Bpw9Wbjx2")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$price = $zoneless->prices->retrieve('price_z_yXmLn04Bpw9Wbjx2');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "price_z_yXmLn04Bpw9Wbjx2",\n  "object": "price",\n  "active": true,\n  "billing_scheme": "per_unit",\n  "created": 1778605292,\n  "currency": "usdc",\n  "custom_unit_amount": null,\n  "livemode": false,\n  "lookup_key": null,\n  "metadata": {},\n  "nickname": "Pro Plan Price",\n  "product": "prod_z_oJaYlHpf6YmRzCMm",\n  "recurring": {\n    "interval": "month",\n    "interval_count": 1,\n    "meter": null,\n    "trial_period_days": null,\n    "usage_type": "licensed"\n  },\n  "tax_behavior": "unspecified",\n  "tiers_mode": null,\n  "transform_quantity": null,\n  "type": "recurring",\n  "unit_amount": 1000,\n  "unit_amount_decimal": "1000",\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_plan_pda": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all prices',
    description:
      'Returns a list of your prices. The prices are returned sorted by creation date, with the most recently created prices appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/prices' }],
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
                  'Only return prices that are active or inactive (for example, pass <code>false</code> to list all inactive prices).',
              },
              {
                name: 'currency',
                type: 'string',
                description: 'Only return prices for the given currency.',
              },
              {
                name: 'product',
                type: 'string',
                description: 'Only return prices for the given product.',
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'Only return prices of type <code>recurring</code> or <code>one_time</code>.',
                enumValues: ['one_time', 'recurring'],
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return prices that were created during the given date interval.',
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
                name: 'lookup_keys',
                type: 'array of strings',
                description:
                  'Only return the prices with these lookup keys, if any exist. You can specify up to 10 lookup keys.',
              },
              {
                name: 'recurring',
                type: 'object',
                description: 'Only return prices with these recurring fields.',
                children: [
                  {
                    name: 'interval',
                    type: 'enum',
                    description:
                      'Filter by billing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code> or <code>year</code>.',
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
                    name: 'meter',
                    type: 'string',
                    description: "Filter by the price's meter.",
                  },
                  {
                    name: 'usage_type',
                    type: 'enum',
                    description:
                      'Filter by the usage type for this price. Can be either <code>metered</code> or <code>licensed</code>.',
                    enumValues: ['metered', 'licensed'],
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> prices. If no more prices are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/prices' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/prices?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst prices = await zoneless.prices.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nprices = client.v1.prices.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$prices = $zoneless->prices->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/prices",\n  "has_more": false,\n  "data": [\n    {\n      "id": "price_z_yXmLn04Bpw9Wbjx2",\n      "object": "price",\n      "active": true,\n      "billing_scheme": "per_unit",\n      "created": 1778605292,\n      "currency": "usdc",\n      "custom_unit_amount": null,\n      "livemode": false,\n      "lookup_key": null,\n      "metadata": {},\n      "nickname": "Pro Plan Price",\n      "product": "prod_z_oJaYlHpf6YmRzCMm",\n      "recurring": {\n        "interval": "month",\n        "interval_count": 1,\n        "meter": null,\n        "trial_period_days": null,\n        "usage_type": "licensed"\n      },\n      "tax_behavior": "unspecified",\n      "tiers_mode": null,\n      "transform_quantity": null,\n      "type": "recurring",\n      "unit_amount": 1000,\n      "unit_amount_decimal": "1000",\n      "platform_account": "acct_z_Platform123abc",\n      "subscription_plan_pda": null\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
