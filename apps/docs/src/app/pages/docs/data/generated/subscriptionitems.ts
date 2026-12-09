// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const SUBSCRIPTIONITEMS_SUBSECTION: DocSubSection = {
  id: 'subscriptionitems',
  title: 'Subscription Items',
  children: [
    { id: 'object', title: 'The Subscription Item object' },
    { id: 'create', title: 'Create a subscription item' },
    { id: 'update', title: 'Update a subscription item' },
    { id: 'retrieve', title: 'Retrieve a subscription item' },
    { id: 'list', title: 'List all subscription items' },
    { id: 'delete', title: 'Delete a subscription item' },
  ],
};

export const SUBSCRIPTIONITEMS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Subscription Item object',
    description:
      'Subscription items let a subscription hold more than one price. Each item pairs a price with a quantity, and the subscription bills for all of its items on the same cycle. Items are also added and changed through the <code>items</code> parameter when you create or update a subscription.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/subscription_items',
        pageId: 'create',
        title: 'Create a subscription item',
      },
      {
        method: 'POST',
        path: '/v1/subscription_items/:item',
        pageId: 'update',
        title: 'Update a subscription item',
      },
      {
        method: 'GET',
        path: '/v1/subscription_items/:item',
        pageId: 'retrieve',
        title: 'Retrieve a subscription item',
      },
      {
        method: 'GET',
        path: '/v1/subscription_items',
        pageId: 'list',
        title: 'List all subscription items',
      },
      {
        method: 'DELETE',
        path: '/v1/subscription_items/:item',
        pageId: 'delete',
        title: 'Delete a subscription item',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Adding, changing or removing an item emits <code>customer.subscription.updated</code> on the parent subscription. Zoneless does not emit <code>subscription_item.*</code> events.',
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
                  'Unique identifier for the object. Zoneless subscription item IDs are prefixed with <code>si_z_</code>.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'price',
                type: 'object',
                description: 'The price the customer is subscribed to.',
                enumNote: 'See the <a href="/prices/object">Price object</a>.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  'The quantity of the plan to which the customer should be subscribed. Defaults to <code>1</code> when the item is created.',
                nullable: true,
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  'The subscription this subscription_item belongs to.',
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
                name: 'billed_until',
                type: 'timestamp',
                description:
                  'The time period the subscription item has been billed for. Zoneless bills through the parent subscription, so this stays <code>null</code>.',
                nullable: true,
              },
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice will be sent for this subscription item.',
                nullable: true,
                children: [
                  {
                    name: 'usage_gte',
                    type: 'integer',
                    description:
                      'Usage threshold that triggers the subscription to create an invoice.',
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
                name: 'current_period_end',
                type: 'timestamp',
                description:
                  "The end time of this subscription item's current billing period. Follows the parent subscription's billing cycle and the interval on the item's price.",
              },
              {
                name: 'current_period_start',
                type: 'timestamp',
                description:
                  "The start time of this subscription item's current billing period. Set from the parent subscription's billing cycle anchor.",
              },
              {
                name: 'discounts',
                type: 'array of strings',
                description:
                  'The discounts applied to the subscription item, as discount IDs. Item discounts are applied before subscription discounts.',
              },
              {
                name: 'tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates which apply to this subscription item. When set, the <code>default_tax_rates</code> on the subscription do not apply to this item.',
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
            title: 'THE SUBSCRIPTION ITEM OBJECT',
            code: '{\n  "id": "si_z_9Km2pQxR4vL8nHw",\n  "object": "subscription_item",\n  "billed_until": null,\n  "billing_thresholds": null,\n  "created": 1784745601,\n  "current_period_end": 1787424000,\n  "current_period_start": 1784745600,\n  "discounts": [],\n  "metadata": {},\n  "price": {\n    "id": "price_z_yXmLn04Bpw9Wbjx2",\n    "object": "price",\n    "active": true,\n    "billing_scheme": "per_unit",\n    "created": 1778605292,\n    "currency": "usdc",\n    "custom_unit_amount": null,\n    "livemode": false,\n    "lookup_key": null,\n    "metadata": {},\n    "nickname": "Pro Plan Price",\n    "product": "prod_z_oJaYlHpf6YmRzCMm",\n    "recurring": {\n      "interval": "month",\n      "interval_count": 1,\n      "meter": null,\n      "trial_period_days": null,\n      "usage_type": "licensed"\n    },\n    "tax_behavior": "unspecified",\n    "tiers_mode": null,\n    "transform_quantity": null,\n    "type": "recurring",\n    "unit_amount": 1000,\n    "unit_amount_decimal": "1000",\n    "platform_account": "acct_z_Platform123abc",\n    "subscription_plan_pda": null\n  },\n  "quantity": 1,\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "tax_rates": [],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a subscription item',
    description:
      'Adds a new item to an existing subscription. No existing items will be changed or replaced.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/create',
    endpoints: [{ method: 'POST', path: '/v1/subscription_items' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'subscription',
                type: 'string',
                description: 'The identifier of the subscription to modify.',
                required: true,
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
                name: 'payment_behavior',
                type: 'enum',
                description:
                  'Controls how to handle payment when a subscription update requires payment and <code>collection_method=charge_automatically</code>. <code>allow_incomplete</code> transitions the subscription to <code>past_due</code> if payment fails. <code>default_incomplete</code> transitions it to <code>past_due</code> without attempting payment. <code>error_if_incomplete</code> returns an HTTP 402 error and does not update the subscription. <code>pending_if_incomplete</code> creates a pending update that applies only if the payment succeeds.',
                enumValues: [
                  'allow_incomplete',
                  'default_incomplete',
                  'error_if_incomplete',
                  'pending_if_incomplete',
                ],
                enumNote:
                  'An item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.',
              },
              {
                name: 'price',
                type: 'string',
                description: 'The ID of the price object.',
                required: true,
                requiredText: 'Required unless price_data is provided',
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to <code>create_prorations</code>.',
                enumValues: ['always_invoice', 'create_prorations', 'none'],
                enumNote:
                  'Proration invoice items are not created, so this value is accepted and ignored.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  "The quantity you'd like to apply to the subscription item you're creating. Defaults to <code>1</code>.",
              },
            ],
            moreAttributes: [
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice will be sent for this item. Pass an empty string to remove previously-defined thresholds.',
                children: [
                  {
                    name: 'usage_gte',
                    type: 'integer',
                    description:
                      'Usage threshold that triggers the subscription to create an invoice.',
                    required: true,
                  },
                ],
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description:
                  'The coupons and promotion codes to redeem into discounts for the subscription item. Specify exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description:
                      'ID of the coupon to create a new discount for.',
                  },
                  {
                    name: 'discount',
                    type: 'string',
                    description:
                      'ID of an existing discount on the object (or one of its ancestors) to reuse.',
                  },
                  {
                    name: 'promotion_code',
                    type: 'string',
                    description:
                      'ID of the promotion code to create a new discount for.',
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
                name: 'price_data',
                type: 'object',
                description:
                  'Data used to generate a new Price object inline. Unlike invoice item <code>price_data</code>, <code>recurring</code> is required.',
                children: [
                  {
                    name: 'currency',
                    type: 'string',
                    description:
                      'Currency code, in lowercase. Use <code>usdc</code>.',
                    required: true,
                  },
                  {
                    name: 'product',
                    type: 'string',
                    description:
                      'The ID of the product that this price will belong to.',
                    required: true,
                  },
                  {
                    name: 'recurring',
                    type: 'object',
                    description:
                      'The recurring components of the price. A subscription item always bills on a recurring price, so this is required.',
                    required: true,
                    children: [
                      {
                        name: 'interval',
                        type: 'enum',
                        description:
                          'Specifies billing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                          'The number of intervals between subscription billings. For example, <code>interval=month</code> with <code>interval_count=3</code> bills every 3 months.',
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
                      'A positive integer in the smallest currency unit representing how much to charge. For USDC this is cents (100 = 1 USDC).',
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'Same as <code>unit_amount</code>, but accepts a decimal value in the smallest currency unit with at most 12 decimal places. Only one of <code>unit_amount</code> and <code>unit_amount_decimal</code> can be set.',
                    required: true,
                    requiredText: 'Required unless unit_amount is provided',
                  },
                ],
              },
              {
                name: 'proration_date',
                type: 'integer',
                description:
                  'Only used when <code>proration_behavior</code> creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.',
              },
              {
                name: 'tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates which apply to the subscription item. When set, the <code>default_tax_rates</code> on the subscription do not apply to this item.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'The created subscription item object is returned if successful. Otherwise, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/subscription_items' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscription_items \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n    "price": "price_z_yXmLn04Bpw9Wbjx2",\n    "quantity": 3\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscriptionItem = await zoneless.subscriptionItems.create({\n  subscription: 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  price: 'price_z_yXmLn04Bpw9Wbjx2',\n  quantity: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription_item = client.v1.subscription_items.create({\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "price": "price_z_yXmLn04Bpw9Wbjx2",\n  "quantity": 3,\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscriptionItem = $zoneless->subscriptionItems->create([\n  'subscription' => 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  'price' => 'price_z_yXmLn04Bpw9Wbjx2',\n  'quantity' => 3,\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "si_z_9Km2pQxR4vL8nHw",\n  "object": "subscription_item",\n  "billed_until": null,\n  "billing_thresholds": null,\n  "created": 1784745601,\n  "current_period_end": 1787424000,\n  "current_period_start": 1784745600,\n  "discounts": [],\n  "metadata": {},\n  "price": {\n    "id": "price_z_yXmLn04Bpw9Wbjx2",\n    "object": "price",\n    "active": true,\n    "billing_scheme": "per_unit",\n    "created": 1778605292,\n    "currency": "usdc",\n    "custom_unit_amount": null,\n    "livemode": false,\n    "lookup_key": null,\n    "metadata": {},\n    "nickname": "Pro Plan Price",\n    "product": "prod_z_oJaYlHpf6YmRzCMm",\n    "recurring": {\n      "interval": "month",\n      "interval_count": 1,\n      "meter": null,\n      "trial_period_days": null,\n      "usage_type": "licensed"\n    },\n    "tax_behavior": "unspecified",\n    "tiers_mode": null,\n    "transform_quantity": null,\n    "type": "recurring",\n    "unit_amount": 1000,\n    "unit_amount_decimal": "1000",\n    "platform_account": "acct_z_Platform123abc",\n    "subscription_plan_pda": null\n  },\n  "quantity": 1,\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "tax_rates": [],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a subscription item',
    description:
      'Updates the price or quantity of an item on a current subscription. Metadata is merged into the values already on the item; every other field is replaced.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/update',
    endpoints: [{ method: 'POST', path: '/v1/subscription_items/:item' }],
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
                name: 'payment_behavior',
                type: 'enum',
                description:
                  'Controls how to handle payment when a subscription update requires payment and <code>collection_method=charge_automatically</code>. <code>allow_incomplete</code> transitions the subscription to <code>past_due</code> if payment fails. <code>default_incomplete</code> transitions it to <code>past_due</code> without attempting payment. <code>error_if_incomplete</code> returns an HTTP 402 error and does not update the subscription. <code>pending_if_incomplete</code> creates a pending update that applies only if the payment succeeds.',
                enumValues: [
                  'allow_incomplete',
                  'default_incomplete',
                  'error_if_incomplete',
                  'pending_if_incomplete',
                ],
                enumNote:
                  'An item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.',
              },
              {
                name: 'price',
                type: 'string',
                description:
                  'The ID of the price object. Changing the price resets <code>quantity</code> to <code>1</code> unless the same request sends a <code>quantity</code>.',
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to <code>create_prorations</code>.',
                enumValues: ['always_invoice', 'create_prorations', 'none'],
                enumNote:
                  'Proration invoice items are not created, so this value is accepted and ignored.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  'The quantity you would like to apply to the subscription item.',
              },
            ],
            moreAttributes: [
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice will be sent for this item. Pass an empty string to remove previously-defined thresholds.',
                children: [
                  {
                    name: 'usage_gte',
                    type: 'integer',
                    description:
                      'Usage threshold that triggers the subscription to create an invoice.',
                    required: true,
                  },
                ],
              },
              {
                name: 'discounts',
                type: 'array of objects | string',
                description:
                  'The coupons, promotion codes and existing discounts which apply to the subscription item. Item discounts are applied before subscription discounts. Specify exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry. Pass an empty string to remove previously-defined discounts.',
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description:
                      'ID of the coupon to create a new discount for.',
                  },
                  {
                    name: 'discount',
                    type: 'string',
                    description:
                      'ID of an existing discount on the object (or one of its ancestors) to reuse.',
                  },
                  {
                    name: 'promotion_code',
                    type: 'string',
                    description:
                      'ID of the promotion code to create a new discount for.',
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
                name: 'off_session',
                type: 'boolean',
                description:
                  'Indicates that you intend to make future payments with the payment method collected for this subscription. The item change is not charged, so this value is accepted and ignored.',
              },
              {
                name: 'price_data',
                type: 'object',
                description:
                  'Data used to generate a new Price object inline. Unlike invoice item <code>price_data</code>, <code>recurring</code> is required.',
                children: [
                  {
                    name: 'currency',
                    type: 'string',
                    description:
                      'Currency code, in lowercase. Use <code>usdc</code>.',
                    required: true,
                  },
                  {
                    name: 'product',
                    type: 'string',
                    description:
                      'The ID of the product that this price will belong to.',
                    required: true,
                  },
                  {
                    name: 'recurring',
                    type: 'object',
                    description:
                      'The recurring components of the price. A subscription item always bills on a recurring price, so this is required.',
                    required: true,
                    children: [
                      {
                        name: 'interval',
                        type: 'enum',
                        description:
                          'Specifies billing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                          'The number of intervals between subscription billings. For example, <code>interval=month</code> with <code>interval_count=3</code> bills every 3 months.',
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
                      'A positive integer in the smallest currency unit representing how much to charge. For USDC this is cents (100 = 1 USDC).',
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'Same as <code>unit_amount</code>, but accepts a decimal value in the smallest currency unit with at most 12 decimal places. Only one of <code>unit_amount</code> and <code>unit_amount_decimal</code> can be set.',
                    required: true,
                    requiredText: 'Required unless unit_amount is provided',
                  },
                ],
              },
              {
                name: 'proration_date',
                type: 'integer',
                description:
                  'Only used when <code>proration_behavior</code> creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.',
              },
              {
                name: 'tax_rates',
                type: 'array of strings | string',
                description:
                  'The tax rates which apply to the subscription item. When set, the <code>default_tax_rates</code> on the subscription do not apply to this item. Pass an empty string to remove previously-defined tax rates.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'The updated subscription item object is returned upon success. Otherwise, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/subscription_items/:item' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscription_items/si_z_9Km2pQxR4vL8nHw \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "quantity": 3\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscriptionItem = await zoneless.subscriptionItems.update(\n  'si_z_9Km2pQxR4vL8nHw',\n  {\n    quantity: 3,\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription_item = client.v1.subscription_items.update(\n  "si_z_9Km2pQxR4vL8nHw",\n  {"quantity": 3},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscriptionItem = $zoneless->subscriptionItems->update(\n  'si_z_9Km2pQxR4vL8nHw',\n  ['quantity' => 3]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "si_z_9Km2pQxR4vL8nHw",\n  "object": "subscription_item",\n  "billed_until": null,\n  "billing_thresholds": null,\n  "created": 1784745601,\n  "current_period_end": 1787424000,\n  "current_period_start": 1784745600,\n  "discounts": [],\n  "metadata": {},\n  "price": {\n    "id": "price_z_yXmLn04Bpw9Wbjx2",\n    "object": "price",\n    "active": true,\n    "billing_scheme": "per_unit",\n    "created": 1778605292,\n    "currency": "usdc",\n    "custom_unit_amount": null,\n    "livemode": false,\n    "lookup_key": null,\n    "metadata": {},\n    "nickname": "Pro Plan Price",\n    "product": "prod_z_oJaYlHpf6YmRzCMm",\n    "recurring": {\n      "interval": "month",\n      "interval_count": 1,\n      "meter": null,\n      "trial_period_days": null,\n      "usage_type": "licensed"\n    },\n    "tax_behavior": "unspecified",\n    "tiers_mode": null,\n    "transform_quantity": null,\n    "type": "recurring",\n    "unit_amount": 1000,\n    "unit_amount_decimal": "1000",\n    "platform_account": "acct_z_Platform123abc",\n    "subscription_plan_pda": null\n  },\n  "quantity": 1,\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "tax_rates": [],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a subscription item',
    description: 'Retrieves the subscription item with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/subscription_items/:item' }],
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
            text: 'Returns a subscription item if a valid subscription item ID was provided. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/subscription_items/:item' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscription_items/si_z_9Km2pQxR4vL8nHw \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscriptionItem = await zoneless.subscriptionItems.retrieve(\n  'si_z_9Km2pQxR4vL8nHw'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription_item = client.v1.subscription_items.retrieve("si_z_9Km2pQxR4vL8nHw")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscriptionItem = $zoneless->subscriptionItems->retrieve(\n  'si_z_9Km2pQxR4vL8nHw'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "si_z_9Km2pQxR4vL8nHw",\n  "object": "subscription_item",\n  "billed_until": null,\n  "billing_thresholds": null,\n  "created": 1784745601,\n  "current_period_end": 1787424000,\n  "current_period_start": 1784745600,\n  "discounts": [],\n  "metadata": {},\n  "price": {\n    "id": "price_z_yXmLn04Bpw9Wbjx2",\n    "object": "price",\n    "active": true,\n    "billing_scheme": "per_unit",\n    "created": 1778605292,\n    "currency": "usdc",\n    "custom_unit_amount": null,\n    "livemode": false,\n    "lookup_key": null,\n    "metadata": {},\n    "nickname": "Pro Plan Price",\n    "product": "prod_z_oJaYlHpf6YmRzCMm",\n    "recurring": {\n      "interval": "month",\n      "interval_count": 1,\n      "meter": null,\n      "trial_period_days": null,\n      "usage_type": "licensed"\n    },\n    "tax_behavior": "unspecified",\n    "tiers_mode": null,\n    "transform_quantity": null,\n    "type": "recurring",\n    "unit_amount": 1000,\n    "unit_amount_decimal": "1000",\n    "platform_account": "acct_z_Platform123abc",\n    "subscription_plan_pda": null\n  },\n  "quantity": 1,\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "tax_rates": [],\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all subscription items',
    description:
      'Returns the items on a subscription. Items are returned sorted by creation date, with the earliest created items appearing first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/list',
    endpoints: [{ method: 'GET', path: '/v1/subscription_items' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'subscription',
                type: 'string',
                description:
                  'The identifier of the subscription whose items to return.',
                required: true,
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
            ],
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> subscription items, starting after subscription item <code>starting_after</code>. Each entry in the array is a separate subscription item object. If no more items are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/subscription_items' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/subscription_items?limit=3&subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscriptionItems = await zoneless.subscriptionItems.list({\n  limit: 3,\n  subscription: 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription_items = client.v1.subscription_items.list({\n  "limit": 3,\n  "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscriptionItems = $zoneless->subscriptionItems->all([\n  'limit' => 3,\n  'subscription' => 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/subscription_items",\n  "has_more": false,\n  "data": [\n    {\n      "id": "si_z_9Km2pQxR4vL8nHw",\n      "object": "subscription_item",\n      "billed_until": null,\n      "billing_thresholds": null,\n      "created": 1784745601,\n      "current_period_end": 1787424000,\n      "current_period_start": 1784745600,\n      "discounts": [],\n      "metadata": {},\n      "price": {\n        "id": "price_z_yXmLn04Bpw9Wbjx2",\n        "object": "price",\n        "active": true,\n        "billing_scheme": "per_unit",\n        "created": 1778605292,\n        "currency": "usdc",\n        "custom_unit_amount": null,\n        "livemode": false,\n        "lookup_key": null,\n        "metadata": {},\n        "nickname": "Pro Plan Price",\n        "product": "prod_z_oJaYlHpf6YmRzCMm",\n        "recurring": {\n          "interval": "month",\n          "interval_count": 1,\n          "meter": null,\n          "trial_period_days": null,\n          "usage_type": "licensed"\n        },\n        "tax_behavior": "unspecified",\n        "tiers_mode": null,\n        "transform_quantity": null,\n        "type": "recurring",\n        "unit_amount": 1000,\n        "unit_amount_decimal": "1000",\n        "platform_account": "acct_z_Platform123abc",\n        "subscription_plan_pda": null\n      },\n      "quantity": 1,\n      "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n      "tax_rates": [],\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a subscription item',
    description:
      'Removes an item from the subscription. Removing an item does not cancel the subscription.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/delete',
    endpoints: [{ method: 'DELETE', path: '/v1/subscription_items/:item' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'clear_usage',
                type: 'boolean',
                description:
                  'Delete all usage for the given subscription item. The item is removed immediately, so this value is accepted and ignored.',
              },
              {
                name: 'payment_behavior',
                type: 'enum',
                description:
                  'Controls how to handle payment when a subscription update requires payment and <code>collection_method=charge_automatically</code>. <code>allow_incomplete</code> transitions the subscription to <code>past_due</code> if payment fails. <code>default_incomplete</code> transitions it to <code>past_due</code> without attempting payment. <code>error_if_incomplete</code> returns an HTTP 402 error and does not update the subscription. <code>pending_if_incomplete</code> creates a pending update that applies only if the payment succeeds.',
                enumValues: [
                  'allow_incomplete',
                  'default_incomplete',
                  'error_if_incomplete',
                  'pending_if_incomplete',
                ],
                enumNote:
                  'An item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.',
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to <code>create_prorations</code>.',
                enumValues: ['always_invoice', 'create_prorations', 'none'],
                enumNote:
                  'Proration invoice items are not created, so this value is accepted and ignored.',
              },
              {
                name: 'proration_date',
                type: 'integer',
                description:
                  'Only used when <code>proration_behavior</code> creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: "An object with the deleted subscription item's ID and a deleted flag upon success. Otherwise, this call raises an error, such as if the subscription item has already been deleted.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/subscription_items/:item',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/subscription_items/si_z_9Km2pQxR4vL8nHw \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.subscriptionItems.del('si_z_9Km2pQxR4vL8nHw');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.subscription_items.delete("si_z_9Km2pQxR4vL8nHw")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->subscriptionItems->delete('si_z_9Km2pQxR4vL8nHw');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "si_z_9Km2pQxR4vL8nHw",\n  "object": "subscription_item",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
