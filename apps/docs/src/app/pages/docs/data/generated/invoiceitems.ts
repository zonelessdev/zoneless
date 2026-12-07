// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const INVOICEITEMS_SUBSECTION: DocSubSection = {
  id: 'invoiceitems',
  title: 'Invoice Items',
  children: [
    { id: 'object', title: 'The Invoice Item object' },
    { id: 'create', title: 'Create an invoice item' },
    { id: 'update', title: 'Update an invoice item' },
    { id: 'retrieve', title: 'Retrieve an invoice item' },
    { id: 'list', title: 'List all invoice items' },
    { id: 'delete', title: 'Delete an invoice item' },
  ],
};

export const INVOICEITEMS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Invoice Item object',
    description:
      "Invoice Items represent the component lines of an invoice. When you create an invoice item with an <code>invoice</code> field, it is attached to the specified invoice and included as an invoice line item within <code>invoice.lines</code>. Invoice items can be created before you are ready to send the invoice, which is useful with subscriptions when you want to add a charge or credit that settles with the customer's wallet at the end of a billing cycle.",
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/invoiceitems',
        pageId: 'create',
        title: 'Create an invoice item',
      },
      {
        method: 'POST',
        path: '/v1/invoiceitems/:invoiceitem',
        pageId: 'update',
        title: 'Update an invoice item',
      },
      {
        method: 'GET',
        path: '/v1/invoiceitems/:invoiceitem',
        pageId: 'retrieve',
        title: 'Retrieve an invoice item',
      },
      {
        method: 'GET',
        path: '/v1/invoiceitems',
        pageId: 'list',
        title: 'List all invoice items',
      },
      {
        method: 'DELETE',
        path: '/v1/invoiceitems/:invoiceitem',
        pageId: 'delete',
        title: 'Delete an invoice item',
      },
    ],
    events: [
      {
        name: 'invoiceitem.created',
        type: 'event',
        description: 'Occurs whenever an invoice item is created.',
      },
      {
        name: 'invoiceitem.deleted',
        type: 'event',
        description: 'Occurs whenever an invoice item is deleted.',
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
                  'Unique identifier for the object. Zoneless invoice item IDs are prefixed with <code>ii_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'amount',
                type: 'integer',
                description:
                  'Amount (in the <code>currency</code> specified) of the invoice item. This should always be equal to <code>unit_amount * quantity</code>. For USDC, this is cents (e.g., 100 = $1 USDC).',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Three-letter currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Uses <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the customer to bill for this invoice item. <code>null</code> when using <code>customer_account</code>.',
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
                  'The ID of the account to bill for this invoice item.',
                nullable: true,
              },
              {
                name: 'date',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'discountable',
                type: 'boolean',
                description:
                  'If true, discounts will apply to this invoice item. Always false for prorations.',
              },
              {
                name: 'discounts',
                type: 'array of strings',
                description:
                  'The discounts which apply to the invoice item, as discount IDs. Item discounts are applied before invoice discounts.',
                nullable: true,
              },
              {
                name: 'invoice',
                type: 'string',
                description:
                  'The ID of the invoice this invoice item belongs to.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'Has the value <code>true</code> if the object exists in live mode or the value <code>false</code> if the object exists in test mode.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
              },
              {
                name: 'period',
                type: 'object',
                description:
                  'The period associated with this invoice item. When set to different values, the period will be rendered on the invoice.',
                children: [
                  {
                    name: 'end',
                    type: 'timestamp',
                    description:
                      'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
                  },
                  {
                    name: 'start',
                    type: 'timestamp',
                    description:
                      'The start of the period. This value is inclusive.',
                  },
                ],
              },
              {
                name: 'pricing',
                type: 'object',
                description: 'The pricing information of the invoice item.',
                nullable: true,
                children: [
                  {
                    name: 'price_details',
                    type: 'object',
                    description:
                      'Additional details about the price this item is associated with. Present only when <code>type</code> is <code>price_details</code>.',
                    nullable: true,
                    children: [
                      {
                        name: 'price',
                        type: 'string',
                        description:
                          'The ID of the price this item is associated with.',
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                      {
                        name: 'product',
                        type: 'string',
                        description:
                          'The ID of the product this item is associated with.',
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description: 'The type of the pricing details.',
                  },
                  {
                    name: 'unit_amount_decimal',
                    type: 'string',
                    description:
                      'The unit amount (in the <code>currency</code> specified) of the item, as a decimal string with at most 12 decimal places.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'proration',
                type: 'boolean',
                description:
                  'Whether the invoice item was created automatically as a proration adjustment when the customer switched plans.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  "Quantity of units for the invoice item in integer format, with any decimal precision truncated. For the item's full-precision decimal quantity, use quantity_decimal. This field will be deprecated in favor of quantity_decimal in a future version. If the invoice item is a proration, the quantity of the subscription that the proration was computed for.",
              },
              {
                name: 'quantity_decimal',
                type: 'string',
                description:
                  'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'timestamp',
                description:
                  '<strong>Zoneless extension:</strong> Creation timestamp used for list ordering and <code>created</code> filters. Mirrors <code>date</code>.',
              },
              {
                name: 'net_amount',
                type: 'integer',
                description:
                  'The amount after discounts, but before credits and taxes. This field is null for discountable=true items.',
                nullable: true,
              },
              {
                name: 'parent',
                type: 'object',
                description: 'The parent that generated this invoice item.',
                nullable: true,
                children: [
                  {
                    name: 'subscription_details',
                    type: 'object',
                    description:
                      'Details about the subscription that generated this invoice item.',
                    nullable: true,
                    children: [
                      {
                        name: 'subscription',
                        type: 'string',
                        description:
                          'The subscription that generated this invoice item.',
                      },
                      {
                        name: 'subscription_item',
                        type: 'string',
                        description:
                          'The subscription item that generated this invoice item.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of parent that generated this invoice item.',
                  },
                ],
              },
              {
                name: 'proration_details',
                type: 'object',
                description:
                  'Contains information about proration items. This field is only populated for prorations created from subscriptions with billing_mode=flexible.',
                nullable: true,
                children: [
                  {
                    name: 'credited_items',
                    type: 'object',
                    description:
                      'For a credit proration, links to the debit invoice line items or invoice item that the credit applies to.',
                    nullable: true,
                    children: [
                      {
                        name: 'invoice_item',
                        type: 'string',
                        description:
                          'When <code>type</code> is <code>invoice_item</code>, the invoice item ID for the debited invoice item corresponding to this credit proration.',
                        nullable: true,
                      },
                      {
                        name: 'invoice_line_item_details',
                        type: 'object',
                        description:
                          'When type is invoice_line_items, the invoice and the debited invoice line item(s) on that invoice corresponding to this credit proration.',
                        nullable: true,
                        children: [
                          {
                            name: 'invoice',
                            type: 'string',
                            description:
                              'The invoice ID for the debited line item(s).',
                          },
                          {
                            name: 'invoice_line_items',
                            type: 'array of strings',
                            description:
                              'IDs of the debited invoice line item(s) on the invoice that correspond to the credit proration.',
                          },
                        ],
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'Whether the credit references a pending invoice item or one or more invoice line items on an invoice.',
                        enumValues: ['invoice_item', 'invoice_line_items'],
                      },
                    ],
                  },
                  {
                    name: 'discount_amounts',
                    type: 'array of objects',
                    description:
                      'Discount amounts applied when the proration was created.',
                    children: [
                      {
                        name: 'amount',
                        type: 'integer',
                        description:
                          'The amount, in the smallest currency unit, of the discount.',
                      },
                      {
                        name: 'discount',
                        type: 'string',
                        description:
                          'The discount that was applied to get this discount amount.',
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                    ],
                  },
                ],
              },
              {
                name: 'tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates which apply to the invoice item, as tax rate IDs. When set, the <code>default_tax_rates</code> on the invoice do not apply to this invoice item.',
                nullable: true,
              },
              {
                name: 'test_clock',
                type: 'string',
                description:
                  'ID of the test clock this invoice item belongs to.',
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
            title: 'THE INVOICE ITEM OBJECT',
            code: '{\n  "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  "object": "invoiceitem",\n  "amount": 2500,\n  "currency": "usdc",\n  "customer": "cus_z_KmR4eUfNV2Hib",\n  "customer_account": null,\n  "date": 1721415600,\n  "created": 1721415600,\n  "description": "Studio license",\n  "discountable": true,\n  "discounts": [],\n  "invoice": null,\n  "livemode": false,\n  "metadata": {},\n  "net_amount": null,\n  "parent": null,\n  "period": {\n    "end": 1721415600,\n    "start": 1721415600\n  },\n  "pricing": {\n    "price_details": {\n      "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj",\n      "product": "prod_z_KmR47xbBdJT8EN"\n    },\n    "type": "price_details",\n    "unit_amount_decimal": "2500"\n  },\n  "proration": false,\n  "proration_details": null,\n  "quantity": 1,\n  "quantity_decimal": "1",\n  "tax_rates": [],\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create an invoice item',
    description:
      'Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/create',
    endpoints: [{ method: 'POST', path: '/v1/invoiceitems' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the customer to bill for this invoice item.',
                required: true,
                requiredText: 'Required unless customer_account is provided',
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'The ID of the account representing the customer to bill for this invoice item.',
                required: true,
                requiredText: 'Required unless customer is provided',
              },
              {
                name: 'amount',
                type: 'integer',
                description:
                  'The integer amount in the smallest currency unit of the charge to be applied to the upcoming invoice. A negative amount reduces the <code>amount_due</code> on the invoice. For USDC this is cents (100 = 1 USDC).',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Use <code>usdc</code>.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
                nullable: true,
              },
              {
                name: 'pricing',
                type: 'object',
                description: 'The pricing information for the invoice item.',
                children: [
                  {
                    name: 'price',
                    type: 'string',
                    description: 'The ID of the price object.',
                  },
                ],
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  'Non-negative integer. The quantity of units for the invoice item. Use <code>quantity_decimal</code> to provide decimal precision.',
              },
            ],
            moreAttributes: [
              {
                name: 'discountable',
                type: 'boolean',
                description:
                  'Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.',
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description:
                  'The coupons, promotion codes, and existing discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Specify exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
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
                name: 'invoice',
                type: 'string',
                description:
                  'The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item is added to the next upcoming scheduled invoice. You can only add invoice items to draft invoices, and there is a maximum of 250 items per invoice.',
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
                name: 'period',
                type: 'object',
                description:
                  'The period associated with this invoice item. When set to different values, the period is rendered on the invoice.',
                children: [
                  {
                    name: 'end',
                    type: 'integer',
                    description:
                      'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
                    required: true,
                  },
                  {
                    name: 'start',
                    type: 'integer',
                    description:
                      'The start of the period. This value is inclusive.',
                    required: true,
                  },
                ],
              },
              {
                name: 'price_data',
                type: 'object',
                description: 'Data used to generate a new Price object inline.',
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
                      'A positive integer in the smallest currency unit (or 0 for a free price) representing how much to charge. For USDC this is cents (100 = 1 USDC).',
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
                name: 'quantity_decimal',
                type: 'string',
                description:
                  'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.',
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  'The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for other subscriptions ignore the invoice item.',
              },
              {
                name: 'tax_behavior',
                type: 'enum',
                description:
                  'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                enumValues: ['exclusive', 'inclusive', 'unspecified'],
              },
              {
                name: 'tax_code',
                type: 'string',
                description: 'A tax code ID.',
                nullable: true,
              },
              {
                name: 'tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates which apply to the invoice item. When set, the <code>default_tax_rates</code> on the invoice do not apply to this invoice item.',
              },
              {
                name: 'unit_amount_decimal',
                type: 'string',
                description:
                  'The decimal unit amount in the smallest currency unit of the charge to be applied to the upcoming invoice. It is multiplied by the quantity to get the full amount. A negative value reduces the <code>amount_due</code> on the invoice. Accepts at most 12 decimal places.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'The created invoice item object is returned if successful. Otherwise, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoiceitems' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoiceitems \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "customer": "cus_z_KmR4eUfNV2Hib",\n    "pricing": {\n      "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoiceItem = await zoneless.invoiceItems.create({\n  customer: 'cus_z_KmR4eUfNV2Hib',\n  pricing: {\n    price: 'price_z_1QfGHsLkdIwHu7ix1be5Ljaj',\n  },\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice_item = client.v1.invoice_items.create({\n  "customer": "cus_z_KmR4eUfNV2Hib",\n  "pricing": {"price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj"},\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoiceItem = $zoneless->invoiceItems->create([\n  'customer' => 'cus_z_KmR4eUfNV2Hib',\n  'pricing' => ['price' => 'price_z_1QfGHsLkdIwHu7ix1be5Ljaj'],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  "object": "invoiceitem",\n  "amount": 2500,\n  "currency": "usdc",\n  "customer": "cus_z_KmR4eUfNV2Hib",\n  "customer_account": null,\n  "date": 1721415600,\n  "created": 1721415600,\n  "description": "Studio license",\n  "discountable": true,\n  "discounts": [],\n  "invoice": null,\n  "livemode": false,\n  "metadata": {},\n  "net_amount": null,\n  "parent": null,\n  "period": {\n    "end": 1721415600,\n    "start": 1721415600\n  },\n  "pricing": {\n    "price_details": {\n      "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj",\n      "product": "prod_z_KmR47xbBdJT8EN"\n    },\n    "type": "price_details",\n    "unit_amount_decimal": "2500"\n  },\n  "proration": false,\n  "proration_details": null,\n  "quantity": 1,\n  "quantity_decimal": "1",\n  "tax_rates": [],\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update an invoice item',
    description:
      "Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.",
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/update',
    endpoints: [{ method: 'POST', path: '/v1/invoiceitems/:invoiceitem' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'amount',
                type: 'integer',
                description:
                  'The integer amount in the smallest currency unit of the charge to be applied to the upcoming invoice. A negative amount reduces the <code>amount_due</code> on the invoice. For USDC this is cents (100 = 1 USDC).',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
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
                name: 'pricing',
                type: 'object',
                description: 'The pricing information for the invoice item.',
                children: [
                  {
                    name: 'price',
                    type: 'string',
                    description: 'The ID of the price object.',
                  },
                ],
              },
              {
                name: 'quantity',
                type: 'integer',
                description:
                  'Non-negative integer. The quantity of units for the invoice item. Use <code>quantity_decimal</code> to provide decimal precision.',
              },
            ],
            moreAttributes: [
              {
                name: 'discountable',
                type: 'boolean',
                description:
                  'Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.',
              },
              {
                name: 'discounts',
                type: 'array of objects | string',
                description:
                  'The coupons, promotion codes, and existing discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Specify exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry. Pass an empty string to remove previously-defined discounts.',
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
                name: 'period',
                type: 'object',
                description:
                  'The period associated with this invoice item. When set to different values, the period is rendered on the invoice.',
                children: [
                  {
                    name: 'end',
                    type: 'integer',
                    description:
                      'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
                    required: true,
                  },
                  {
                    name: 'start',
                    type: 'integer',
                    description:
                      'The start of the period. This value is inclusive.',
                    required: true,
                  },
                ],
              },
              {
                name: 'price_data',
                type: 'object',
                description: 'Data used to generate a new Price object inline.',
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
                      'A positive integer in the smallest currency unit (or 0 for a free price) representing how much to charge. For USDC this is cents (100 = 1 USDC).',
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
                name: 'quantity_decimal',
                type: 'string',
                description:
                  'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.',
              },
              {
                name: 'tax_behavior',
                type: 'enum',
                description:
                  'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>. Once specified as either <code>inclusive</code> or <code>exclusive</code>, it cannot be changed.',
                enumValues: ['exclusive', 'inclusive', 'unspecified'],
              },
              {
                name: 'tax_code',
                type: 'string',
                description: 'A tax code ID.',
                nullable: true,
              },
              {
                name: 'tax_rates',
                type: 'array of strings | string',
                description:
                  'The tax rates which apply to the invoice item. When set, the <code>default_tax_rates</code> on the invoice do not apply to this invoice item. Pass an empty string to remove previously-defined tax rates.',
              },
              {
                name: 'unit_amount_decimal',
                type: 'string',
                description:
                  'The decimal unit amount in the smallest currency unit of the charge to be applied to the upcoming invoice. It is multiplied by the quantity to get the full amount. A negative value reduces the <code>amount_due</code> on the invoice. Accepts at most 12 decimal places.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'The updated invoice item object is returned upon success. Otherwise, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoiceitems/:invoiceitem' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoiceitems/ii_z_1QfGHtLkdIwHu7ixBYwjAM42 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "9284"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoiceItem = await zoneless.invoiceItems.update(\n  'ii_z_1QfGHtLkdIwHu7ixBYwjAM42',\n  {\n    metadata: {\n      order_id: '9284',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice_item = client.v1.invoice_items.update(\n  "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  {"metadata": {"order_id": "9284"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoiceItem = $zoneless->invoiceItems->update(\n  'ii_z_1QfGHtLkdIwHu7ixBYwjAM42',\n  ['metadata' => ['order_id' => '9284']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  "object": "invoiceitem",\n  "amount": 2500,\n  "currency": "usdc",\n  "customer": "cus_z_KmR4eUfNV2Hib",\n  "customer_account": null,\n  "date": 1721415600,\n  "created": 1721415600,\n  "description": "Studio license",\n  "discountable": true,\n  "discounts": [],\n  "invoice": null,\n  "livemode": false,\n  "metadata": {},\n  "net_amount": null,\n  "parent": null,\n  "period": {\n    "end": 1721415600,\n    "start": 1721415600\n  },\n  "pricing": {\n    "price_details": {\n      "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj",\n      "product": "prod_z_KmR47xbBdJT8EN"\n    },\n    "type": "price_details",\n    "unit_amount_decimal": "2500"\n  },\n  "proration": false,\n  "proration_details": null,\n  "quantity": 1,\n  "quantity_decimal": "1",\n  "tax_rates": [],\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve an invoice item',
    description: 'Retrieves the invoice item with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/invoiceitems/:invoiceitem' }],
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
            text: 'Returns an invoice item if a valid invoice item ID was provided. Raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/invoiceitems/:invoiceitem' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoiceitems/ii_z_1QfGHtLkdIwHu7ixBYwjAM42 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoiceItem = await zoneless.invoiceItems.retrieve(\n  'ii_z_1QfGHtLkdIwHu7ixBYwjAM42'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice_item = client.v1.invoice_items.retrieve("ii_z_1QfGHtLkdIwHu7ixBYwjAM42")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoiceItem = $zoneless->invoiceItems->retrieve(\n  'ii_z_1QfGHtLkdIwHu7ixBYwjAM42'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  "object": "invoiceitem",\n  "amount": 2500,\n  "currency": "usdc",\n  "customer": "cus_z_KmR4eUfNV2Hib",\n  "customer_account": null,\n  "date": 1721415600,\n  "created": 1721415600,\n  "description": "Studio license",\n  "discountable": true,\n  "discounts": [],\n  "invoice": null,\n  "livemode": false,\n  "metadata": {},\n  "net_amount": null,\n  "parent": null,\n  "period": {\n    "end": 1721415600,\n    "start": 1721415600\n  },\n  "pricing": {\n    "price_details": {\n      "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj",\n      "product": "prod_z_KmR47xbBdJT8EN"\n    },\n    "type": "price_details",\n    "unit_amount_decimal": "2500"\n  },\n  "proration": false,\n  "proration_details": null,\n  "quantity": 1,\n  "quantity_decimal": "1",\n  "tax_rates": [],\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all invoice items',
    description:
      'Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/list',
    endpoints: [{ method: 'GET', path: '/v1/invoiceitems' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'customer',
                type: 'string',
                description:
                  'The identifier of the customer whose invoice items to return. If none is provided, returns all invoice items.',
              },
              {
                name: 'invoice',
                type: 'string',
                description:
                  'Only return invoice items belonging to this invoice. If none is provided, all invoice items are returned. If specifying an invoice, no customer identifier is needed.',
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
              {
                name: 'pending',
                type: 'boolean',
                description:
                  'Set to <code>true</code> to only show pending invoice items, which are not yet attached to any invoices. Set to <code>false</code> to only show invoice items already attached to invoices. If unspecified, no filter is applied.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return invoice items that were created during the given date interval.',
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
                name: 'customer_account',
                type: 'string',
                description:
                  'The identifier of the account representing the customer whose invoice items to return. If none is provided, returns all invoice items.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> invoice items, starting after invoice item <code>starting_after</code>. Each entry in the array is a separate invoice item object. If no more invoice items are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/invoiceitems' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/invoiceitems?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoiceItems = await zoneless.invoiceItems.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice_items = client.v1.invoice_items.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoiceItems = $zoneless->invoiceItems->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/invoiceitems",\n  "has_more": false,\n  "data": [\n    {\n      "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n      "object": "invoiceitem",\n      "amount": 2500,\n      "currency": "usdc",\n      "customer": "cus_z_KmR4eUfNV2Hib",\n      "customer_account": null,\n      "date": 1721415600,\n      "created": 1721415600,\n      "description": "Studio license",\n      "discountable": true,\n      "discounts": [],\n      "invoice": null,\n      "livemode": false,\n      "metadata": {},\n      "net_amount": null,\n      "parent": null,\n      "period": {\n        "end": 1721415600,\n        "start": 1721415600\n      },\n      "pricing": {\n        "price_details": {\n          "price": "price_z_1QfGHsLkdIwHu7ix1be5Ljaj",\n          "product": "prod_z_KmR47xbBdJT8EN"\n        },\n        "type": "price_details",\n        "unit_amount_decimal": "2500"\n      },\n      "proration": false,\n      "proration_details": null,\n      "quantity": 1,\n      "quantity_decimal": "1",\n      "tax_rates": [],\n      "test_clock": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete an invoice item',
    description:
      "Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.",
    stripeDocsUrl: 'https://docs.stripe.com/api/invoiceitems/delete',
    endpoints: [{ method: 'DELETE', path: '/v1/invoiceitems/:invoiceitem' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: "An object with the deleted invoice item's ID and a deleted flag upon success. Otherwise, this call raises an error, such as if the invoice item has already been deleted.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/invoiceitems/:invoiceitem',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/invoiceitems/ii_z_1QfGHtLkdIwHu7ixBYwjAM42 \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.invoiceItems.del(\n  'ii_z_1QfGHtLkdIwHu7ixBYwjAM42'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.invoice_items.delete("ii_z_1QfGHtLkdIwHu7ixBYwjAM42")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->invoiceItems->delete('ii_z_1QfGHtLkdIwHu7ixBYwjAM42');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ii_z_1QfGHtLkdIwHu7ixBYwjAM42",\n  "object": "invoiceitem",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
