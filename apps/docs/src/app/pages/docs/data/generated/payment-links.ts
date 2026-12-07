// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PAYMENT_LINKS_SUBSECTION: DocSubSection = {
  id: 'payment-links',
  title: 'Payment Links',
  children: [
    { id: 'object', title: 'The Payment Link object' },
    { id: 'create', title: 'Create a payment link' },
    { id: 'update', title: 'Update a payment link' },
    { id: 'retrieve', title: 'Retrieve a payment link' },
    { id: 'list', title: 'List all payment links' },
    { id: 'list-line-items', title: "Retrieve a payment link's line items" },
  ],
};

export const PAYMENT_LINKS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Payment Link object',
    description:
      'A payment link is a shareable URL that takes your customers to a hosted payment page. A payment link can be shared and used multiple times.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/payment_links',
        pageId: 'create',
        title: 'Create a payment link',
      },
      {
        method: 'POST',
        path: '/v1/payment_links/:payment_link',
        pageId: 'update',
        title: 'Update a payment link',
      },
      {
        method: 'GET',
        path: '/v1/payment_links/:payment_link',
        pageId: 'retrieve',
        title: 'Retrieve a payment link',
      },
      {
        method: 'GET',
        path: '/v1/payment_links',
        pageId: 'list',
        title: 'List all payment links',
      },
      {
        method: 'GET',
        path: '/v1/payment_links/:payment_link/line_items',
        pageId: 'list-line-items',
        title: "Retrieve a payment link's line items",
      },
    ],
    events: [
      {
        name: 'payment_link.created',
        type: 'event',
        description: 'Occurs whenever a payment link is created.',
      },
      {
        name: 'payment_link.updated',
        type: 'event',
        description: 'Occurs whenever a payment link is updated.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Share a Payment Link URL with customers so they can pay in USDC through a hosted Checkout page. Each visit creates a new Checkout Session. Listen for session events to fulfill orders.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'When a customer opens a payment link, Zoneless creates a new <a href="/checkout-sessions/object">Checkout Session</a> to render the payment page. Use Checkout Session events such as <code>checkout.session.completed</code> to track payments made through payment links.',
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
                  'Unique identifier for the object. Zoneless Payment Link IDs are prefixed with <code>plink_z_</code>.',
              },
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
                  "Whether the payment link's <code>url</code> is active. If <code>false</code>, customers visiting the URL see a page saying that the link has been deactivated.",
              },
              {
                name: 'after_completion',
                type: 'object',
                description: 'Behavior after the purchase is complete.',
                children: [
                  {
                    name: 'hosted_confirmation',
                    type: 'object',
                    description: 'Configuration when type=hosted_confirmation.',
                    nullable: true,
                    children: [
                      {
                        name: 'custom_message',
                        type: 'string',
                        description:
                          'The custom message displayed to the customer after the purchase is complete.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'redirect',
                    type: 'object',
                    description: 'Configuration when type=redirect.',
                    nullable: true,
                    children: [
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL the customer is redirected to after the purchase is complete.',
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The specified behavior after the purchase is complete.',
                    enumValues: [
                      {
                        value: 'hosted_confirmation',
                        description:
                          'Displays a message on the hosted surface after the purchase is complete.',
                      },
                      {
                        value: 'redirect',
                        description:
                          'Redirects the customer to the specified <code>url</code> after the purchase is complete.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'allow_promotion_codes',
                type: 'boolean',
                description:
                  'Whether user redeemable promotion codes are enabled.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Three-letter ISO currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless settles in USDC on Solana rather than fiat currencies.',
              },
              {
                name: 'line_items',
                type: 'object',
                description:
                  'The line items representing what is being sold. To page through all of them, use the line items endpoint.',
                nullable: true,
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Always <code>list</code>.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each line item.',
                    children: [
                      {
                        name: 'id',
                        type: 'string',
                        description: 'Unique identifier for the line item.',
                      },
                      {
                        name: 'object',
                        type: 'string',
                        description:
                          "String representing the object's type. Always <code>item</code>.",
                      },
                      {
                        name: 'amount_discount',
                        type: 'integer',
                        description:
                          'Total discount amount applied. If no discounts were applied, defaults to 0.',
                      },
                      {
                        name: 'amount_subtotal',
                        type: 'integer',
                        description:
                          'Total before any discounts or taxes are applied.',
                      },
                      {
                        name: 'amount_tax',
                        type: 'integer',
                        description:
                          'Total tax amount applied. If no tax was applied, defaults to 0.',
                      },
                      {
                        name: 'amount_total',
                        type: 'integer',
                        description: 'Total after discounts and taxes.',
                      },
                      {
                        name: 'currency',
                        type: 'string',
                        description:
                          'Three-letter ISO currency code, in lowercase.',
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the object. Defaults to the product name.',
                        nullable: true,
                      },
                      {
                        name: 'discounts',
                        type: 'array of objects',
                        description: 'The discounts applied to the line item.',
                        nullable: true,
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description: 'The amount discounted.',
                          },
                          {
                            name: 'discount',
                            type: 'object',
                            description: 'The discount applied.',
                            children: [
                              {
                                name: 'id',
                                type: 'string',
                                description:
                                  "The ID of the discount object. Discounts can't be fetched by ID. Use expand[]=discounts in API calls to expand discount IDs in an array.",
                              },
                              {
                                name: 'object',
                                type: 'string',
                                description:
                                  "String representing the object's type. Objects of the same type share the same value.",
                              },
                              {
                                name: 'checkout_session',
                                type: 'string',
                                description:
                                  'The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.',
                                nullable: true,
                              },
                              {
                                name: 'customer',
                                type: 'string',
                                description:
                                  'The ID of the customer associated with this discount.',
                                nullable: true,
                              },
                              {
                                name: 'customer_account',
                                type: 'string',
                                description:
                                  'The ID of the account representing the customer associated with this discount.',
                                nullable: true,
                              },
                              {
                                name: 'end',
                                type: 'timestamp',
                                description:
                                  'If the coupon has a duration of repeating, the date that this discount will end. If the coupon has a duration of once or forever, this attribute will be null.',
                                nullable: true,
                              },
                              {
                                name: 'invoice',
                                type: 'string',
                                description:
                                  "The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
                                nullable: true,
                              },
                              {
                                name: 'invoice_item',
                                type: 'string',
                                description:
                                  "The invoice item id (or invoice line item id for invoice line items of type=subscription) that the discount's coupon was applied to.",
                                nullable: true,
                              },
                              {
                                name: 'promotion_code',
                                type: 'string',
                                description:
                                  'The promotion code applied to create this discount.',
                                nullable: true,
                              },
                              {
                                name: 'source',
                                type: 'object',
                                description: 'The source of the discount.',
                                children: [
                                  {
                                    name: 'coupon',
                                    type: 'string',
                                    description:
                                      'The coupon that was redeemed to create this discount.',
                                    nullable: true,
                                  },
                                  {
                                    name: 'type',
                                    type: 'string',
                                    description:
                                      'The source type of the discount.',
                                  },
                                ],
                              },
                              {
                                name: 'start',
                                type: 'timestamp',
                                description:
                                  'Date that the coupon was applied.',
                              },
                              {
                                name: 'subscription',
                                type: 'string',
                                description:
                                  'The subscription that this coupon is applied to, if it is applied to a particular subscription.',
                                nullable: true,
                              },
                              {
                                name: 'subscription_item',
                                type: 'string',
                                description:
                                  'The subscription item that this coupon is applied to, if it is applied to a particular subscription item.',
                                nullable: true,
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs that you can attach to an object.',
                      },
                      {
                        name: 'price',
                        type: 'object',
                        description:
                          'The <a href="/prices/object">Price</a> object used to generate the line item.',
                        nullable: true,
                        enumNote:
                          'See the <a href="/prices/object">Price object</a>.',
                      },
                      {
                        name: 'quantity',
                        type: 'integer',
                        description:
                          'The quantity of products being purchased.',
                        nullable: true,
                      },
                      {
                        name: 'taxes',
                        type: 'array of objects',
                        description: 'The taxes applied to the line item.',
                        nullable: true,
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description: 'Amount of tax applied for this rate.',
                          },
                          {
                            name: 'rate',
                            type: 'object',
                            description: 'The tax rate applied.',
                            children: [
                              {
                                name: 'id',
                                type: 'string',
                                description:
                                  'Unique identifier for the object.',
                              },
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
                                  'Defaults to <code>true</code>. When set to <code>false</code>, this tax rate cannot be used with new applications, but will still work for subscriptions and invoices that already have it set.',
                              },
                              {
                                name: 'country',
                                type: 'string',
                                description:
                                  'Two-letter country code (ISO 3166-1 alpha-2).',
                                nullable: true,
                              },
                              {
                                name: 'created',
                                type: 'timestamp',
                                description:
                                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
                              },
                              {
                                name: 'description',
                                type: 'string',
                                description:
                                  'An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.',
                                nullable: true,
                              },
                              {
                                name: 'display_name',
                                type: 'string',
                                description:
                                  'The display name of the tax rate as it will appear to your customer on their receipt email, PDF, and the hosted invoice page.',
                              },
                              {
                                name: 'inclusive',
                                type: 'boolean',
                                description:
                                  'Whether this tax rate is inclusive or exclusive.',
                              },
                              {
                                name: 'jurisdiction',
                                type: 'string',
                                description:
                                  "The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.",
                                nullable: true,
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
                                name: 'percentage',
                                type: 'float',
                                description: 'Tax rate percentage out of 100.',
                              },
                              {
                                name: 'state',
                                type: 'string',
                                description:
                                  'ISO 3166-2 subdivision code, without country prefix. For example, "NY" for New York, United States.',
                                nullable: true,
                              },
                              {
                                name: 'tax_type',
                                type: 'string',
                                description:
                                  'The high-level tax type, such as <code>vat</code> or <code>sales_tax</code>.',
                                nullable: true,
                                enumNote:
                                  '<strong>Difference from Stripe:</strong> Stripe supports many jurisdiction-specific <code>tax_type</code> values. Zoneless keeps this as a plain string for maintainability.',
                              },
                            ],
                          },
                          {
                            name: 'taxability_reason',
                            type: 'enum',
                            description:
                              'The reasoning behind this tax, for example, if the product is tax exempt.',
                            nullable: true,
                            enumValues: [
                              'customer_exempt',
                              'not_collecting',
                              'not_subject_to_tax',
                              'not_supported',
                              'portion_product_exempt',
                              'portion_reduced_rated',
                              'portion_standard_rated',
                              'product_exempt',
                              'product_exempt_holiday',
                              'proportionally_rated',
                              'reduced_rated',
                              'reverse_charge',
                              'standard_rated',
                              'taxable_basis_reduced',
                              'zero_rated',
                            ],
                          },
                          {
                            name: 'taxable_amount',
                            type: 'integer',
                            description:
                              'The amount on which tax is calculated, in the smallest currency unit.',
                            nullable: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'has_more',
                    type: 'boolean',
                    description:
                      'True if this list has another page of items after this one that can be fetched.',
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: 'The URL where this list can be accessed.',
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
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.',
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that customers can use. When <code>null</code>, relevant payment methods enabled in your payment method settings are shown dynamically.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless currently accepts <code>crypto</code> (USDC on Solana) rather than cards or other fiat rails.',
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The public URL that can be shared with customers.',
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
              },
              {
                name: 'url_slug',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Opaque slug used in the public payment link URL (<code>/b/{url_slug}</code>). Distinct from <code>id</code> so shareable links do not expose the API object ID.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'timestamp',
                description:
                  '<strong>Zoneless extension:</strong> Time at which the object was created. Measured in seconds since the Unix epoch.',
                enumNote:
                  "Not documented on Stripe's Payment Link object; stored for list pagination.",
              },
              {
                name: 'application',
                type: 'string',
                description:
                  'The ID of the Connect application that created the Payment Link.',
                nullable: true,
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account.",
                nullable: true,
              },
              {
                name: 'application_fee_percent',
                type: 'float',
                description:
                  "The percentage of the subscription invoice total that will be transferred to the application owner's account.",
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Configuration details for automatic tax collection.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      "If <code>true</code>, tax is calculated automatically using the customer's location.",
                  },
                  {
                    name: 'liability',
                    type: 'object',
                    description: "The account that's liable for tax.",
                    nullable: true,
                    children: [
                      {
                        name: 'account',
                        type: 'string',
                        description:
                          'The connected account being referenced when type is account.',
                        nullable: true,
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description: 'Type of the account referenced.',
                        enumValues: ['account', 'self'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'billing_address_collection',
                type: 'enum',
                description:
                  "Configuration for collecting the customer's billing address. Defaults to <code>auto</code>.",
                enumValues: [
                  {
                    value: 'auto',
                    description:
                      'Checkout only collects the billing address when necessary.',
                  },
                  {
                    value: 'required',
                    description:
                      "Checkout always collects the customer's billing address.",
                  },
                ],
              },
              {
                name: 'consent_collection',
                type: 'object',
                description:
                  'When set, provides configuration to gather active consent from customers.',
                nullable: true,
                children: [
                  {
                    name: 'payment_method_reuse_agreement',
                    type: 'object',
                    description:
                      'Settings related to the payment method reuse text shown in the Checkout UI.',
                    nullable: true,
                    children: [
                      {
                        name: 'position',
                        type: 'enum',
                        description:
                          'Determines the position and visibility of the payment method reuse agreement in the UI.',
                        enumValues: ['auto', 'hidden'],
                      },
                    ],
                  },
                  {
                    name: 'promotions',
                    type: 'enum',
                    description:
                      'If set to <code>auto</code>, enables collection of customer consent for promotional communications.',
                    nullable: true,
                    enumValues: ['none', 'auto'],
                  },
                  {
                    name: 'terms_of_service',
                    type: 'enum',
                    description:
                      'If set to <code>required</code>, customers must accept the terms of service before paying. If set to <code>none</code>, no checkbox is shown.',
                    nullable: true,
                    enumValues: ['none', 'required'],
                  },
                ],
              },
              {
                name: 'custom_fields',
                type: 'array of objects',
                description:
                  'Collect additional information from your customer using custom fields. Up to 3 fields are supported.',
                children: [
                  {
                    name: 'dropdown',
                    type: 'object',
                    description: 'Configuration for type=dropdown fields.',
                    nullable: true,
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that pre-fills on the payment page.',
                        nullable: true,
                      },
                      {
                        name: 'options',
                        type: 'array of objects',
                        description:
                          'The options available for the customer to select. Up to 200 options allowed.',
                        children: [
                          {
                            name: 'label',
                            type: 'string',
                            description:
                              'The label for the option, displayed to the customer. Up to 100 characters.',
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description:
                              'The value for this option, not displayed to the customer. Must be unique, alphanumeric, and up to 100 characters.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description:
                      'String of your choice that your integration can use to reconcile this field. Must be unique, alphanumeric, and up to 200 characters.',
                  },
                  {
                    name: 'label',
                    type: 'object',
                    description:
                      'The label for the field, displayed to the customer.',
                    children: [
                      {
                        name: 'custom',
                        type: 'string',
                        description:
                          'Custom text for the label, displayed to the customer. Up to 50 characters.',
                        nullable: true,
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description: 'The type of the label.',
                      },
                    ],
                  },
                  {
                    name: 'numeric',
                    type: 'object',
                    description: 'Configuration for type=numeric fields.',
                    nullable: true,
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that pre-fills the field on the payment page.',
                        nullable: true,
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                        nullable: true,
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'optional',
                    type: 'boolean',
                    description:
                      'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.',
                  },
                  {
                    name: 'text',
                    type: 'object',
                    description: 'Configuration for type=text fields.',
                    nullable: true,
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that pre-fills the field on the payment page.',
                        nullable: true,
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                        nullable: true,
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description: 'The type of the field.',
                    enumValues: ['dropdown', 'numeric', 'text'],
                  },
                ],
              },
              {
                name: 'custom_text',
                type: 'object',
                description:
                  'Display additional text for your customers using custom text.',
                children: [
                  {
                    name: 'after_submit',
                    type: 'object',
                    description:
                      'Custom text displayed after the payment confirmation button.',
                    nullable: true,
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display.',
                      },
                    ],
                  },
                  {
                    name: 'shipping_address',
                    type: 'object',
                    description:
                      'Custom text displayed alongside shipping address collection.',
                    nullable: true,
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display.',
                      },
                    ],
                  },
                  {
                    name: 'submit',
                    type: 'object',
                    description:
                      'Custom text displayed alongside the payment confirmation button.',
                    nullable: true,
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display.',
                      },
                    ],
                  },
                  {
                    name: 'terms_of_service_acceptance',
                    type: 'object',
                    description:
                      'Custom text displayed in place of the default terms of service agreement text.',
                    nullable: true,
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'customer_creation',
                type: 'enum',
                description:
                  'Configuration for Customer creation during checkout.',
                enumValues: [
                  {
                    value: 'always',
                    description:
                      'The Checkout Session always creates a Customer when confirmation is attempted.',
                  },
                  {
                    value: 'if_required',
                    description:
                      '(Default) The Checkout Session only creates a Customer if one is required for confirmation.',
                  },
                ],
              },
              {
                name: 'inactive_message',
                type: 'string',
                description:
                  'The custom message displayed to a customer when a payment link is no longer active.',
                nullable: true,
              },
              {
                name: 'invoice_creation',
                type: 'object',
                description:
                  'Configuration for creating an invoice for payment-mode payment links.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Enable creating an invoice on successful payment.',
                  },
                  {
                    name: 'invoice_data',
                    type: 'object',
                    description:
                      'Configuration for the invoice. Default invoice values are used if unspecified.',
                    nullable: true,
                    children: [
                      {
                        name: 'account_tax_ids',
                        type: 'array of strings',
                        description:
                          'The account tax IDs associated with the invoice.',
                        nullable: true,
                      },
                      {
                        name: 'custom_fields',
                        type: 'array of objects',
                        description: 'Custom fields displayed on the invoice.',
                        nullable: true,
                        children: [
                          {
                            name: 'name',
                            type: 'string',
                            description: 'The name of the custom field.',
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description: 'The value of the custom field.',
                          },
                        ],
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the object.',
                        nullable: true,
                      },
                      {
                        name: 'footer',
                        type: 'string',
                        description: 'Footer displayed on the invoice.',
                        nullable: true,
                      },
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        nullable: true,
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when type is account.',
                            nullable: true,
                            tooltip: {
                              label: 'Expandable',
                              content:
                                'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                            },
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            enumValues: ['account', 'self'],
                          },
                        ],
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs that you can attach to an object.',
                        nullable: true,
                      },
                      {
                        name: 'rendering_options',
                        type: 'object',
                        description: 'Options for invoice PDF rendering.',
                        nullable: true,
                        children: [
                          {
                            name: 'amount_tax_display',
                            type: 'string',
                            description:
                              'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.',
                            nullable: true,
                          },
                          {
                            name: 'template',
                            type: 'string',
                            description:
                              'ID of the invoice rendering template to be used for the generated invoice.',
                            nullable: true,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'managed_payments',
                type: 'object',
                description:
                  'Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether Managed Payments is enabled for this transaction.',
                  },
                ],
              },
              {
                name: 'name_collection',
                type: 'object',
                description:
                  'Details on the state of name collection for the payment link.',
                nullable: true,
                children: [
                  {
                    name: 'business',
                    type: 'object',
                    description:
                      "The settings applied for collecting a business's name.",
                    nullable: true,
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Indicates whether business name collection is enabled.',
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer is required to complete the field before checking out. Defaults to false.',
                      },
                    ],
                  },
                  {
                    name: 'individual',
                    type: 'object',
                    description:
                      "The settings applied for collecting an individual's name.",
                    nullable: true,
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Indicates whether individual name collection is enabled.',
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer is required to complete the field before checking out. Defaults to false.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description: 'The account on behalf of which to charge.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'optional_items',
                type: 'array of objects',
                description:
                  'The optional items presented to the customer at checkout.',
                nullable: true,
                enumNote:
                  'Stripe does not publicly document the nested shape of this field.',
              },
              {
                name: 'payment_intent_data',
                type: 'object',
                description:
                  'Parameters passed to PaymentIntent creation during checkout.',
                nullable: true,
                children: [
                  {
                    name: 'capture_method',
                    type: 'enum',
                    description:
                      "Indicates when funds will be captured from the customer's account.",
                    nullable: true,
                    enumValues: ['manual', 'automatic', 'automatic_async'],
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description: 'An arbitrary string attached to the object.',
                    nullable: true,
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.',
                  },
                  {
                    name: 'setup_future_usage',
                    type: 'enum',
                    description:
                      'Indicates that you intend to make future payments with the payment method collected during checkout.',
                    nullable: true,
                    enumValues: ['off_session', 'on_session'],
                  },
                  {
                    name: 'statement_descriptor',
                    type: 'string',
                    description:
                      'Text retained for API compatibility as a statement descriptor.',
                    nullable: true,
                  },
                  {
                    name: 'statement_descriptor_suffix',
                    type: 'string',
                    description:
                      'Suffix retained for API compatibility with statement descriptors.',
                    nullable: true,
                  },
                  {
                    name: 'transfer_group',
                    type: 'string',
                    description:
                      'A string that identifies the resulting payment as part of a group.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'payment_method_collection',
                type: 'enum',
                description:
                  'Configuration for collecting a payment method during checkout. Defaults to <code>always</code>.',
                enumValues: [
                  {
                    value: 'always',
                    description:
                      'The Checkout Session always collects a PaymentMethod.',
                  },
                  {
                    value: 'if_required',
                    description:
                      'The Checkout Session only collects a PaymentMethod if there is an amount due.',
                  },
                ],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description: 'Payment-method-specific configuration.',
                nullable: true,
                enumNote:
                  'Stripe defines many per-payment-method-type option bags here that are specific to fiat payment rails. Zoneless only accepts USDC wallet payments; the documented <code>card</code> restrictions shape is retained for API parity.',
                children: [
                  {
                    name: 'card',
                    type: 'object',
                    description:
                      'Configuration for <code>card</code> payment methods, retained for API parity.',
                    nullable: true,
                    children: [
                      {
                        name: 'restrictions',
                        type: 'object',
                        description:
                          'Restrictions to apply to the card payment method.',
                        nullable: true,
                        children: [
                          {
                            name: 'brands_blocked',
                            type: 'array of enums',
                            description: 'The card brands to block.',
                            enumValues: [
                              'american_express',
                              'discover_global_network',
                              'mastercard',
                              'visa',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'phone_number_collection',
                type: 'object',
                description:
                  'Controls phone number collection settings during checkout.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'If <code>true</code>, a phone number is collected during checkout.',
                  },
                ],
              },
              {
                name: 'restrictions',
                type: 'object',
                description:
                  'Settings that restrict the usage of a payment link.',
                nullable: true,
                children: [
                  {
                    name: 'completed_sessions',
                    type: 'object',
                    description:
                      'Configuration for the completed_sessions restriction type.',
                    children: [
                      {
                        name: 'count',
                        type: 'integer',
                        description:
                          'The current number of checkout sessions that have been completed on the payment link toward the restriction limit.',
                      },
                      {
                        name: 'limit',
                        type: 'integer',
                        description:
                          'The maximum number of checkout sessions that can be completed for this restriction.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'shipping_address_collection',
                type: 'object',
                description:
                  "Configuration for collecting the customer's shipping address.",
                nullable: true,
                children: [
                  {
                    name: 'allowed_countries',
                    type: 'array of strings',
                    description:
                      'Two-letter ISO country codes representing which countries Checkout should offer as shipping locations.',
                    enumNote:
                      'Stripe defines ~240 supported country codes here; kept as a plain string array for maintainability.',
                  },
                ],
              },
              {
                name: 'shipping_options',
                type: 'array of objects',
                description:
                  'The shipping rate options applied to sessions created by this payment link.',
                children: [
                  {
                    name: 'shipping_amount',
                    type: 'integer',
                    description:
                      'A non-negative integer in the smallest currency unit representing how much to charge.',
                  },
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the Shipping Rate to use for this shipping option.',
                  },
                ],
              },
              {
                name: 'submit_type',
                type: 'enum',
                description:
                  'Indicates the type of transaction being performed, which customizes relevant text on the page such as the submit button.',
                enumValues: [
                  {
                    value: 'auto',
                    description:
                      'Default value. <code>pay</code> is used in all scenarios.',
                  },
                  {
                    value: 'book',
                    description: 'Recommended when offering bookings.',
                  },
                  {
                    value: 'donate',
                    description: 'Recommended when accepting donations.',
                  },
                  {
                    value: 'pay',
                    description: 'Submit button uses a buy-style label.',
                  },
                  {
                    value: 'subscribe',
                    description: 'Submit button uses a subscribe-style label.',
                  },
                ],
              },
              {
                name: 'subscription_data',
                type: 'object',
                description:
                  'When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use <code>subscription_data</code>.',
                nullable: true,
                children: [
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      "The subscription's description, meant to be displayable to the customer.",
                    nullable: true,
                  },
                  {
                    name: 'invoice_settings',
                    type: 'object',
                    description:
                      'All invoices are billed using the specified settings.',
                    children: [
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when type is account.',
                            nullable: true,
                            tooltip: {
                              label: 'Expandable',
                              content:
                                'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                            },
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            enumValues: ['account', 'self'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.',
                  },
                  {
                    name: 'trial_period_days',
                    type: 'integer',
                    description:
                      'Integer representing the number of trial period days before the customer is charged for the first time.',
                    nullable: true,
                  },
                  {
                    name: 'trial_settings',
                    type: 'object',
                    description: 'Settings related to subscription trials.',
                    nullable: true,
                    children: [
                      {
                        name: 'end_behavior',
                        type: 'object',
                        description:
                          'Defines how the subscription should behave when the free trial ends.',
                        children: [
                          {
                            name: 'missing_payment_method',
                            type: 'enum',
                            description:
                              'Indicates how the subscription should change when the trial ends if the user did not provide a payment method.',
                            enumValues: ['cancel', 'create_invoice', 'pause'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'tax_id_collection',
                type: 'object',
                description:
                  'Details on the state of tax ID collection for the payment link.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether tax ID collection is enabled for the session.',
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount in the smallest currency unit that will be transferred to the destination account. By default, the entire amount is transferred.',
                    nullable: true,
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The connected account receiving the transfer.',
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
        ],
        right: [
          {
            type: 'object',
            title: 'THE PAYMENT LINK OBJECT',
            code: '{\n  "id": "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n  "object": "payment_link",\n  "active": true,\n  "created": 1725123600,\n  "after_completion": {\n    "hosted_confirmation": {\n      "custom_message": null\n    },\n    "redirect": null,\n    "type": "hosted_confirmation"\n  },\n  "allow_promotion_codes": false,\n  "application": null,\n  "application_fee_amount": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null\n  },\n  "billing_address_collection": "auto",\n  "consent_collection": null,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer_creation": "if_required",\n  "inactive_message": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "name_collection": null,\n  "on_behalf_of": null,\n  "optional_items": null,\n  "payment_intent_data": null,\n  "payment_method_collection": "always",\n  "payment_method_options": null,\n  "payment_method_types": [\n    "crypto"\n  ],\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "restrictions": null,\n  "shipping_address_collection": null,\n  "shipping_options": [],\n  "submit_type": "auto",\n  "subscription_data": null,\n  "tax_id_collection": {\n    "enabled": false\n  },\n  "transfer_data": null,\n  "url": "https://pay.yourdomain.com/b/n4k8m2p7q1",\n  "url_slug": "n4k8m2p7q1",\n  "platform_account": "acct_z_Platform123abc",\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a payment link',
    description: 'Creates a payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/create',
    endpoints: [{ method: 'POST', path: '/v1/payment_links' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Recommended flow: ',
            text: 'Create a <a href="/prices/object">Price</a> for each item you sell, then reference its ID from <code>line_items</code>. Share the returned <code>url</code> with customers to begin checkout.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'line_items',
                type: 'array of objects',
                description:
                  'The line items representing what is being sold. Up to 20 line items are supported.',
                required: true,
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      "When set, provides configuration for this item's quantity to be adjusted by the customer during checkout.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to allow the customer to adjust the line item quantity at checkout.',
                        required: true,
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum quantity the customer can purchase. Must be between 1 and 999999.',
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum quantity the customer can purchase. Must be 0 or greater.',
                      },
                    ],
                  },
                  {
                    name: 'price',
                    type: 'string',
                    description:
                      'The ID of the Price object. One of <code>price</code> or <code>price_data</code> is required.',
                  },
                  {
                    name: 'price_data',
                    type: 'object',
                    description:
                      'Data used to generate a new Price object inline for this line item.',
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
                          'The ID of the product this price belongs to. Pass this or <code>product_data</code>.',
                      },
                      {
                        name: 'product_data',
                        type: 'object',
                        description:
                          'Data used to generate a new Product object inline.',
                        children: [
                          {
                            name: 'description',
                            type: 'string',
                            description:
                              'The product description, meant to be displayable to the customer.',
                          },
                          {
                            name: 'images',
                            type: 'array of strings',
                            description:
                              'A list of up to 8 image URLs, meant to be displayable to the customer.',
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
                              'The product name, meant to be displayable to the customer.',
                            required: true,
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
                              'A label that represents units of this product. The maximum length is 12 characters.',
                          },
                        ],
                      },
                      {
                        name: 'recurring',
                        type: 'object',
                        description:
                          'The recurring components of a price used for subscription-mode line items.',
                        children: [
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'The frequency at which a subscription is billed. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
                            required: true,
                            enumValues: [
                              {
                                value: 'hour',
                                description:
                                  '<strong>Zoneless extension:</strong>',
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
                              'The number of intervals between subscription billings. Defaults to 1.',
                          },
                        ],
                      },
                      {
                        name: 'tax_behavior',
                        type: 'enum',
                        description:
                          'Specifies whether the price is considered inclusive of taxes or exclusive of taxes.',
                        enumValues: ['exclusive', 'inclusive', 'unspecified'],
                      },
                      {
                        name: 'unit_amount',
                        type: 'integer',
                        description:
                          'A non-negative integer in the smallest currency unit representing the amount to charge. For USDC this is cents (100 = 1 USDC).',
                      },
                      {
                        name: 'unit_amount_decimal',
                        type: 'string',
                        description:
                          'Same as <code>unit_amount</code>, but accepts a decimal string with at most 12 decimal places.',
                      },
                    ],
                  },
                  {
                    name: 'quantity',
                    type: 'integer',
                    description:
                      'The quantity of the line item being purchased.',
                    required: true,
                  },
                ],
              },
              {
                name: 'after_completion',
                type: 'object',
                description: 'Behavior after the purchase is complete.',
                children: [
                  {
                    name: 'hosted_confirmation',
                    type: 'object',
                    description:
                      'Configuration when <code>type=hosted_confirmation</code>.',
                    children: [
                      {
                        name: 'custom_message',
                        type: 'string',
                        description:
                          'A custom message to display to the customer after the purchase is complete. Up to 500 characters.',
                      },
                    ],
                  },
                  {
                    name: 'redirect',
                    type: 'object',
                    description:
                      'Configuration when <code>type=redirect</code>.',
                    children: [
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL the customer is redirected to after the purchase is complete.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The behavior after the purchase is complete. Either <code>redirect</code> or <code>hosted_confirmation</code>.',
                    required: true,
                    enumValues: ['hosted_confirmation', 'redirect'],
                  },
                ],
              },
              {
                name: 'allow_promotion_codes',
                type: 'boolean',
                description: 'Enables user redeemable promotion codes.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  "Currency code, in lowercase. Must be supported by each line item's price. Defaults to <code>usdc</code>.",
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
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that customers can use. Defaults to your payment method settings when omitted.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account. Can only be applied when there are no line items with recurring prices.",
              },
              {
                name: 'application_fee_percent',
                type: 'float',
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account. There must be at least 1 line item with a recurring price to use this field.",
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description: 'Configuration for automatic tax collection.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description: 'Whether tax is computed automatically.',
                    required: true,
                  },
                  {
                    name: 'liability',
                    type: 'object',
                    description: "The account that's liable for tax.",
                    children: [
                      {
                        name: 'account',
                        type: 'string',
                        description:
                          'The connected account being referenced when <code>type</code> is <code>account</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description: 'Type of the account referenced.',
                        required: true,
                        enumValues: ['account', 'self'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'billing_address_collection',
                type: 'enum',
                description:
                  "Configuration for collecting the customer's billing address. Defaults to <code>auto</code>.",
                enumValues: ['auto', 'required'],
              },
              {
                name: 'consent_collection',
                type: 'object',
                description:
                  'Configure fields to gather active consent from customers.',
                children: [
                  {
                    name: 'payment_method_reuse_agreement',
                    type: 'object',
                    description:
                      'If set to <code>hidden</code>, hides legal text related to the reuse of a payment method.',
                    children: [
                      {
                        name: 'position',
                        type: 'enum',
                        description:
                          'Determines the position and visibility of the payment method reuse agreement.',
                        required: true,
                        enumValues: ['auto', 'hidden'],
                      },
                    ],
                  },
                  {
                    name: 'promotions',
                    type: 'enum',
                    description:
                      'If set to <code>auto</code>, enables collection of customer consent for promotional communications.',
                    enumValues: ['auto', 'none'],
                  },
                  {
                    name: 'terms_of_service',
                    type: 'enum',
                    description:
                      'If set to <code>required</code>, customers must accept the terms of service before paying.',
                    enumValues: ['none', 'required'],
                  },
                ],
              },
              {
                name: 'custom_fields',
                type: 'array of objects',
                description:
                  'Collect additional information from your customer using custom fields. Up to 3 fields are supported.',
                nullable: true,
                children: [
                  {
                    name: 'dropdown',
                    type: 'object',
                    description:
                      'Configuration for <code>type=dropdown</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page. Must match a <code>value</code> in the <code>options</code> array.',
                      },
                      {
                        name: 'options',
                        type: 'array of objects',
                        description:
                          'The options available for the customer to select. Up to 200 options.',
                        required: true,
                        children: [
                          {
                            name: 'label',
                            type: 'string',
                            description:
                              'The label for the option, displayed to the customer. Up to 100 characters.',
                            required: true,
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description:
                              'The value for this option, not displayed to the customer. Up to 100 characters.',
                            required: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description:
                      'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
                    required: true,
                  },
                  {
                    name: 'label',
                    type: 'object',
                    description:
                      'The label for the field, displayed to the customer.',
                    required: true,
                    children: [
                      {
                        name: 'custom',
                        type: 'string',
                        description:
                          'Custom text for the label, displayed to the customer. Up to 50 characters.',
                        required: true,
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'The type of the label. Only <code>custom</code> is supported.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'numeric',
                    type: 'object',
                    description:
                      'Configuration for <code>type=numeric</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page.',
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                      },
                    ],
                  },
                  {
                    name: 'optional',
                    type: 'boolean',
                    description:
                      'Whether the customer can complete the Checkout Session without filling in this field. Defaults to <code>false</code>.',
                  },
                  {
                    name: 'text',
                    type: 'object',
                    description:
                      'Configuration for <code>type=text</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page.',
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The type of the field. One of <code>dropdown</code>, <code>numeric</code>, or <code>text</code>.',
                    required: true,
                    enumValues: ['dropdown', 'numeric', 'text'],
                  },
                ],
              },
              {
                name: 'custom_text',
                type: 'object',
                description:
                  'Display additional text for your customers using custom text.',
                children: [
                  {
                    name: 'after_submit',
                    type: 'object',
                    description:
                      'Custom text displayed after the payment confirmation button.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'shipping_address',
                    type: 'object',
                    description:
                      'Custom text displayed alongside shipping address collection.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'submit',
                    type: 'object',
                    description:
                      'Custom text displayed alongside the payment confirmation button.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'terms_of_service_acceptance',
                    type: 'object',
                    description:
                      'Custom text displayed in place of the default terms of service agreement text.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'customer_creation',
                type: 'enum',
                description:
                  'Configures whether Checkout Sessions created by this payment link create a Customer.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'inactive_message',
                type: 'string',
                description:
                  'The custom message displayed to a customer when a payment link is no longer active. Up to 500 characters.',
                nullable: true,
              },
              {
                name: 'invoice_creation',
                type: 'object',
                description:
                  'Generate a post-purchase Invoice for one-time payments.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>true</code> to enable invoice creation.',
                    required: true,
                  },
                  {
                    name: 'invoice_data',
                    type: 'object',
                    description:
                      'Parameters passed when creating invoices for this Session.',
                    children: [
                      {
                        name: 'account_tax_ids',
                        type: 'array of strings',
                        description:
                          'The account tax IDs associated with the invoice.',
                      },
                      {
                        name: 'custom_fields',
                        type: 'array of objects',
                        description:
                          'Custom fields to be displayed on the invoice.',
                        children: [
                          {
                            name: 'name',
                            type: 'string',
                            description:
                              'The name of the custom field. Maximum length is 40 characters.',
                            required: true,
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description:
                              'The value of the custom field. Maximum length is 140 characters.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the invoice.',
                      },
                      {
                        name: 'footer',
                        type: 'string',
                        description: 'Footer displayed on the invoice.',
                      },
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when <code>type</code> is <code>account</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            required: true,
                            enumValues: ['account', 'self'],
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
                        name: 'rendering_options',
                        type: 'object',
                        description: 'Options for invoice PDF rendering.',
                        children: [
                          {
                            name: 'amount_tax_display',
                            type: 'enum',
                            description:
                              'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.',
                            enumValues: [
                              'exclude_tax',
                              'include_inclusive_tax',
                            ],
                          },
                          {
                            name: 'template',
                            type: 'string',
                            description:
                              'ID of the invoice rendering template to use for this invoice.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'managed_payments',
                type: 'object',
                description:
                  'Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>true</code> to enable Managed Payments.',
                  },
                ],
              },
              {
                name: 'name_collection',
                type: 'object',
                description:
                  "Controls settings applied for collecting the customer's name.",
                nullable: true,
                children: [
                  {
                    name: 'business',
                    type: 'object',
                    description: "Settings for collecting a business's name.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to collect this name.',
                        required: true,
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer can leave the field empty. Defaults to <code>false</code>.',
                      },
                    ],
                  },
                  {
                    name: 'individual',
                    type: 'object',
                    description:
                      "Settings for collecting an individual's name.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to collect this name.',
                        required: true,
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer can leave the field empty. Defaults to <code>false</code>.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description: 'The account on behalf of which to charge.',
              },
              {
                name: 'optional_items',
                type: 'array of objects',
                description:
                  'A list of optional items the customer can add to their order at checkout. Maximum of 10 optional items, and a maximum of 20 combined line items and optional items.',
                nullable: true,
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      'When set, provides configuration for the customer to adjust the quantity of the item.',
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to allow the customer to adjust the line item quantity at checkout.',
                        required: true,
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum quantity the customer can purchase. Must be between 1 and 999999.',
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum quantity the customer can purchase. Must be 0 or greater.',
                      },
                    ],
                  },
                  {
                    name: 'price',
                    type: 'string',
                    description: 'The ID of the price object.',
                    required: true,
                  },
                  {
                    name: 'quantity',
                    type: 'integer',
                    description:
                      'The initial quantity of the line item created when the item is checked out.',
                    required: true,
                  },
                ],
              },
              {
                name: 'payment_intent_data',
                type: 'object',
                description:
                  'A subset of parameters passed to PaymentIntent creation for Checkout Sessions in <code>payment</code> mode.',
                children: [
                  {
                    name: 'capture_method',
                    type: 'enum',
                    description:
                      "Controls when funds are captured from the customer's account.",
                    enumValues: ['automatic', 'automatic_async', 'manual'],
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the object. Often useful for displaying to users.',
                    nullable: true,
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.',
                  },
                  {
                    name: 'setup_future_usage',
                    type: 'enum',
                    description:
                      'Indicates that you intend to make future payments with the payment method collected during checkout.',
                    enumValues: ['off_session', 'on_session'],
                  },
                  {
                    name: 'statement_descriptor',
                    type: 'string',
                    description:
                      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters.',
                    nullable: true,
                  },
                  {
                    name: 'statement_descriptor_suffix',
                    type: 'string',
                    description:
                      'Suffix retained for API compatibility with statement descriptors.',
                    nullable: true,
                  },
                  {
                    name: 'transfer_group',
                    type: 'string',
                    description:
                      'A string that identifies the resulting payment as part of a group.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'payment_method_collection',
                type: 'enum',
                description:
                  'Specify whether Checkout should collect a payment method. When set to <code>if_required</code>, Checkout does not collect a payment method when the total due is 0. Can only be set in subscription mode. Defaults to <code>always</code>.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description: 'Payment-method-specific configuration.',
                nullable: true,
                children: [
                  {
                    name: 'card',
                    type: 'object',
                    description:
                      'Configuration for <code>card</code> payment methods, retained for API parity.',
                    children: [
                      {
                        name: 'restrictions',
                        type: 'object',
                        description:
                          'Restrictions to apply to the card payment method.',
                        children: [
                          {
                            name: 'brands_blocked',
                            type: 'array of enums',
                            description: 'The card brands to block.',
                            enumValues: [
                              'american_express',
                              'discover_global_network',
                              'mastercard',
                              'visa',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Configuration applied to crypto (USDC wallet) payment attempts.',
                    children: [
                      {
                        name: 'setup_future_usage',
                        type: 'string',
                        description:
                          'Indicates that you intend to make future payments with this payment method. <code>none</code> uses it for a single payment.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'phone_number_collection',
                type: 'object',
                description:
                  'Controls phone number collection settings during checkout.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      "Set to <code>true</code> to collect the customer's phone number.",
                    required: true,
                  },
                ],
              },
              {
                name: 'restrictions',
                type: 'object',
                description:
                  'Settings that restrict the usage of a payment link.',
                nullable: true,
                children: [
                  {
                    name: 'completed_sessions',
                    type: 'object',
                    description:
                      'Configuration for the <code>completed_sessions</code> restriction type.',
                    required: true,
                    children: [
                      {
                        name: 'limit',
                        type: 'integer',
                        description:
                          'The maximum number of checkout sessions that can be completed for this restriction.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'shipping_address_collection',
                type: 'object',
                description:
                  "Configuration for collecting the customer's shipping address.",
                nullable: true,
                children: [
                  {
                    name: 'allowed_countries',
                    type: 'array of strings',
                    description:
                      'Two-letter country codes representing which countries Checkout should offer as shipping locations.',
                    required: true,
                  },
                ],
              },
              {
                name: 'shipping_options',
                type: 'array of objects',
                description:
                  'The shipping rate options to apply to Checkout Sessions created by this payment link.',
                children: [
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the Shipping Rate to use for this shipping option.',
                  },
                ],
              },
              {
                name: 'submit_type',
                type: 'enum',
                description:
                  'Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button.',
                enumValues: ['auto', 'book', 'donate', 'pay', 'subscribe'],
              },
              {
                name: 'subscription_data',
                type: 'object',
                description:
                  'When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use <code>subscription_data</code>.',
                children: [
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      "The subscription's description, meant to be displayable to the customer. Up to 500 characters.",
                  },
                  {
                    name: 'invoice_settings',
                    type: 'object',
                    description:
                      'All invoices will be billed using the specified settings.',
                    children: [
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when <code>type</code> is <code>account</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            required: true,
                            enumValues: ['account', 'self'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.',
                  },
                  {
                    name: 'trial_period_days',
                    type: 'integer',
                    description:
                      'Integer representing the number of trial period days before the customer is charged for the first time. Must be at least 1.',
                  },
                  {
                    name: 'trial_settings',
                    type: 'object',
                    description: 'Settings related to subscription trials.',
                    children: [
                      {
                        name: 'end_behavior',
                        type: 'object',
                        description:
                          'Defines how the subscription behaves when the trial ends.',
                        required: true,
                        children: [
                          {
                            name: 'missing_payment_method',
                            type: 'enum',
                            description:
                              'Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.',
                            required: true,
                            enumValues: ['cancel', 'create_invoice', 'pause'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'tax_id_collection',
                type: 'object',
                description: 'Controls tax ID collection during checkout.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>true</code> to collect a tax ID.',
                    required: true,
                  },
                  {
                    name: 'required',
                    type: 'enum',
                    description:
                      'Indicates whether a tax ID is required on the payment page.',
                    enumValues: ['if_supported', 'never'],
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount that will be transferred automatically when the payment succeeds. If no amount is set, the full amount is transferred. For USDC this is cents (100 = 1 USDC).',
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'ID of an existing connected account where funds from the payment will be transferred.',
                    required: true,
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          { type: 'paragraph', text: 'Returns the payment link.', html: true },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payment_links' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_links \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "line_items": [\n      {\n        "price": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n        "quantity": 1\n      }\n    ]\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentLink = await zoneless.paymentLinks.create({\n  line_items: [\n    {\n      price: 'price_z_1RqEsLkdIwHu7ix7Ssho8Cl',\n      quantity: 1,\n    },\n  ],\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_link = client.v1.payment_links.create({\n  "line_items": [{"price": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl", "quantity": 1}],\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentLink = $zoneless->paymentLinks->create([\n  'line_items' => [\n    [\n      'price' => 'price_z_1RqEsLkdIwHu7ix7Ssho8Cl',\n      'quantity' => 1,\n    ],\n  ],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n  "object": "payment_link",\n  "active": true,\n  "created": 1725123600,\n  "after_completion": {\n    "hosted_confirmation": {\n      "custom_message": null\n    },\n    "redirect": null,\n    "type": "hosted_confirmation"\n  },\n  "allow_promotion_codes": false,\n  "application": null,\n  "application_fee_amount": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null\n  },\n  "billing_address_collection": "auto",\n  "consent_collection": null,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer_creation": "if_required",\n  "inactive_message": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "name_collection": null,\n  "on_behalf_of": null,\n  "optional_items": null,\n  "payment_intent_data": null,\n  "payment_method_collection": "always",\n  "payment_method_options": null,\n  "payment_method_types": [\n    "crypto"\n  ],\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "restrictions": null,\n  "shipping_address_collection": null,\n  "shipping_options": [],\n  "submit_type": "auto",\n  "subscription_data": null,\n  "tax_id_collection": {\n    "enabled": false\n  },\n  "transfer_data": null,\n  "url": "https://pay.yourdomain.com/b/n4k8m2p7q1",\n  "url_slug": "n4k8m2p7q1",\n  "platform_account": "acct_z_Platform123abc",\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a payment link',
    description: 'Updates a payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/update',
    endpoints: [{ method: 'POST', path: '/v1/payment_links/:payment_link' }],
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
                  "Whether the payment link's <code>url</code> is active. If <code>false</code>, customers visiting the URL see a page saying that the link has been deactivated.",
              },
              {
                name: 'after_completion',
                type: 'object',
                description: 'Behavior after the purchase is complete.',
                children: [
                  {
                    name: 'hosted_confirmation',
                    type: 'object',
                    description:
                      'Configuration when <code>type=hosted_confirmation</code>.',
                    children: [
                      {
                        name: 'custom_message',
                        type: 'string',
                        description:
                          'A custom message to display to the customer after the purchase is complete. Up to 500 characters.',
                      },
                    ],
                  },
                  {
                    name: 'redirect',
                    type: 'object',
                    description:
                      'Configuration when <code>type=redirect</code>.',
                    children: [
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL the customer is redirected to after the purchase is complete.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The behavior after the purchase is complete. Either <code>redirect</code> or <code>hosted_confirmation</code>.',
                    required: true,
                    enumValues: ['hosted_confirmation', 'redirect'],
                  },
                ],
              },
              {
                name: 'allow_promotion_codes',
                type: 'boolean',
                description: 'Enables user redeemable promotion codes.',
              },
              {
                name: 'line_items',
                type: 'array of objects',
                description:
                  'The line items representing what is being sold. To update an existing line item, specify its <code>id</code> along with the fields to change. New line items cannot be added via update. Up to 20 line items are supported.',
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      "When set, provides configuration for this item's quantity to be adjusted by the customer during checkout.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to allow the customer to adjust the line item quantity at checkout.',
                        required: true,
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum quantity the customer can purchase. Must be between 1 and 999999.',
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum quantity the customer can purchase. Must be 0 or greater.',
                      },
                    ],
                  },
                  {
                    name: 'id',
                    type: 'string',
                    description:
                      'The ID of an existing line item on the payment link.',
                    required: true,
                  },
                  {
                    name: 'quantity',
                    type: 'integer',
                    description:
                      'The quantity of the line item being purchased.',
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
            ],
            moreAttributes: [
              {
                name: 'automatic_tax',
                type: 'object',
                description: 'Configuration for automatic tax collection.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description: 'Whether tax is computed automatically.',
                    required: true,
                  },
                  {
                    name: 'liability',
                    type: 'object',
                    description: "The account that's liable for tax.",
                    children: [
                      {
                        name: 'account',
                        type: 'string',
                        description:
                          'The connected account being referenced when <code>type</code> is <code>account</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description: 'Type of the account referenced.',
                        required: true,
                        enumValues: ['account', 'self'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'billing_address_collection',
                type: 'enum',
                description:
                  "Configuration for collecting the customer's billing address. Defaults to <code>auto</code>.",
                enumValues: ['auto', 'required'],
              },
              {
                name: 'custom_fields',
                type: 'array of objects',
                description:
                  'Collect additional information from your customer using custom fields. Up to 3 fields are supported.',
                nullable: true,
                children: [
                  {
                    name: 'dropdown',
                    type: 'object',
                    description:
                      'Configuration for <code>type=dropdown</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page. Must match a <code>value</code> in the <code>options</code> array.',
                      },
                      {
                        name: 'options',
                        type: 'array of objects',
                        description:
                          'The options available for the customer to select. Up to 200 options.',
                        required: true,
                        children: [
                          {
                            name: 'label',
                            type: 'string',
                            description:
                              'The label for the option, displayed to the customer. Up to 100 characters.',
                            required: true,
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description:
                              'The value for this option, not displayed to the customer. Up to 100 characters.',
                            required: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description:
                      'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
                    required: true,
                  },
                  {
                    name: 'label',
                    type: 'object',
                    description:
                      'The label for the field, displayed to the customer.',
                    required: true,
                    children: [
                      {
                        name: 'custom',
                        type: 'string',
                        description:
                          'Custom text for the label, displayed to the customer. Up to 50 characters.',
                        required: true,
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'The type of the label. Only <code>custom</code> is supported.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'numeric',
                    type: 'object',
                    description:
                      'Configuration for <code>type=numeric</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page.',
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                      },
                    ],
                  },
                  {
                    name: 'optional',
                    type: 'boolean',
                    description:
                      'Whether the customer can complete the Checkout Session without filling in this field. Defaults to <code>false</code>.',
                  },
                  {
                    name: 'text',
                    type: 'object',
                    description:
                      'Configuration for <code>type=text</code> fields.',
                    children: [
                      {
                        name: 'default_value',
                        type: 'string',
                        description:
                          'The value that prefills the field on the payment page.',
                      },
                      {
                        name: 'maximum_length',
                        type: 'integer',
                        description:
                          "The maximum character length constraint for the customer's input.",
                      },
                      {
                        name: 'minimum_length',
                        type: 'integer',
                        description:
                          "The minimum character length requirement for the customer's input.",
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The type of the field. One of <code>dropdown</code>, <code>numeric</code>, or <code>text</code>.',
                    required: true,
                    enumValues: ['dropdown', 'numeric', 'text'],
                  },
                ],
              },
              {
                name: 'custom_text',
                type: 'object',
                description:
                  'Display additional text for your customers using custom text.',
                children: [
                  {
                    name: 'after_submit',
                    type: 'object',
                    description:
                      'Custom text displayed after the payment confirmation button.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'shipping_address',
                    type: 'object',
                    description:
                      'Custom text displayed alongside shipping address collection.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'submit',
                    type: 'object',
                    description:
                      'Custom text displayed alongside the payment confirmation button.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'terms_of_service_acceptance',
                    type: 'object',
                    description:
                      'Custom text displayed in place of the default terms of service agreement text.',
                    children: [
                      {
                        name: 'message',
                        type: 'string',
                        description: 'Text to display, up to 1200 characters.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'customer_creation',
                type: 'enum',
                description:
                  'Configures whether Checkout Sessions created by this payment link create a Customer.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'inactive_message',
                type: 'string',
                description:
                  'The custom message displayed to a customer when a payment link is no longer active. Up to 500 characters.',
                nullable: true,
              },
              {
                name: 'invoice_creation',
                type: 'object',
                description:
                  'Generate a post-purchase Invoice for one-time payments.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>true</code> to enable invoice creation.',
                    required: true,
                  },
                  {
                    name: 'invoice_data',
                    type: 'object',
                    description:
                      'Parameters passed when creating invoices for this Session.',
                    children: [
                      {
                        name: 'account_tax_ids',
                        type: 'array of strings',
                        description:
                          'The account tax IDs associated with the invoice.',
                      },
                      {
                        name: 'custom_fields',
                        type: 'array of objects',
                        description:
                          'Custom fields to be displayed on the invoice.',
                        children: [
                          {
                            name: 'name',
                            type: 'string',
                            description:
                              'The name of the custom field. Maximum length is 40 characters.',
                            required: true,
                          },
                          {
                            name: 'value',
                            type: 'string',
                            description:
                              'The value of the custom field. Maximum length is 140 characters.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the invoice.',
                      },
                      {
                        name: 'footer',
                        type: 'string',
                        description: 'Footer displayed on the invoice.',
                      },
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when <code>type</code> is <code>account</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            required: true,
                            enumValues: ['account', 'self'],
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
                        name: 'rendering_options',
                        type: 'object',
                        description: 'Options for invoice PDF rendering.',
                        children: [
                          {
                            name: 'amount_tax_display',
                            type: 'enum',
                            description:
                              'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.',
                            enumValues: [
                              'exclude_tax',
                              'include_inclusive_tax',
                            ],
                          },
                          {
                            name: 'template',
                            type: 'string',
                            description:
                              'ID of the invoice rendering template to use for this invoice.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'name_collection',
                type: 'object',
                description:
                  "Controls settings applied for collecting the customer's name.",
                nullable: true,
                children: [
                  {
                    name: 'business',
                    type: 'object',
                    description: "Settings for collecting a business's name.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to collect this name.',
                        required: true,
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer can leave the field empty. Defaults to <code>false</code>.',
                      },
                    ],
                  },
                  {
                    name: 'individual',
                    type: 'object',
                    description:
                      "Settings for collecting an individual's name.",
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to collect this name.',
                        required: true,
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer can leave the field empty. Defaults to <code>false</code>.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'optional_items',
                type: 'array of objects',
                description:
                  'A list of optional items the customer can add to their order at checkout. Maximum of 10 optional items, and a maximum of 20 combined line items and optional items.',
                nullable: true,
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      'When set, provides configuration for the customer to adjust the quantity of the item.',
                    children: [
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'Set to <code>true</code> to allow the customer to adjust the line item quantity at checkout.',
                        required: true,
                      },
                      {
                        name: 'maximum',
                        type: 'integer',
                        description:
                          'The maximum quantity the customer can purchase. Must be between 1 and 999999.',
                      },
                      {
                        name: 'minimum',
                        type: 'integer',
                        description:
                          'The minimum quantity the customer can purchase. Must be 0 or greater.',
                      },
                    ],
                  },
                  {
                    name: 'price',
                    type: 'string',
                    description: 'The ID of the price object.',
                    required: true,
                  },
                  {
                    name: 'quantity',
                    type: 'integer',
                    description:
                      'The initial quantity of the line item created when the item is checked out.',
                    required: true,
                  },
                ],
              },
              {
                name: 'payment_intent_data',
                type: 'object',
                description:
                  'A subset of parameters passed to PaymentIntent creation for Checkout Sessions in <code>payment</code> mode.',
                children: [
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the object. Often useful for displaying to users.',
                    nullable: true,
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.',
                  },
                  {
                    name: 'statement_descriptor',
                    type: 'string',
                    description:
                      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters.',
                    nullable: true,
                  },
                  {
                    name: 'statement_descriptor_suffix',
                    type: 'string',
                    description:
                      'Suffix retained for API compatibility with statement descriptors.',
                    nullable: true,
                  },
                  {
                    name: 'transfer_group',
                    type: 'string',
                    description:
                      'A string that identifies the resulting payment as part of a group.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'payment_method_collection',
                type: 'enum',
                description:
                  'Specify whether Checkout should collect a payment method. When set to <code>if_required</code>, Checkout does not collect a payment method when the total due is 0. Can only be set in subscription mode. Defaults to <code>always</code>.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description: 'Payment-method-specific configuration.',
                nullable: true,
                children: [
                  {
                    name: 'card',
                    type: 'object',
                    description:
                      'Configuration for <code>card</code> payment methods, retained for API parity.',
                    children: [
                      {
                        name: 'restrictions',
                        type: 'object',
                        description:
                          'Restrictions to apply to the card payment method.',
                        children: [
                          {
                            name: 'brands_blocked',
                            type: 'array of enums',
                            description: 'The card brands to block.',
                            enumValues: [
                              'american_express',
                              'discover_global_network',
                              'mastercard',
                              'visa',
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Configuration applied to crypto (USDC wallet) payment attempts.',
                    children: [
                      {
                        name: 'setup_future_usage',
                        type: 'string',
                        description:
                          'Indicates that you intend to make future payments with this payment method. <code>none</code> uses it for a single payment.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that customers can use. Defaults to your payment method settings when omitted.',
                nullable: true,
              },
              {
                name: 'phone_number_collection',
                type: 'object',
                description:
                  'Controls phone number collection settings during checkout.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      "Set to <code>true</code> to collect the customer's phone number.",
                    required: true,
                  },
                ],
              },
              {
                name: 'restrictions',
                type: 'object',
                description:
                  'Settings that restrict the usage of a payment link.',
                nullable: true,
                children: [
                  {
                    name: 'completed_sessions',
                    type: 'object',
                    description:
                      'Configuration for the <code>completed_sessions</code> restriction type.',
                    required: true,
                    children: [
                      {
                        name: 'limit',
                        type: 'integer',
                        description:
                          'The maximum number of checkout sessions that can be completed for this restriction.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'shipping_address_collection',
                type: 'object',
                description:
                  "Configuration for collecting the customer's shipping address.",
                nullable: true,
                children: [
                  {
                    name: 'allowed_countries',
                    type: 'array of strings',
                    description:
                      'Two-letter country codes representing which countries Checkout should offer as shipping locations.',
                    required: true,
                  },
                ],
              },
              {
                name: 'submit_type',
                type: 'enum',
                description:
                  'Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button.',
                enumValues: ['auto', 'book', 'donate', 'pay', 'subscribe'],
              },
              {
                name: 'subscription_data',
                type: 'object',
                description:
                  'When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use <code>subscription_data</code>.',
                children: [
                  {
                    name: 'invoice_settings',
                    type: 'object',
                    description:
                      'All invoices will be billed using the specified settings.',
                    children: [
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues the invoice.',
                        children: [
                          {
                            name: 'account',
                            type: 'string',
                            description:
                              'The connected account being referenced when <code>type</code> is <code>account</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description: 'Type of the account referenced.',
                            required: true,
                            enumValues: ['account', 'self'],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.',
                  },
                  {
                    name: 'trial_period_days',
                    type: 'integer',
                    description:
                      'Integer representing the number of trial period days before the customer is charged for the first time. Must be at least 1.',
                  },
                  {
                    name: 'trial_settings',
                    type: 'object',
                    description: 'Settings related to subscription trials.',
                    children: [
                      {
                        name: 'end_behavior',
                        type: 'object',
                        description:
                          'Defines how the subscription behaves when the trial ends.',
                        required: true,
                        children: [
                          {
                            name: 'missing_payment_method',
                            type: 'enum',
                            description:
                              'Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.',
                            required: true,
                            enumValues: ['cancel', 'create_invoice', 'pause'],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'tax_id_collection',
                type: 'object',
                description: 'Controls tax ID collection during checkout.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>true</code> to collect a tax ID.',
                    required: true,
                  },
                  {
                    name: 'required',
                    type: 'enum',
                    description:
                      'Indicates whether a tax ID is required on the payment page.',
                    enumValues: ['if_supported', 'never'],
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the updated payment link.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/payment_links/:payment_link',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "8492"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentLink = await zoneless.paymentLinks.update(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA',\n  {\n    metadata: {\n      order_id: '8492',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_link = client.v1.payment_links.update(\n  "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n  {"metadata": {"order_id": "8492"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentLink = $zoneless->paymentLinks->update(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA',\n  ['metadata' => ['order_id' => '8492']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n  "object": "payment_link",\n  "active": true,\n  "created": 1725123600,\n  "after_completion": {\n    "hosted_confirmation": {\n      "custom_message": null\n    },\n    "redirect": null,\n    "type": "hosted_confirmation"\n  },\n  "allow_promotion_codes": false,\n  "application": null,\n  "application_fee_amount": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null\n  },\n  "billing_address_collection": "auto",\n  "consent_collection": null,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer_creation": "if_required",\n  "inactive_message": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "name_collection": null,\n  "on_behalf_of": null,\n  "optional_items": null,\n  "payment_intent_data": null,\n  "payment_method_collection": "always",\n  "payment_method_options": null,\n  "payment_method_types": [\n    "crypto"\n  ],\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "restrictions": null,\n  "shipping_address_collection": null,\n  "shipping_options": [],\n  "submit_type": "auto",\n  "subscription_data": null,\n  "tax_id_collection": {\n    "enabled": false\n  },\n  "transfer_data": null,\n  "url": "https://pay.yourdomain.com/b/n4k8m2p7q1",\n  "url_slug": "n4k8m2p7q1",\n  "platform_account": "acct_z_Platform123abc",\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a payment link',
    description: 'Retrieves a payment link.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/payment_links/:payment_link' }],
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
          { type: 'paragraph', text: 'Returns the payment link.', html: true },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/payment_links/:payment_link',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentLink = await zoneless.paymentLinks.retrieve(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_link = client.v1.payment_links.retrieve("plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentLink = $zoneless->paymentLinks->retrieve(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n  "object": "payment_link",\n  "active": true,\n  "created": 1725123600,\n  "after_completion": {\n    "hosted_confirmation": {\n      "custom_message": null\n    },\n    "redirect": null,\n    "type": "hosted_confirmation"\n  },\n  "allow_promotion_codes": false,\n  "application": null,\n  "application_fee_amount": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null\n  },\n  "billing_address_collection": "auto",\n  "consent_collection": null,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer_creation": "if_required",\n  "inactive_message": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "name_collection": null,\n  "on_behalf_of": null,\n  "optional_items": null,\n  "payment_intent_data": null,\n  "payment_method_collection": "always",\n  "payment_method_options": null,\n  "payment_method_types": [\n    "crypto"\n  ],\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "restrictions": null,\n  "shipping_address_collection": null,\n  "shipping_options": [],\n  "submit_type": "auto",\n  "subscription_data": null,\n  "tax_id_collection": {\n    "enabled": false\n  },\n  "transfer_data": null,\n  "url": "https://pay.yourdomain.com/b/n4k8m2p7q1",\n  "url_slug": "n4k8m2p7q1",\n  "platform_account": "acct_z_Platform123abc",\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items"\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all payment links',
    description: 'Returns a list of your payment links.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment-link/list',
    endpoints: [{ method: 'GET', path: '/v1/payment_links' }],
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
                  'Only return payment links that are active or inactive (for example, pass <code>false</code> to list all inactive payment links).',
              },
              {
                name: 'ending_before',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>ending_before</code> is an object ID that defines your place in the list. If a list request returns 100 objects starting with <code>obj_bar</code>, pass <code>ending_before=obj_bar</code> to fetch the previous page.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> payment links, starting after payment link <code>starting_after</code>. Each entry in the array is a separate payment link object. If no more payment links are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/payment_links' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/payment_links?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentLinks = await zoneless.paymentLinks.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_links = client.v1.payment_links.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentLinks = $zoneless->paymentLinks->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/payment_links",\n  "has_more": false,\n  "data": [\n    {\n      "id": "plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA",\n      "object": "payment_link",\n      "active": true,\n      "created": 1725123600,\n      "after_completion": {\n        "hosted_confirmation": {\n          "custom_message": null\n        },\n        "redirect": null,\n        "type": "hosted_confirmation"\n      },\n      "allow_promotion_codes": false,\n      "application": null,\n      "application_fee_amount": null,\n      "application_fee_percent": null,\n      "automatic_tax": {\n        "enabled": false,\n        "liability": null\n      },\n      "billing_address_collection": "auto",\n      "consent_collection": null,\n      "currency": "usdc",\n      "custom_fields": [],\n      "custom_text": {\n        "after_submit": null,\n        "shipping_address": null,\n        "submit": null,\n        "terms_of_service_acceptance": null\n      },\n      "customer_creation": "if_required",\n      "inactive_message": null,\n      "invoice_creation": {\n        "enabled": false,\n        "invoice_data": {\n          "account_tax_ids": null,\n          "custom_fields": null,\n          "description": null,\n          "footer": null,\n          "issuer": null,\n          "metadata": {},\n          "rendering_options": null\n        }\n      },\n      "livemode": false,\n      "managed_payments": null,\n      "metadata": {},\n      "name_collection": null,\n      "on_behalf_of": null,\n      "optional_items": null,\n      "payment_intent_data": null,\n      "payment_method_collection": "always",\n      "payment_method_options": null,\n      "payment_method_types": [\n        "crypto"\n      ],\n      "phone_number_collection": {\n        "enabled": false\n      },\n      "restrictions": null,\n      "shipping_address_collection": null,\n      "shipping_options": [],\n      "submit_type": "auto",\n      "subscription_data": null,\n      "tax_id_collection": {\n        "enabled": false\n      },\n      "transfer_data": null,\n      "url": "https://pay.yourdomain.com/b/n4k8m2p7q1",\n      "url_slug": "n4k8m2p7q1",\n      "platform_account": "acct_z_Platform123abc",\n      "line_items": {\n        "object": "list",\n        "data": [\n          {\n            "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n            "object": "item",\n            "amount_discount": 0,\n            "amount_subtotal": 4598,\n            "amount_tax": 0,\n            "amount_total": 4598,\n            "currency": "usdc",\n            "description": "Canvas Tote",\n            "discounts": [],\n            "metadata": {},\n            "quantity": 2,\n            "taxes": [],\n            "price": {\n              "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n              "object": "price",\n              "active": true,\n              "billing_scheme": "per_unit",\n              "created": 1723910400,\n              "currency": "usdc",\n              "custom_unit_amount": null,\n              "livemode": false,\n              "lookup_key": null,\n              "metadata": {},\n              "nickname": null,\n              "product": "prod_z_9K2mLpQ8vRxWnJc4",\n              "recurring": null,\n              "tax_behavior": "unspecified",\n              "tiers_mode": null,\n              "transform_quantity": null,\n              "type": "one_time",\n              "unit_amount": 2299,\n              "unit_amount_decimal": "2299",\n              "platform_account": "acct_z_Platform123abc",\n              "subscription_plan_pda": null\n            }\n          }\n        ],\n        "has_more": false,\n        "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items"\n      }\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list-line-items',
    title: "Retrieve a payment link's line items",
    description:
      "Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few.",
    stripeDocsUrl:
      'https://docs.stripe.com/api/payment-link/retrieve-line-items',
    endpoints: [
      { method: 'GET', path: '/v1/payment_links/:payment_link/line_items' },
    ],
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> payment link line items, starting after line item <code>starting_after</code>. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
            html: true,
          },
          { type: 'heading', level: 3, text: 'Item attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'id',
                type: 'string',
                description: 'Unique identifier for the line item.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Always <code>item</code>.",
              },
              {
                name: 'amount_discount',
                type: 'integer',
                description:
                  'Total discount amount applied. If no discounts were applied, defaults to 0.',
              },
              {
                name: 'amount_subtotal',
                type: 'integer',
                description: 'Total before any discounts or taxes are applied.',
              },
              {
                name: 'amount_tax',
                type: 'integer',
                description:
                  'Total tax amount applied. If no tax was applied, defaults to 0.',
              },
              {
                name: 'amount_total',
                type: 'integer',
                description: 'Total after discounts and taxes.',
              },
              {
                name: 'currency',
                type: 'string',
                description: 'Three-letter ISO currency code, in lowercase.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Defaults to the product name.',
                nullable: true,
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description: 'The discounts applied to the line item.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description: 'The amount discounted.',
                  },
                  {
                    name: 'discount',
                    type: 'object',
                    description: 'The discount applied.',
                    children: [
                      {
                        name: 'id',
                        type: 'string',
                        description:
                          "The ID of the discount object. Discounts can't be fetched by ID. Use expand[]=discounts in API calls to expand discount IDs in an array.",
                      },
                      {
                        name: 'object',
                        type: 'string',
                        description:
                          "String representing the object's type. Objects of the same type share the same value.",
                      },
                      {
                        name: 'checkout_session',
                        type: 'string',
                        description:
                          'The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.',
                        nullable: true,
                      },
                      {
                        name: 'customer',
                        type: 'string',
                        description:
                          'The ID of the customer associated with this discount.',
                        nullable: true,
                      },
                      {
                        name: 'customer_account',
                        type: 'string',
                        description:
                          'The ID of the account representing the customer associated with this discount.',
                        nullable: true,
                      },
                      {
                        name: 'end',
                        type: 'timestamp',
                        description:
                          'If the coupon has a duration of repeating, the date that this discount will end. If the coupon has a duration of once or forever, this attribute will be null.',
                        nullable: true,
                      },
                      {
                        name: 'invoice',
                        type: 'string',
                        description:
                          "The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
                        nullable: true,
                      },
                      {
                        name: 'invoice_item',
                        type: 'string',
                        description:
                          "The invoice item id (or invoice line item id for invoice line items of type=subscription) that the discount's coupon was applied to.",
                        nullable: true,
                      },
                      {
                        name: 'promotion_code',
                        type: 'string',
                        description:
                          'The promotion code applied to create this discount.',
                        nullable: true,
                      },
                      {
                        name: 'source',
                        type: 'object',
                        description: 'The source of the discount.',
                        children: [
                          {
                            name: 'coupon',
                            type: 'string',
                            description:
                              'The coupon that was redeemed to create this discount.',
                            nullable: true,
                          },
                          {
                            name: 'type',
                            type: 'string',
                            description: 'The source type of the discount.',
                          },
                        ],
                      },
                      {
                        name: 'start',
                        type: 'timestamp',
                        description: 'Date that the coupon was applied.',
                      },
                      {
                        name: 'subscription',
                        type: 'string',
                        description:
                          'The subscription that this coupon is applied to, if it is applied to a particular subscription.',
                        nullable: true,
                      },
                      {
                        name: 'subscription_item',
                        type: 'string',
                        description:
                          'The subscription item that this coupon is applied to, if it is applied to a particular subscription item.',
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object.',
              },
              {
                name: 'price',
                type: 'object',
                description:
                  'The <a href="/prices/object">Price</a> object used to generate the line item.',
                nullable: true,
                enumNote: 'See the <a href="/prices/object">Price object</a>.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description: 'The quantity of products being purchased.',
                nullable: true,
              },
              {
                name: 'taxes',
                type: 'array of objects',
                description: 'The taxes applied to the line item.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description: 'Amount of tax applied for this rate.',
                  },
                  {
                    name: 'rate',
                    type: 'object',
                    description: 'The tax rate applied.',
                    children: [
                      {
                        name: 'id',
                        type: 'string',
                        description: 'Unique identifier for the object.',
                      },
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
                          'Defaults to <code>true</code>. When set to <code>false</code>, this tax rate cannot be used with new applications, but will still work for subscriptions and invoices that already have it set.',
                      },
                      {
                        name: 'country',
                        type: 'string',
                        description:
                          'Two-letter country code (ISO 3166-1 alpha-2).',
                        nullable: true,
                      },
                      {
                        name: 'created',
                        type: 'timestamp',
                        description:
                          'Time at which the object was created. Measured in seconds since the Unix epoch.',
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.',
                        nullable: true,
                      },
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The display name of the tax rate as it will appear to your customer on their receipt email, PDF, and the hosted invoice page.',
                      },
                      {
                        name: 'inclusive',
                        type: 'boolean',
                        description:
                          'Whether this tax rate is inclusive or exclusive.',
                      },
                      {
                        name: 'jurisdiction',
                        type: 'string',
                        description:
                          "The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.",
                        nullable: true,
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
                        name: 'percentage',
                        type: 'float',
                        description: 'Tax rate percentage out of 100.',
                      },
                      {
                        name: 'state',
                        type: 'string',
                        description:
                          'ISO 3166-2 subdivision code, without country prefix. For example, "NY" for New York, United States.',
                        nullable: true,
                      },
                      {
                        name: 'tax_type',
                        type: 'string',
                        description:
                          'The high-level tax type, such as <code>vat</code> or <code>sales_tax</code>.',
                        nullable: true,
                        enumNote:
                          '<strong>Difference from Stripe:</strong> Stripe supports many jurisdiction-specific <code>tax_type</code> values. Zoneless keeps this as a plain string for maintainability.',
                      },
                    ],
                  },
                  {
                    name: 'taxability_reason',
                    type: 'enum',
                    description:
                      'The reasoning behind this tax, for example, if the product is tax exempt.',
                    nullable: true,
                    enumValues: [
                      'customer_exempt',
                      'not_collecting',
                      'not_subject_to_tax',
                      'not_supported',
                      'portion_product_exempt',
                      'portion_reduced_rated',
                      'portion_standard_rated',
                      'product_exempt',
                      'product_exempt_holiday',
                      'proportionally_rated',
                      'reduced_rated',
                      'reverse_charge',
                      'standard_rated',
                      'taxable_basis_reduced',
                      'zero_rated',
                    ],
                  },
                  {
                    name: 'taxable_amount',
                    type: 'integer',
                    description:
                      'The amount on which tax is calculated, in the smallest currency unit.',
                    nullable: true,
                  },
                ],
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/payment_links/:payment_link/line_items',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst lineItems = await zoneless.paymentLinks.listLineItems(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nline_items = client.v1.payment_links.line_items.list("plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$lineItems = $zoneless->paymentLinks->allLineItems(\n  'plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/payment_links/plink_z_7nQ2wKpR9xVmHc4bYtLsJ8fA/line_items",\n  "has_more": false,\n  "data": [\n    {\n      "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n      "object": "item",\n      "amount_discount": 0,\n      "amount_subtotal": 4598,\n      "amount_tax": 0,\n      "amount_total": 4598,\n      "currency": "usdc",\n      "description": "Canvas Tote",\n      "discounts": [],\n      "metadata": {},\n      "quantity": 2,\n      "taxes": [],\n      "price": {\n        "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n        "object": "price",\n        "active": true,\n        "billing_scheme": "per_unit",\n        "created": 1723910400,\n        "currency": "usdc",\n        "custom_unit_amount": null,\n        "livemode": false,\n        "lookup_key": null,\n        "metadata": {},\n        "nickname": null,\n        "product": "prod_z_9K2mLpQ8vRxWnJc4",\n        "recurring": null,\n        "tax_behavior": "unspecified",\n        "tiers_mode": null,\n        "transform_quantity": null,\n        "type": "one_time",\n        "unit_amount": 2299,\n        "unit_amount_decimal": "2299",\n        "platform_account": "acct_z_Platform123abc",\n        "subscription_plan_pda": null\n      }\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
];
