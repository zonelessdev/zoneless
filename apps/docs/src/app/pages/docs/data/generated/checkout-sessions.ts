// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const CHECKOUT_SESSIONS_SUBSECTION: DocSubSection = {
  id: 'checkout-sessions',
  title: 'Checkout Sessions',
  children: [
    { id: 'object', title: 'The Checkout Session object' },
    { id: 'create', title: 'Create a Checkout Session' },
    { id: 'update', title: 'Update a Checkout Session' },
    { id: 'retrieve', title: 'Retrieve a Checkout Session' },
    { id: 'list', title: 'List all Checkout Sessions' },
    {
      id: 'list-line-items',
      title: "Retrieve a Checkout Session's line items",
    },
    { id: 'expire', title: 'Expire a Checkout Session' },
  ],
};

export const CHECKOUT_SESSIONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Checkout Session object',
    description:
      "A Checkout Session represents your customer's session as they pay for one-time purchases or subscriptions through Checkout or Payment Links. Create a new Session each time your customer attempts to pay.",
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/checkout/sessions',
        pageId: 'create',
        title: 'Create a Checkout Session',
      },
      {
        method: 'POST',
        path: '/v1/checkout/sessions/:session',
        pageId: 'update',
        title: 'Update a Checkout Session',
      },
      {
        method: 'GET',
        path: '/v1/checkout/sessions/:session',
        pageId: 'retrieve',
        title: 'Retrieve a Checkout Session',
      },
      {
        method: 'GET',
        path: '/v1/checkout/sessions',
        pageId: 'list',
        title: 'List all Checkout Sessions',
      },
      {
        method: 'GET',
        path: '/v1/checkout/sessions/:session/line_items',
        pageId: 'list-line-items',
        title: "Retrieve a Checkout Session's line items",
      },
      {
        method: 'POST',
        path: '/v1/checkout/sessions/:session/expire',
        pageId: 'expire',
        title: 'Expire a Checkout Session',
      },
    ],
    events: [
      {
        name: 'checkout.session.async_payment_failed',
        type: 'event',
        description: "Occurs when a Checkout Session's payment attempt fails.",
      },
      {
        name: 'checkout.session.async_payment_succeeded',
        type: 'event',
        description:
          "Occurs when a Checkout Session's payment attempt succeeds.",
      },
      {
        name: 'checkout.session.completed',
        type: 'event',
        description:
          'Occurs when a Checkout Session has been successfully completed.',
      },
      {
        name: 'checkout.session.expired',
        type: 'event',
        description: 'Occurs when a Checkout Session is expired.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: "A Checkout Session powers a hosted payment page where customers pay in USDC. In live mode they connect a Solana wallet. In test mode they approve a simulated wallet. Redirect your customer to the Session's <code>url</code> to begin, and they land back on your <code>success_url</code> once payment completes.",
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Once payment succeeds, the Session references the Customer and either the successful PaymentIntent or an active Subscription. Create a Session on your server and redirect to its <code>url</code> to begin Checkout.',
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
                  'Unique identifier for the object. Zoneless Checkout Session IDs are prefixed with <code>cs_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'amount_subtotal',
                type: 'integer',
                description:
                  'Total of all items before discounts or taxes are applied, in the smallest currency unit.',
                nullable: true,
              },
              {
                name: 'amount_total',
                type: 'integer',
                description:
                  'Total of all items after discounts and taxes are applied, in the smallest currency unit.',
                nullable: true,
              },
              {
                name: 'cancel_url',
                type: 'string',
                description:
                  'If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment.',
                nullable: true,
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Three-letter ISO currency code, in lowercase. For Zoneless, this is <code>usdc</code>.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless settles in USDC on Solana rather than fiat currencies.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of the Customer for this Session. For Checkout Sessions in <code>subscription</code> mode, or in <code>payment</code> mode with <code>customer_creation</code> set to <code>always</code>, Checkout creates a new Customer unless an existing one was provided.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'customer_email',
                type: 'string',
                description:
                  "If provided, this value is used to prefill the customer's email at Checkout. Use this if you already have an email on file.",
                nullable: true,
              },
              {
                name: 'expires_at',
                type: 'timestamp',
                description:
                  'The timestamp at which the Checkout Session expires.',
              },
              {
                name: 'line_items',
                type: 'object',
                description: 'The line items purchased by the customer.',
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
                                  '<strong>Difference from Stripe:</strong> Stripe lists many jurisdiction-specific <code>tax_type</code> values. Zoneless types this as a plain string.',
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
                nullable: true,
              },
              {
                name: 'mode',
                type: 'enum',
                description: 'The mode of the Checkout Session.',
                enumValues: [
                  {
                    value: 'payment',
                    description:
                      'Accept a one-time USDC payment for goods or services.',
                  },
                  {
                    value: 'setup',
                    description:
                      "Save a customer's Solana wallet to charge them later, without collecting payment now.",
                  },
                  {
                    value: 'subscription',
                    description:
                      'Use Checkout to set up a recurring USDC subscription.',
                  },
                ],
              },
              {
                name: 'payment_intent',
                type: 'string',
                description:
                  "The ID of the PaymentIntent for Checkout Sessions in <code>payment</code> mode. You can't confirm or cancel the PaymentIntent for a Checkout Session directly; expire the Checkout Session instead.",
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless exposes only the <code>crypto</code> options bag for USDC wallet payments.',
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types this Checkout Session is allowed to accept.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless currently accepts <code>crypto</code> (USDC on Solana) rather than cards or other fiat rails.',
              },
              {
                name: 'payment_status',
                type: 'enum',
                description:
                  "The payment status of the Checkout Session. Use this value to decide when to fulfill your customer's order.",
                enumValues: [
                  {
                    value: 'no_payment_required',
                    description:
                      'The Session does not require payment, such as a fully-discounted subscription.',
                  },
                  {
                    value: 'paid',
                    description: 'Payment for the Session has completed.',
                  },
                  {
                    value: 'unpaid',
                    description:
                      'Payment for the Session has not yet completed.',
                  },
                ],
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the Checkout Session.',
                nullable: true,
                enumValues: [
                  {
                    value: 'complete',
                    description:
                      'The checkout was completed. Payment processing may still be in progress.',
                  },
                  {
                    value: 'expired',
                    description:
                      'The checkout expired before the customer completed payment.',
                  },
                  {
                    value: 'open',
                    description:
                      'The checkout is still in progress. Customer information is being collected.',
                  },
                ],
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  "The ID of the Subscription for Checkout Sessions in <code>subscription</code> mode. You can't confirm or cancel the Subscription for a Checkout Session directly; expire the Checkout Session instead.",
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'success_url',
                type: 'string',
                description:
                  'The URL the customer is directed to after the payment or subscription creation is successful.',
                nullable: true,
              },
              {
                name: 'total_details',
                type: 'object',
                description:
                  'Tax and discount details for the computed total amount.',
                nullable: true,
                children: [
                  {
                    name: 'amount_discount',
                    type: 'integer',
                    description: 'This is the sum of all the discounts.',
                  },
                  {
                    name: 'amount_shipping',
                    type: 'integer',
                    description: 'This is the sum of all the shipping amounts.',
                    nullable: true,
                  },
                  {
                    name: 'amount_tax',
                    type: 'integer',
                    description: 'This is the sum of all the tax amounts.',
                  },
                  {
                    name: 'breakdown',
                    type: 'object',
                    description:
                      'Breakdown of individual tax and discount amounts that add up to the totals.',
                    nullable: true,
                    children: [
                      {
                        name: 'discounts',
                        type: 'array of objects',
                        description: 'The aggregated discounts.',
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
                        name: 'taxes',
                        type: 'array of objects',
                        description: 'The aggregated tax amounts by rate.',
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
                                  '<strong>Difference from Stripe:</strong> Stripe lists many jurisdiction-specific <code>tax_type</code> values. Zoneless types this as a plain string.',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'ui_mode',
                type: 'enum',
                description:
                  'The UI mode of the Session. Defaults to <code>hosted_page</code>.',
                nullable: true,
                enumValues: [
                  'elements',
                  'embedded_page',
                  {
                    value: 'hosted_page',
                    description:
                      '(Default) A full-page hosted Checkout experience at <code>url</code>.',
                  },
                ],
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL to the Checkout Session. Applies to Sessions with <code>ui_mode: hosted_page</code>. Redirect customers to this URL to take them to Checkout. Only present while the session is <code>open</code>.',
                nullable: true,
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
                  '<strong>Zoneless extension:</strong> Opaque slug used in the hosted checkout URL (<code>/c/{url_slug}</code>). Distinct from <code>id</code> so shareable links do not expose the API object ID.',
              },
              {
                name: 'payment_details',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> On-chain payment details recorded when the session is completed.',
                nullable: true,
                children: [
                  {
                    name: 'transaction_signature',
                    type: 'string',
                    description:
                      'The Solana transaction signature of the payment. <code>null</code> until the customer confirms payment.',
                    nullable: true,
                  },
                  {
                    name: 'payer_wallet',
                    type: 'string',
                    description:
                      'The customer wallet address that paid or subscribed.',
                    nullable: true,
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'adaptive_pricing',
                type: 'object',
                description:
                  'Settings for price localization with Adaptive Pricing.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'If enabled, Adaptive Pricing is available on eligible sessions.',
                  },
                ],
              },
              {
                name: 'after_expiration',
                type: 'object',
                description:
                  'When set, provides configuration for actions to take if this Checkout Session expires.',
                nullable: true,
                children: [
                  {
                    name: 'recovery',
                    type: 'object',
                    description:
                      'Configuration used to recover the Checkout Session on expiry.',
                    nullable: true,
                    children: [
                      {
                        name: 'allow_promotion_codes',
                        type: 'boolean',
                        description:
                          'Enables user redeemable promotion codes on the recovered Session. Defaults to false.',
                      },
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'If true, a recovery URL is generated to recover this Session if it expires before a transaction completes.',
                      },
                      {
                        name: 'expires_at',
                        type: 'timestamp',
                        description:
                          'The timestamp at which the recovery URL expires.',
                        nullable: true,
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'URL that creates a new Checkout Session, a copy of this expired one, when clicked.',
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'allow_promotion_codes',
                type: 'boolean',
                description: 'Enables user redeemable promotion codes.',
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Details on the state of automatic tax for the session, including the status of the latest tax calculation.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether automatic tax is enabled for the session.',
                  },
                  {
                    name: 'liability',
                    type: 'object',
                    description:
                      'The account liable for tax. If set, the business address and tax registrations used for calculation are loaded from this account.',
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
                    name: 'provider',
                    type: 'string',
                    description: 'The tax provider powering automatic tax.',
                    nullable: true,
                  },
                  {
                    name: 'status',
                    type: 'enum',
                    description:
                      'The status of the most recent automated tax calculation for this session.',
                    nullable: true,
                    enumValues: [
                      'complete',
                      'failed',
                      'requires_location_inputs',
                    ],
                  },
                ],
              },
              {
                name: 'billing_address_collection',
                type: 'enum',
                description:
                  "Describes whether Checkout should collect the customer's billing address. Defaults to auto.",
                nullable: true,
                enumValues: ['auto', 'required'],
              },
              {
                name: 'branding_settings',
                type: 'object',
                description:
                  'Details on the state of branding settings for the session.',
                nullable: true,
                children: [
                  {
                    name: 'background_color',
                    type: 'string',
                    description:
                      'A hex color value representing the background color for the Checkout Session.',
                  },
                  {
                    name: 'border_style',
                    type: 'enum',
                    description: 'The border style for the Checkout Session.',
                    enumValues: ['pill', 'rectangular', 'rounded'],
                  },
                  {
                    name: 'button_color',
                    type: 'string',
                    description:
                      'A hex color value representing the button color for the Checkout Session.',
                  },
                  {
                    name: 'display_name',
                    type: 'string',
                    description:
                      'The display name shown on the Checkout Session.',
                  },
                  {
                    name: 'font_family',
                    type: 'string',
                    description: 'The font family for the Checkout Session.',
                  },
                  {
                    name: 'icon',
                    type: 'object',
                    description:
                      'The icon shown on the Checkout Session. You cannot set both a logo and an icon.',
                    nullable: true,
                    children: [
                      {
                        name: 'file',
                        type: 'string',
                        description:
                          'The ID of a File upload representing the icon. Required if type is file and disallowed otherwise.',
                        nullable: true,
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description: 'The type of image for the icon.',
                        enumValues: ['file', 'url'],
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL of the image. Present when type is url.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'logo',
                    type: 'object',
                    description:
                      'The logo shown on the Checkout Session. You cannot set both a logo and an icon.',
                    nullable: true,
                    children: [
                      {
                        name: 'file',
                        type: 'string',
                        description:
                          'The ID of a File upload representing the logo. Required if type is file and disallowed otherwise.',
                        nullable: true,
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description: 'The type of image for the logo.',
                        enumValues: ['file', 'url'],
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL of the image. Present when type is url.',
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'client_reference_id',
                type: 'string',
                description:
                  'A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.',
                nullable: true,
              },
              {
                name: 'client_secret',
                type: 'string',
                description:
                  'The client secret of your Checkout Session. Applies to Sessions with <code>ui_mode: embedded_page</code> or <code>ui_mode: elements</code>.',
                nullable: true,
              },
              {
                name: 'collected_information',
                type: 'object',
                description:
                  'Information about the customer collected within the Checkout Session.',
                nullable: true,
                children: [
                  {
                    name: 'business_name',
                    type: 'string',
                    description:
                      "Customer's business name for this Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'individual_name',
                    type: 'string',
                    description:
                      "Customer's individual name for this Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'shipping_details',
                    type: 'object',
                    description:
                      'Shipping information for this Checkout Session.',
                    nullable: true,
                    children: [
                      {
                        name: 'address',
                        type: 'object',
                        description: 'Customer address.',
                        children: [
                          {
                            name: 'city',
                            type: 'string',
                            description:
                              'City, district, suburb, town, or village.',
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
                              'State, county, province, or region (ISO 3166-2).',
                            nullable: true,
                          },
                        ],
                      },
                      {
                        name: 'name',
                        type: 'string',
                        description: 'Customer name.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'consent',
                type: 'object',
                description: 'Results of consent_collection for this session.',
                nullable: true,
                children: [
                  {
                    name: 'promotions',
                    type: 'enum',
                    description:
                      'If <code>opt_in</code>, the customer consents to receiving promotional communications from the merchant about this session.',
                    nullable: true,
                    enumValues: ['opt_in', 'opt_out'],
                  },
                  {
                    name: 'terms_of_service',
                    type: 'enum',
                    description:
                      "If <code>accepted</code>, the customer has agreed to the merchant's terms of service.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'consent_collection',
                type: 'object',
                description:
                  'When set, provides configuration for the Checkout Session to gather active consent from customers.',
                nullable: true,
                children: [
                  {
                    name: 'payment_method_reuse_agreement',
                    type: 'object',
                    description:
                      'If set to <code>hidden</code>, hides legal text related to the reuse of a payment method.',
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
                    enumValues: ['auto', 'none'],
                  },
                  {
                    name: 'terms_of_service',
                    type: 'enum',
                    description:
                      'If set to <code>required</code>, customers must accept the terms of service before paying.',
                    nullable: true,
                    enumValues: ['none', 'required'],
                  },
                ],
              },
              {
                name: 'currency_conversion',
                type: 'object',
                description:
                  'Currency conversion details for Adaptive Pricing sessions.',
                nullable: true,
                children: [
                  {
                    name: 'amount_subtotal',
                    type: 'integer',
                    description:
                      'Total of all items in source currency before discounts or taxes are applied.',
                  },
                  {
                    name: 'amount_total',
                    type: 'integer',
                    description:
                      'Total of all items in source currency after discounts and taxes are applied.',
                  },
                  {
                    name: 'fx_rate',
                    type: 'string',
                    description:
                      'Exchange rate used to convert source currency amounts to customer currency amounts.',
                  },
                  {
                    name: 'source_currency',
                    type: 'string',
                    description:
                      'Creation currency of the Checkout Session before localization.',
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
                    description:
                      'Configuration for type=dropdown fields, including the option selected by the customer.',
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
                      {
                        name: 'value',
                        type: 'string',
                        description:
                          'The option selected by the customer. This will be the value for the option.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'numeric',
                    type: 'object',
                    description:
                      'Configuration for type=numeric fields, including the value entered by the customer.',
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
                      {
                        name: 'value',
                        type: 'string',
                        description:
                          'The value entered by the customer, containing only digits.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'text',
                    type: 'object',
                    description:
                      'Configuration for type=text fields, including the value entered by the customer.',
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
                      {
                        name: 'value',
                        type: 'string',
                        description: 'The value entered by the customer.',
                        nullable: true,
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
                    name: 'optional',
                    type: 'boolean',
                    description:
                      'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.',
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
                name: 'customer_account',
                type: 'string',
                description: 'The ID of the Account for this Session.',
                nullable: true,
              },
              {
                name: 'customer_creation',
                type: 'enum',
                description:
                  'Configures whether a Checkout Session creates a Customer when it completes.',
                nullable: true,
                enumValues: [
                  'always',
                  {
                    value: 'if_required',
                    description:
                      '(Default) Only create a Customer when required.',
                  },
                ],
              },
              {
                name: 'customer_details',
                type: 'object',
                description:
                  'The customer details, including tax exempt status and tax IDs. Not present on Sessions in <code>setup</code> mode.',
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description:
                      "The customer's address after a completed Checkout Session.",
                    nullable: true,
                    children: [
                      {
                        name: 'city',
                        type: 'string',
                        description:
                          'City, district, suburb, town, or village.',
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
                          'State, county, province, or region (ISO 3166-2).',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'business_name',
                    type: 'string',
                    description:
                      "The customer's business name after a completed Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'email',
                    type: 'string',
                    description:
                      'The email associated with the Customer after a completed Checkout Session.',
                    nullable: true,
                  },
                  {
                    name: 'individual_name',
                    type: 'string',
                    description:
                      "The customer's individual name after a completed Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description:
                      "The customer's name after a completed Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description:
                      "The customer's phone number after a completed Checkout Session.",
                    nullable: true,
                  },
                  {
                    name: 'tax_exempt',
                    type: 'enum',
                    description:
                      "The customer's tax exempt status after a completed Checkout Session.",
                    nullable: true,
                    enumValues: ['exempt', 'none', 'reverse'],
                  },
                  {
                    name: 'tax_ids',
                    type: 'array of objects',
                    description:
                      "The customer's tax IDs after a completed Checkout Session.",
                    nullable: true,
                    children: [
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'The type of the tax ID. It is <code>unknown</code> for one the buyer entered.',
                      },
                      {
                        name: 'value',
                        type: 'string',
                        description: 'The value of the tax ID.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description:
                  'List of coupons and promotion codes attached to the Checkout Session.',
                nullable: true,
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description: 'Coupon attached to the Checkout Session.',
                    nullable: true,
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                  {
                    name: 'promotion_code',
                    type: 'string',
                    description:
                      'Promotion code attached to the Checkout Session.',
                    nullable: true,
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                ],
              },
              {
                name: 'excluded_payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types to exclude from use with this payment.',
                nullable: true,
              },
              {
                name: 'integration_identifier',
                type: 'string',
                description:
                  'The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.',
                nullable: true,
              },
              {
                name: 'invoice',
                type: 'string',
                description:
                  'ID of the invoice created by the Checkout Session, if it exists.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'invoice_creation',
                type: 'object',
                description:
                  'Details on the state of invoice creation for the Checkout Session.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether invoice creation is enabled for the Checkout Session.',
                  },
                  {
                    name: 'invoice_data',
                    type: 'object',
                    description:
                      'Parameters passed when creating invoices for <code>payment</code> mode Checkout Sessions.',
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
                name: 'locale',
                type: 'string',
                description:
                  'The IETF language tag of the locale Checkout is displayed in.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe lists about 40 locales. Zoneless types this as a plain string.',
              },
              {
                name: 'managed_payments',
                type: 'object',
                description:
                  'Settings for Managed Payments for this Checkout Session and the resulting PaymentIntents, Invoices, and Subscriptions.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether Managed Payments is enabled for this session.',
                  },
                ],
              },
              {
                name: 'name_collection',
                type: 'object',
                description:
                  'Details on the state of name collection for the session.',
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
                          'Indicates whether business name collection is enabled for the session.',
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer is required to complete the field. Defaults to false.',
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
                          'Indicates whether individual name collection is enabled for the session.',
                      },
                      {
                        name: 'optional',
                        type: 'boolean',
                        description:
                          'Whether the customer is required to complete the field. Defaults to false.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'optional_items',
                type: 'array of objects',
                description:
                  'The optional items presented to the customer at checkout.',
                nullable: true,
              },
              {
                name: 'origin_context',
                type: 'enum',
                description:
                  'Where the user is coming from. This informs the optimizations that are applied to the session.',
                nullable: true,
                enumValues: ['mobile_app', 'web'],
              },
              {
                name: 'payment_link',
                type: 'string',
                description:
                  'The ID of the Payment Link that created this Session.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'payment_method_collection',
                type: 'enum',
                description:
                  'Configures whether a Checkout Session should collect a payment method. Defaults to <code>always</code>.',
                nullable: true,
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'payment_method_configuration_details',
                type: 'object',
                description:
                  'Information about the payment method configuration used for this Checkout Session, if using dynamic payment methods.',
                nullable: true,
                children: [
                  {
                    name: 'id',
                    type: 'string',
                    description: 'ID of the payment method configuration used.',
                  },
                  {
                    name: 'parent',
                    type: 'string',
                    description:
                      'ID of the parent payment method configuration used.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'permissions',
                type: 'object',
                description:
                  'Used to set up permissions for various actions (for example, <code>update</code>) on the Checkout Session object.',
                nullable: true,
                children: [
                  {
                    name: 'update_shipping_details',
                    type: 'enum',
                    description:
                      'Determines which entity is allowed to update the shipping details. Default is client_only.',
                    nullable: true,
                    enumValues: ['client_only', 'server_only'],
                  },
                ],
              },
              {
                name: 'phone_number_collection',
                type: 'object',
                description:
                  'Details on the state of phone number collection for the session.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether phone number collection is enabled for the session.',
                  },
                ],
              },
              {
                name: 'presentment_details',
                type: 'object',
                description:
                  'A hash containing information about the currency presentation to the customer.',
                nullable: true,
                children: [
                  {
                    name: 'presentment_amount',
                    type: 'integer',
                    description:
                      'Amount intended to be collected, denominated in <code>presentment_currency</code>.',
                  },
                  {
                    name: 'presentment_currency',
                    type: 'string',
                    description:
                      'Currency presented to the customer during payment.',
                  },
                ],
              },
              {
                name: 'recovered_from',
                type: 'string',
                description:
                  'The ID of the original expired Checkout Session that triggered the recovery flow.',
                nullable: true,
              },
              {
                name: 'redirect_on_completion',
                type: 'enum',
                description:
                  'Applies to ui_mode: embedded_page. Defaults to always.',
                nullable: true,
                enumValues: ['always', 'if_required', 'never'],
              },
              {
                name: 'return_url',
                type: 'string',
                description:
                  'Applies to Checkout Sessions with <code>ui_mode: embedded_page</code> or <code>ui_mode: elements</code>. The URL to redirect your customer to after they authenticate or cancel their payment.',
                nullable: true,
              },
              {
                name: 'saved_payment_method_options',
                type: 'object',
                description:
                  'Controls saved payment method settings for the session. Only available in payment and subscription mode.',
                nullable: true,
                children: [
                  {
                    name: 'allow_redisplay_filters',
                    type: 'array of enums',
                    description:
                      'Filters the saved payment methods presented to a returning customer by their <code>allow_redisplay</code> value.',
                    nullable: true,
                    enumValues: ['always', 'limited', 'unspecified'],
                  },
                  {
                    name: 'payment_method_remove',
                    type: 'enum',
                    description:
                      'Enables customers to choose whether to remove their saved payment methods. Disabled by default.',
                    nullable: true,
                    enumValues: ['disabled', 'enabled'],
                  },
                  {
                    name: 'payment_method_save',
                    type: 'enum',
                    description:
                      'Enables customers to choose whether to save their payment method for future use. Disabled by default.',
                    nullable: true,
                    enumValues: ['disabled', 'enabled'],
                  },
                ],
              },
              {
                name: 'setup_intent',
                type: 'string',
                description:
                  "The ID of the SetupIntent for Checkout Sessions in <code>setup</code> mode. You can't confirm or cancel the SetupIntent for a Checkout Session directly; expire the Checkout Session instead.",
                nullable: true,
              },
              {
                name: 'shipping_address_collection',
                type: 'object',
                description:
                  'When set, provides configuration for Checkout to collect a shipping address from a customer.',
                nullable: true,
                children: [
                  {
                    name: 'allowed_countries',
                    type: 'array of strings',
                    description:
                      'Two-letter country codes representing which countries Checkout should offer as shipping locations.',
                    enumNote:
                      '<strong>Difference from Stripe:</strong> Stripe lists about 240 country codes. Zoneless types this as an array of plain strings.',
                  },
                ],
              },
              {
                name: 'shipping_cost',
                type: 'object',
                description:
                  'The details of the customer cost of shipping, including the customer chosen shipping rate.',
                nullable: true,
                children: [
                  {
                    name: 'amount_subtotal',
                    type: 'integer',
                    description:
                      'Total shipping cost before any discounts or taxes are applied.',
                  },
                  {
                    name: 'amount_tax',
                    type: 'integer',
                    description:
                      'Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.',
                  },
                  {
                    name: 'amount_total',
                    type: 'integer',
                    description:
                      'Total shipping cost after discounts and taxes are applied.',
                  },
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description: 'The ID of the ShippingRate for this order.',
                    nullable: true,
                  },
                  {
                    name: 'taxes',
                    type: 'array of objects',
                    description: 'The taxes applied to the shipping rate.',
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
                              '<strong>Difference from Stripe:</strong> Stripe lists many jurisdiction-specific <code>tax_type</code> values. Zoneless types this as a plain string.',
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
                name: 'shipping_options',
                type: 'array of objects',
                description:
                  'The shipping rate options applied to this Session.',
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
                    description: 'The shipping rate.',
                  },
                ],
              },
              {
                name: 'submit_type',
                type: 'enum',
                description:
                  'Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.',
                nullable: true,
                enumValues: ['auto', 'book', 'donate', 'pay', 'subscribe'],
              },
              {
                name: 'after_completion',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Behavior after payment completes (hosted confirmation vs redirect).',
                nullable: true,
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
                name: 'tax_id_collection',
                type: 'object',
                description:
                  'Details on the state of tax ID collection for the session.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Indicates whether tax ID collection is enabled for the session.',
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
                name: 'wallet_options',
                type: 'object',
                description:
                  'Wallet-specific configuration for this Checkout Session.',
                nullable: true,
                enumNote:
                  "Stripe's only wallet option here is Link, which has no Zoneless equivalent since Zoneless connects Solana wallets directly rather than a Stripe-hosted wallet product. Retained for API parity.",
                children: [
                  {
                    name: 'link',
                    type: 'object',
                    description:
                      'Configuration applied to Link, retained for API parity.',
                    nullable: true,
                    children: [
                      {
                        name: 'display',
                        type: 'enum',
                        description:
                          'Describes whether Checkout should display Link. Defaults to auto.',
                        enumValues: ['auto', 'never'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'merchant_wallet',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> The merchant wallet that receives the payment, used to build the on-chain payment transaction.',
                nullable: true,
                enumNote:
                  'Only populated on the public response that renders the hosted checkout page.',
                children: [
                  {
                    name: 'wallet_address',
                    type: 'string',
                    description: "The merchant's receiving wallet address.",
                  },
                  {
                    name: 'network',
                    type: 'string',
                    description: 'The network the wallet is on.',
                  },
                  {
                    name: 'currency',
                    type: 'string',
                    description: 'The currency the wallet receives.',
                  },
                  {
                    name: 'usdc_mint',
                    type: 'string',
                    description:
                      'The USDC mint address for the active network.',
                  },
                ],
              },
              {
                name: 'merchant',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Merchant display details for the hosted checkout page, resolved from the platform account that owns the session.',
                nullable: true,
                enumNote:
                  'Only populated on the public response that renders the hosted checkout page.',
                children: [
                  {
                    name: 'display_name',
                    type: 'string',
                    description: "The merchant's display name.",
                  },
                  {
                    name: 'terms_url',
                    type: 'string',
                    description: "The merchant's terms of service URL.",
                    nullable: true,
                  },
                  {
                    name: 'privacy_url',
                    type: 'string',
                    description: "The merchant's privacy policy URL.",
                    nullable: true,
                  },
                  {
                    name: 'icon_url',
                    type: 'string',
                    description: "The merchant's icon URL.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'applied_discount',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> The discount of the session, as the hosted checkout page shows it to the buyer.',
                nullable: true,
                enumNote:
                  'Only populated on the public response that renders the hosted checkout page.',
                children: [
                  {
                    name: 'code',
                    type: 'string',
                    description:
                      'The promotion code the buyer entered, or the session was created with.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'The name of the coupon.',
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
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE CHECKOUT SESSION OBJECT',
            code: '{\n  "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  "object": "checkout.session",\n  "after_expiration": null,\n  "allow_promotion_codes": null,\n  "amount_subtotal": 4598,\n  "amount_total": 4598,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_address_collection": null,\n  "branding_settings": null,\n  "cancel_url": null,\n  "client_reference_id": null,\n  "client_secret": null,\n  "collected_information": null,\n  "consent": null,\n  "consent_collection": null,\n  "created": 1723910400,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer": null,\n  "customer_account": null,\n  "customer_creation": "if_required",\n  "customer_details": null,\n  "customer_email": null,\n  "discounts": null,\n  "expires_at": 1723996800,\n  "invoice": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "locale": null,\n  "metadata": {},\n  "mode": "payment",\n  "payment_intent": null,\n  "payment_link": null,\n  "payment_method_collection": "always",\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "payment_status": "unpaid",\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "recovered_from": null,\n  "setup_intent": null,\n  "shipping_address_collection": null,\n  "shipping_cost": null,\n  "shipping_options": [],\n  "status": "open",\n  "submit_type": null,\n  "subscription": null,\n  "success_url": "https://shop.example.com/order/complete",\n  "total_details": {\n    "amount_discount": 0,\n    "amount_shipping": 0,\n    "amount_tax": 0,\n    "breakdown": null\n  },\n  "ui_mode": "hosted_page",\n  "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n  "return_url": null,\n  "platform_account": "acct_z_Platform123abc",\n  "url_slug": "x7k9m2p4q8",\n  "payment_details": null,\n  "adaptive_pricing": null,\n  "currency_conversion": null,\n  "excluded_payment_method_types": null,\n  "integration_identifier": null,\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n  },\n  "managed_payments": null,\n  "name_collection": null,\n  "optional_items": null,\n  "origin_context": null,\n  "payment_method_configuration_details": null,\n  "permissions": null,\n  "presentment_details": null,\n  "redirect_on_completion": null,\n  "saved_payment_method_options": null,\n  "after_completion": null,\n  "tax_id_collection": null,\n  "wallet_options": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a Checkout Session',
    description:
      'Creates a Checkout Session object. After creating the Session, redirect your customer to its <code>url</code> to begin Checkout.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/create',
    endpoints: [{ method: 'POST', path: '/v1/checkout/sessions' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Recommended flow: ',
            text: 'Create a <a href="/prices/object">Price</a> for each item you sell, then reference its ID from <code>line_items</code>. After creating the Session, redirect your customer to its <code>url</code> to begin Checkout.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'mode',
                type: 'enum',
                description:
                  "The mode of the Checkout Session. <code>payment</code> accepts a one-time USDC payment. <code>setup</code> saves a customer's Solana wallet to charge later, without collecting payment now. <code>subscription</code> sets up a recurring USDC subscription.",
                enumValues: ['payment', 'setup', 'subscription'],
              },
              {
                name: 'line_items',
                type: 'array of objects',
                description:
                  'A list of items the customer is purchasing. Maximum of 100 line items.',
                required: true,
                requiredText: 'Required in payment and subscription mode',
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      'When set, provides configuration for the customer to adjust the quantity of the line item at checkout.',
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
                    name: 'dynamic_tax_rates',
                    type: 'array of strings',
                    description:
                      '<strong>Zoneless extension:</strong> The dynamic tax rate IDs that apply to this line item.',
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
                    name: 'price',
                    type: 'string',
                    description: 'The ID of the price object.',
                    required: true,
                    requiredText: 'Required unless price_data is provided',
                  },
                  {
                    name: 'price_data',
                    type: 'object',
                    description:
                      'Data used to generate a new Price object inline for this line item.',
                    required: true,
                    requiredText: 'Required unless price is provided',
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
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings',
                    description:
                      'The tax rate IDs that apply to this line item.',
                  },
                ],
              },
              {
                name: 'success_url',
                type: 'string',
                description:
                  'The URL to redirect your customer to after they complete payment successfully.',
                required: true,
                requiredText:
                  'Required unless ui_mode is embedded_page or elements',
              },
              {
                name: 'cancel_url',
                type: 'string',
                description:
                  'If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment. Not allowed when <code>ui_mode</code> is <code>embedded_page</code> or <code>elements</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'ID of an existing Customer to attach to this Session. If not provided, Checkout creates a new Customer, subject to <code>customer_creation</code>.',
              },
              {
                name: 'customer_email',
                type: 'string',
                description:
                  "If provided, this value is used to prefill the customer's email at Checkout.",
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types this Checkout Session is allowed to accept. Defaults to <code>crypto</code>.',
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
                name: 'expires_at',
                type: 'integer',
                description:
                  'The timestamp at which the Checkout Session expires. Defaults to 24 hours after Session creation.',
              },
              {
                name: 'payment_intent_data',
                type: 'object',
                description:
                  'A subset of parameters passed to PaymentIntent creation for Checkout Sessions in <code>payment</code> mode.',
                children: [
                  {
                    name: 'application_fee_amount',
                    type: 'integer',
                    description:
                      "The amount of the application fee (if any) transferred to the application owner's account.",
                  },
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
                      'An arbitrary string attached to the resulting PaymentIntent.',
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
                    name: 'on_behalf_of',
                    type: 'string',
                    description:
                      'The connected account for which the funds are intended.',
                  },
                  {
                    name: 'receipt_email',
                    type: 'string',
                    description: 'Email address to send the receipt to.',
                  },
                  {
                    name: 'setup_future_usage',
                    type: 'enum',
                    description:
                      'Indicates that you intend to make future payments with this payment method.',
                    enumValues: ['off_session', 'on_session'],
                  },
                  {
                    name: 'shipping',
                    type: 'object',
                    description:
                      'Shipping information for the resulting PaymentIntent.',
                    children: [
                      {
                        name: 'address',
                        type: 'object',
                        description: 'Shipping address.',
                        required: true,
                        children: [
                          {
                            name: 'city',
                            type: 'string',
                            description:
                              'City, district, suburb, town, or village.',
                          },
                          {
                            name: 'country',
                            type: 'string',
                            description:
                              'Two-letter country code (ISO 3166-1 alpha-2).',
                          },
                          {
                            name: 'line1',
                            type: 'string',
                            description:
                              'Address line 1, such as the street, PO Box, or company name.',
                            required: true,
                          },
                          {
                            name: 'line2',
                            type: 'string',
                            description:
                              'Address line 2, such as the apartment, suite, unit, or building.',
                          },
                          {
                            name: 'postal_code',
                            type: 'string',
                            description: 'ZIP or postal code.',
                          },
                          {
                            name: 'state',
                            type: 'string',
                            description:
                              'State, county, province, or region (ISO 3166-2).',
                          },
                        ],
                      },
                      {
                        name: 'carrier',
                        type: 'string',
                        description:
                          'The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.',
                      },
                      {
                        name: 'name',
                        type: 'string',
                        description: 'Recipient name.',
                        required: true,
                      },
                      {
                        name: 'phone',
                        type: 'string',
                        description: 'Recipient phone (including extension).',
                      },
                      {
                        name: 'tracking_number',
                        type: 'string',
                        description:
                          'The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.',
                      },
                    ],
                  },
                  {
                    name: 'statement_descriptor',
                    type: 'string',
                    description:
                      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters.',
                  },
                  {
                    name: 'statement_descriptor_suffix',
                    type: 'string',
                    description:
                      'Suffix retained for API compatibility with statement descriptors.',
                  },
                  {
                    name: 'transfer_data',
                    type: 'object',
                    description:
                      'Parameters used to automatically create a Transfer when the payment succeeds.',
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
                  {
                    name: 'transfer_group',
                    type: 'string',
                    description:
                      'A string that identifies the resulting payment as part of a group.',
                  },
                ],
              },
              {
                name: 'subscription_data',
                type: 'object',
                description:
                  'A subset of parameters passed to Subscription creation for Checkout Sessions in <code>subscription</code> mode.',
                children: [
                  {
                    name: 'application_fee_percent',
                    type: 'float',
                    description:
                      'A non-negative decimal between 0 and 100, with at most two decimal places, representing the percentage of the subscription invoice subtotal collected as an application fee.',
                  },
                  {
                    name: 'billing_cycle_anchor',
                    type: 'integer',
                    description:
                      'A future timestamp for the subscription to start a new billing period.',
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      "The subscription's description, meant to be displayable to the customer.",
                  },
                  {
                    name: 'invoice_settings',
                    type: 'object',
                    description:
                      'All invoices for this subscription inherit these settings.',
                    children: [
                      {
                        name: 'issuer',
                        type: 'object',
                        description:
                          'The connected account that issues invoices for this subscription.',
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
                      'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                    nullable: true,
                    enumNote:
                      'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
                  },
                  {
                    name: 'on_behalf_of',
                    type: 'string',
                    description:
                      "The connected account for which the subscription's payments are intended.",
                  },
                  {
                    name: 'proration_behavior',
                    type: 'enum',
                    description:
                      'Determines how to handle prorations when the subscription items change.',
                    enumValues: ['create_prorations', 'none'],
                  },
                  {
                    name: 'transfer_data',
                    type: 'object',
                    description:
                      "Parameters used to automatically create a Transfer for each of the subscription's invoices.",
                    children: [
                      {
                        name: 'amount_percent',
                        type: 'float',
                        description:
                          'A non-negative decimal between 0 and 100 representing the percentage of the invoice subtotal to transfer.',
                      },
                      {
                        name: 'destination',
                        type: 'string',
                        description:
                          "The account where funds from the subscription's invoices are transferred to.",
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'trial_end',
                    type: 'integer',
                    description:
                      'The timestamp at which the trial period ends.',
                  },
                  {
                    name: 'trial_period_days',
                    type: 'integer',
                    description: 'The number of days the trial period lasts.',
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
            ],
            moreAttributes: [
              {
                name: 'adaptive_pricing',
                type: 'object',
                description:
                  'Settings for price localization with Adaptive Pricing.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Set to <code>false</code> to disable Adaptive Pricing. Defaults to <code>true</code>.',
                  },
                ],
              },
              {
                name: 'after_completion',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Behavior after the purchase is complete: a hosted confirmation page or a redirect.',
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
                name: 'after_expiration',
                type: 'object',
                description:
                  'Configuration for actions to take if this Checkout Session expires.',
                children: [
                  {
                    name: 'recovery',
                    type: 'object',
                    description:
                      'Configuration used to recover the Checkout Session on expiry.',
                    children: [
                      {
                        name: 'allow_promotion_codes',
                        type: 'boolean',
                        description:
                          'Enables user redeemable promotion codes on the recovered Session. Defaults to <code>false</code>.',
                      },
                      {
                        name: 'enabled',
                        type: 'boolean',
                        description:
                          'If <code>true</code>, a recovery URL is generated to recover this Session if it expires before a transaction completes.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'allow_promotion_codes',
                type: 'boolean',
                description: 'Enables user redeemable promotion codes.',
                enumNote:
                  'The page takes codes in <code>payment</code> mode. You cannot set this together with <code>discounts</code>.',
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Settings for automatic tax lookup for this session.',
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
                  "Describes whether Checkout should collect the customer's billing address. Defaults to <code>auto</code>.",
                enumValues: ['auto', 'required'],
              },
              {
                name: 'branding_settings',
                type: 'object',
                description: 'Settings for branding the Checkout Session.',
                children: [
                  {
                    name: 'background_color',
                    type: 'string',
                    description:
                      'A hex color value starting with <code>#</code> for the background.',
                  },
                  {
                    name: 'border_style',
                    type: 'enum',
                    description: 'The border style for the Checkout Session.',
                    enumValues: ['pill', 'rectangular', 'rounded'],
                  },
                  {
                    name: 'button_color',
                    type: 'string',
                    description:
                      'A hex color value starting with <code>#</code> for the button.',
                  },
                  {
                    name: 'display_name',
                    type: 'string',
                    description:
                      'The display name shown on the Checkout Session.',
                  },
                  {
                    name: 'font_family',
                    type: 'string',
                    description: 'The font family for the Checkout Session.',
                  },
                  {
                    name: 'icon',
                    type: 'object',
                    description:
                      'The icon shown on the Checkout Session. You cannot set both a logo and an icon.',
                    children: [
                      {
                        name: 'file',
                        type: 'string',
                        description:
                          'The ID of the uploaded file. Used when <code>type</code> is <code>file</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'The type of image: an uploaded <code>file</code> or a <code>url</code>.',
                        required: true,
                        enumValues: ['file', 'url'],
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL of the image. Used when <code>type</code> is <code>url</code>.',
                      },
                    ],
                  },
                  {
                    name: 'logo',
                    type: 'object',
                    description:
                      'The logo shown on the Checkout Session. You cannot set both a logo and an icon.',
                    children: [
                      {
                        name: 'file',
                        type: 'string',
                        description:
                          'The ID of the uploaded file. Used when <code>type</code> is <code>file</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'The type of image: an uploaded <code>file</code> or a <code>url</code>.',
                        required: true,
                        enumValues: ['file', 'url'],
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL of the image. Used when <code>type</code> is <code>url</code>.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'client_reference_id',
                type: 'string',
                description:
                  'A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.',
              },
              {
                name: 'consent_collection',
                type: 'object',
                description:
                  'Configuration for the Checkout Session to gather active consent from customers.',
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
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Defaults to <code>usdc</code>.',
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
                name: 'customer_account',
                type: 'string',
                description: 'ID of the Account for this Session.',
              },
              {
                name: 'customer_creation',
                type: 'enum',
                description:
                  'Configures whether a Checkout Session creates a Customer when it completes.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'customer_update',
                type: 'object',
                description:
                  'Controls what fields on Customer can be updated by the Checkout Session.',
                children: [
                  {
                    name: 'address',
                    type: 'enum',
                    description:
                      'Describes whether Checkout saves the billing address onto the customer.',
                    enumValues: ['auto', 'never'],
                  },
                  {
                    name: 'name',
                    type: 'enum',
                    description:
                      'Describes whether Checkout saves the name onto the customer.',
                    enumValues: ['auto', 'never'],
                  },
                  {
                    name: 'shipping',
                    type: 'enum',
                    description:
                      'Describes whether Checkout saves shipping information onto the customer.',
                    enumValues: ['auto', 'never'],
                  },
                ],
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description:
                  'The coupon or promotion code to apply to this Session. Maximum of 1.',
                enumNote:
                  'It takes an amount off in <code>payment</code> mode.',
                children: [
                  {
                    name: 'coupon',
                    type: 'string',
                    description:
                      'The ID of the coupon to apply to this Session.',
                  },
                  {
                    name: 'promotion_code',
                    type: 'string',
                    description:
                      'The ID of a promotion code to apply to this Session.',
                  },
                ],
              },
              {
                name: 'excluded_payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types to exclude from use with this payment.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'integration_identifier',
                type: 'string',
                description:
                  'The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.',
              },
              {
                name: 'invoice_creation',
                type: 'object',
                description:
                  'Generate a post-payment Invoice for one-time payments.',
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
                name: 'locale',
                type: 'string',
                description:
                  'The IETF language tag of the locale Checkout is displayed in. Defaults to <code>auto</code>.',
              },
              {
                name: 'managed_payments',
                type: 'object',
                description:
                  'Settings for Managed Payments for this Checkout Session and resulting PaymentIntents, Invoices, and Subscriptions.',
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
                  'Controls name collection settings for the session.',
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
                  'The optional items to present to the customer at checkout. Maximum of 10.',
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
                name: 'origin_context',
                type: 'enum',
                description:
                  'Where the user is coming from. This informs the optimizations that are applied to the session.',
                enumValues: ['mobile_app', 'web'],
              },
              {
                name: 'payment_method_collection',
                type: 'enum',
                description:
                  'Configures whether a Checkout Session should collect a payment method. Defaults to <code>always</code>.',
                enumValues: ['always', 'if_required'],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.',
                children: [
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
                name: 'permissions',
                type: 'object',
                description:
                  'Sets up permissions for various actions (for example, <code>update</code>) on the Checkout Session object.',
                children: [
                  {
                    name: 'update_shipping_details',
                    type: 'enum',
                    description:
                      'Determines which entity is allowed to update the shipping details. Defaults to <code>client_only</code>.',
                    enumValues: ['client_only', 'server_only'],
                  },
                ],
              },
              {
                name: 'phone_number_collection',
                type: 'object',
                description:
                  'Controls phone number collection settings for the session.',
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
                name: 'redirect_on_completion',
                type: 'enum',
                description:
                  'Applies to <code>ui_mode: embedded_page</code>. Defaults to <code>always</code>.',
                enumValues: ['always', 'if_required', 'never'],
              },
              {
                name: 'return_url',
                type: 'string',
                description:
                  'Applies to Checkout Sessions with <code>ui_mode: embedded_page</code> or <code>ui_mode: elements</code>. The URL to redirect your customer to after they authenticate or cancel their payment.',
              },
              {
                name: 'saved_payment_method_options',
                type: 'object',
                description:
                  'Controls saved payment method settings for the session. Only available in <code>payment</code> and <code>subscription</code> mode.',
                children: [
                  {
                    name: 'allow_redisplay_filters',
                    type: 'array of enums',
                    description:
                      'Filters the saved payment methods presented to a returning customer by their <code>allow_redisplay</code> value.',
                    enumValues: ['always', 'limited', 'unspecified'],
                  },
                  {
                    name: 'payment_method_remove',
                    type: 'enum',
                    description:
                      'Enables customers to choose whether to remove their saved payment methods. Disabled by default.',
                    enumValues: ['disabled', 'enabled'],
                  },
                  {
                    name: 'payment_method_save',
                    type: 'enum',
                    description:
                      'Enables customers to choose whether to save their payment method for future use. Disabled by default.',
                    enumValues: ['disabled', 'enabled'],
                  },
                ],
              },
              {
                name: 'setup_intent_data',
                type: 'object',
                description:
                  'A subset of parameters passed to SetupIntent creation for Checkout Sessions in <code>setup</code> mode.',
                children: [
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the resulting SetupIntent.',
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
                    name: 'on_behalf_of',
                    type: 'string',
                    description:
                      'The connected account for which the SetupIntent is intended.',
                  },
                ],
              },
              {
                name: 'shipping_address_collection',
                type: 'object',
                description:
                  'Configuration for Checkout to collect a shipping address from a customer.',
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
                  'The shipping rate options to apply to this Session. Maximum of 5.',
                children: [
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the ShippingRate to use for this shipping option. Pass this or <code>shipping_rate_data</code>.',
                  },
                  {
                    name: 'shipping_rate_data',
                    type: 'object',
                    description:
                      'Data used to generate a new ShippingRate object inline.',
                    children: [
                      {
                        name: 'delivery_estimate',
                        type: 'object',
                        description:
                          'The estimated range for how long shipping will take.',
                        children: [
                          {
                            name: 'maximum',
                            type: 'object',
                            description:
                              'The upper bound of the estimated range. If empty, represents no upper bound.',
                            children: [
                              {
                                name: 'unit',
                                type: 'enum',
                                description: 'A unit of time.',
                                required: true,
                                enumValues: [
                                  'business_day',
                                  'day',
                                  'hour',
                                  'month',
                                  'week',
                                ],
                              },
                              {
                                name: 'value',
                                type: 'integer',
                                description: 'Must be greater than 0.',
                                required: true,
                              },
                            ],
                          },
                          {
                            name: 'minimum',
                            type: 'object',
                            description:
                              'The lower bound of the estimated range. If empty, represents no lower bound.',
                            children: [
                              {
                                name: 'unit',
                                type: 'enum',
                                description: 'A unit of time.',
                                required: true,
                                enumValues: [
                                  'business_day',
                                  'day',
                                  'hour',
                                  'month',
                                  'week',
                                ],
                              },
                              {
                                name: 'value',
                                type: 'integer',
                                description: 'Must be greater than 0.',
                                required: true,
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.',
                        required: true,
                      },
                      {
                        name: 'fixed_amount',
                        type: 'object',
                        description:
                          'Describes a fixed amount to charge for shipping.',
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'A non-negative integer in the smallest currency unit representing the shipping charge.',
                            required: true,
                          },
                          {
                            name: 'currency',
                            type: 'string',
                            description:
                              'Currency code, in lowercase. Use <code>usdc</code>.',
                            required: true,
                          },
                          {
                            name: 'currency_options',
                            type: 'object',
                            description:
                              'Shipping rates defined in each available currency option, keyed by currency code.',
                            children: [
                              {
                                name: 'amount',
                                type: 'integer',
                                description:
                                  'A non-negative integer in the smallest currency unit representing the shipping charge.',
                                required: true,
                              },
                              {
                                name: 'tax_behavior',
                                type: 'enum',
                                description:
                                  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.',
                                enumValues: [
                                  'exclusive',
                                  'inclusive',
                                  'unspecified',
                                ],
                              },
                            ],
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
                        name: 'tax_behavior',
                        type: 'enum',
                        description:
                          'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.',
                        enumValues: ['exclusive', 'inclusive', 'unspecified'],
                      },
                      {
                        name: 'tax_code',
                        type: 'string',
                        description: 'A tax code ID.',
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'The type of calculation to use on the shipping rate. Only <code>fixed_amount</code> is supported.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'submit_type',
                type: 'enum',
                description:
                  'Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.',
                enumValues: ['auto', 'book', 'donate', 'pay', 'subscribe'],
              },
              {
                name: 'tax_id_collection',
                type: 'object',
                description:
                  'Controls tax ID collection settings for the session.',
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
                name: 'ui_mode',
                type: 'enum',
                description:
                  'The UI mode of the Session. Defaults to <code>hosted_page</code>.',
                enumValues: ['elements', 'embedded_page', 'hosted_page'],
              },
              {
                name: 'wallet_options',
                type: 'object',
                description:
                  'Wallet-specific configuration for this Checkout Session.',
                children: [
                  {
                    name: 'link',
                    type: 'object',
                    description:
                      'Configuration for Link, retained for API parity.',
                    children: [
                      {
                        name: 'display',
                        type: 'enum',
                        description:
                          'Describes whether Checkout should display Link. Defaults to <code>auto</code>.',
                        enumValues: ['auto', 'never'],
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
            text: 'Returns a Checkout Session object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/checkout/sessions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/checkout/sessions \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "success_url": "https://shop.example.com/order/complete",\n    "line_items": [\n      {\n        "price": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n        "quantity": 2\n      }\n    ],\n    "mode": "payment"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst checkoutSession = await zoneless.checkout.sessions.create({\n  success_url: 'https://shop.example.com/order/complete',\n  line_items: [\n    {\n      price: 'price_z_1RqEsLkdIwHu7ix7Ssho8Cl',\n      quantity: 2,\n    },\n  ],\n  mode: 'payment',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncheckout_session = client.v1.checkout.sessions.create({\n  "success_url": "https://shop.example.com/order/complete",\n  "line_items": [{"price": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl", "quantity": 2}],\n  "mode": "payment",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$checkoutSession = $zoneless->checkout->sessions->create([\n  'success_url' => 'https://shop.example.com/order/complete',\n  'line_items' => [\n    [\n      'price' => 'price_z_1RqEsLkdIwHu7ix7Ssho8Cl',\n      'quantity' => 2,\n    ],\n  ],\n  'mode' => 'payment',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  "object": "checkout.session",\n  "after_expiration": null,\n  "allow_promotion_codes": null,\n  "amount_subtotal": 4598,\n  "amount_total": 4598,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_address_collection": null,\n  "branding_settings": null,\n  "cancel_url": null,\n  "client_reference_id": null,\n  "client_secret": null,\n  "collected_information": null,\n  "consent": null,\n  "consent_collection": null,\n  "created": 1723910400,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer": null,\n  "customer_account": null,\n  "customer_creation": "if_required",\n  "customer_details": null,\n  "customer_email": null,\n  "discounts": null,\n  "expires_at": 1723996800,\n  "invoice": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "locale": null,\n  "metadata": {},\n  "mode": "payment",\n  "payment_intent": null,\n  "payment_link": null,\n  "payment_method_collection": "always",\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "payment_status": "unpaid",\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "recovered_from": null,\n  "setup_intent": null,\n  "shipping_address_collection": null,\n  "shipping_cost": null,\n  "shipping_options": [],\n  "status": "open",\n  "submit_type": null,\n  "subscription": null,\n  "success_url": "https://shop.example.com/order/complete",\n  "total_details": {\n    "amount_discount": 0,\n    "amount_shipping": 0,\n    "amount_tax": 0,\n    "breakdown": null\n  },\n  "ui_mode": "hosted_page",\n  "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n  "return_url": null,\n  "platform_account": "acct_z_Platform123abc",\n  "url_slug": "x7k9m2p4q8",\n  "payment_details": null,\n  "adaptive_pricing": null,\n  "currency_conversion": null,\n  "excluded_payment_method_types": null,\n  "integration_identifier": null,\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n  },\n  "managed_payments": null,\n  "name_collection": null,\n  "optional_items": null,\n  "origin_context": null,\n  "payment_method_configuration_details": null,\n  "permissions": null,\n  "presentment_details": null,\n  "redirect_on_completion": null,\n  "saved_payment_method_options": null,\n  "after_completion": null,\n  "tax_id_collection": null,\n  "wallet_options": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a Checkout Session',
    description:
      'Updates a Checkout Session object. You can only update Sessions that are in an <code>open</code> state.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/update',
    endpoints: [{ method: 'POST', path: '/v1/checkout/sessions/:session' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Note: ',
            text: 'A Checkout Session can only be updated while its status is <code>open</code>. Use this to attach order metadata, update shipping details after collection, or adjust line items before the customer pays.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'collected_information',
                type: 'object',
                description:
                  'Information about the customer collected within the Checkout Session.',
                children: [
                  {
                    name: 'shipping_details',
                    type: 'object',
                    description:
                      'Shipping information for this Checkout Session.',
                    children: [
                      {
                        name: 'address',
                        type: 'object',
                        description: 'Customer address.',
                        required: true,
                        children: [
                          {
                            name: 'city',
                            type: 'string',
                            description:
                              'City, district, suburb, town, or village.',
                          },
                          {
                            name: 'country',
                            type: 'string',
                            description:
                              'Two-letter country code (ISO 3166-1 alpha-2).',
                            required: true,
                          },
                          {
                            name: 'line1',
                            type: 'string',
                            description:
                              'Address line 1, such as the street, PO Box, or company name.',
                            required: true,
                          },
                          {
                            name: 'line2',
                            type: 'string',
                            description:
                              'Address line 2, such as the apartment, suite, unit, or building.',
                          },
                          {
                            name: 'postal_code',
                            type: 'string',
                            description: 'ZIP or postal code.',
                          },
                          {
                            name: 'state',
                            type: 'string',
                            description:
                              'State, county, province, or region (ISO 3166-2).',
                          },
                        ],
                      },
                      {
                        name: 'name',
                        type: 'string',
                        description: 'Customer name.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'line_items',
                type: 'array of objects',
                description:
                  'A list of items the customer is purchasing. To retain an existing line item unchanged, specify only its <code>id</code>. To update one, specify its <code>id</code> along with the fields to change. To add a new line item, omit <code>id</code> and specify <code>price</code> or <code>price_data</code> with a <code>quantity</code>. To remove a line item, omit it from the array. Maximum of 100 line items.',
                children: [
                  {
                    name: 'adjustable_quantity',
                    type: 'object',
                    description:
                      'When set, provides configuration for the customer to adjust the quantity of the line item at checkout.',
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
                      'The ID of an existing line item on the Checkout Session. To retain a line item unchanged, specify only its <code>id</code>. To update one, specify its <code>id</code> along with the fields to change.',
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
                    name: 'price',
                    type: 'string',
                    description:
                      'The ID of the price object. Omit <code>id</code> when adding a new line item.',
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
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings',
                    description:
                      'The tax rate IDs that apply to this line item.',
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
                name: 'shipping_options',
                type: 'array of objects',
                description:
                  'The shipping rate options to apply to this Session. Maximum of 5.',
                nullable: true,
                children: [
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the ShippingRate to use for this shipping option. Pass this or <code>shipping_rate_data</code>.',
                  },
                  {
                    name: 'shipping_rate_data',
                    type: 'object',
                    description:
                      'Data used to generate a new ShippingRate object inline.',
                    children: [
                      {
                        name: 'delivery_estimate',
                        type: 'object',
                        description:
                          'The estimated range for how long shipping will take.',
                        children: [
                          {
                            name: 'maximum',
                            type: 'object',
                            description:
                              'The upper bound of the estimated range. If empty, represents no upper bound.',
                            children: [
                              {
                                name: 'unit',
                                type: 'enum',
                                description: 'A unit of time.',
                                required: true,
                                enumValues: [
                                  'business_day',
                                  'day',
                                  'hour',
                                  'month',
                                  'week',
                                ],
                              },
                              {
                                name: 'value',
                                type: 'integer',
                                description: 'Must be greater than 0.',
                                required: true,
                              },
                            ],
                          },
                          {
                            name: 'minimum',
                            type: 'object',
                            description:
                              'The lower bound of the estimated range. If empty, represents no lower bound.',
                            children: [
                              {
                                name: 'unit',
                                type: 'enum',
                                description: 'A unit of time.',
                                required: true,
                                enumValues: [
                                  'business_day',
                                  'day',
                                  'hour',
                                  'month',
                                  'week',
                                ],
                              },
                              {
                                name: 'value',
                                type: 'integer',
                                description: 'Must be greater than 0.',
                                required: true,
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.',
                        required: true,
                      },
                      {
                        name: 'fixed_amount',
                        type: 'object',
                        description:
                          'Describes a fixed amount to charge for shipping.',
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'A non-negative integer in the smallest currency unit representing the shipping charge.',
                            required: true,
                          },
                          {
                            name: 'currency',
                            type: 'string',
                            description:
                              'Currency code, in lowercase. Use <code>usdc</code>.',
                            required: true,
                          },
                          {
                            name: 'currency_options',
                            type: 'object',
                            description:
                              'Shipping rates defined in each available currency option, keyed by currency code.',
                            children: [
                              {
                                name: 'amount',
                                type: 'integer',
                                description:
                                  'A non-negative integer in the smallest currency unit representing the shipping charge.',
                                required: true,
                              },
                              {
                                name: 'tax_behavior',
                                type: 'enum',
                                description:
                                  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.',
                                enumValues: [
                                  'exclusive',
                                  'inclusive',
                                  'unspecified',
                                ],
                              },
                            ],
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
                        name: 'tax_behavior',
                        type: 'enum',
                        description:
                          'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.',
                        enumValues: ['exclusive', 'inclusive', 'unspecified'],
                      },
                      {
                        name: 'tax_code',
                        type: 'string',
                        description: 'A tax code ID.',
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'The type of calculation to use on the shipping rate. Only <code>fixed_amount</code> is supported.',
                      },
                    ],
                  },
                ],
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
            text: 'Returns a Checkout Session object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/checkout/sessions/:session',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "8841"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst checkoutSession = await zoneless.checkout.sessions.update(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY',\n  {\n    metadata: {\n      order_id: '8841',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncheckout_session = client.v1.checkout.sessions.update(\n  "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  {"metadata": {"order_id": "8841"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$checkoutSession = $zoneless->checkout->sessions->update(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY',\n  ['metadata' => ['order_id' => '8841']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  "object": "checkout.session",\n  "after_expiration": null,\n  "allow_promotion_codes": null,\n  "amount_subtotal": 4598,\n  "amount_total": 4598,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_address_collection": null,\n  "branding_settings": null,\n  "cancel_url": null,\n  "client_reference_id": null,\n  "client_secret": null,\n  "collected_information": null,\n  "consent": null,\n  "consent_collection": null,\n  "created": 1723910400,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer": null,\n  "customer_account": null,\n  "customer_creation": "if_required",\n  "customer_details": null,\n  "customer_email": null,\n  "discounts": null,\n  "expires_at": 1723996800,\n  "invoice": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "locale": null,\n  "metadata": {},\n  "mode": "payment",\n  "payment_intent": null,\n  "payment_link": null,\n  "payment_method_collection": "always",\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "payment_status": "unpaid",\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "recovered_from": null,\n  "setup_intent": null,\n  "shipping_address_collection": null,\n  "shipping_cost": null,\n  "shipping_options": [],\n  "status": "open",\n  "submit_type": null,\n  "subscription": null,\n  "success_url": "https://shop.example.com/order/complete",\n  "total_details": {\n    "amount_discount": 0,\n    "amount_shipping": 0,\n    "amount_tax": 0,\n    "breakdown": null\n  },\n  "ui_mode": "hosted_page",\n  "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n  "return_url": null,\n  "platform_account": "acct_z_Platform123abc",\n  "url_slug": "x7k9m2p4q8",\n  "payment_details": null,\n  "adaptive_pricing": null,\n  "currency_conversion": null,\n  "excluded_payment_method_types": null,\n  "integration_identifier": null,\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n  },\n  "managed_payments": null,\n  "name_collection": null,\n  "optional_items": null,\n  "origin_context": null,\n  "payment_method_configuration_details": null,\n  "permissions": null,\n  "presentment_details": null,\n  "redirect_on_completion": null,\n  "saved_payment_method_options": null,\n  "after_completion": null,\n  "tax_id_collection": null,\n  "wallet_options": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a Checkout Session',
    description: 'Retrieves a Checkout Session object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/checkout/sessions/:session' }],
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
            text: 'Returns a Checkout Session if a valid identifier was provided.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/checkout/sessions/:session' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst checkoutSession = await zoneless.checkout.sessions.retrieve(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncheckout_session = client.v1.checkout.sessions.retrieve(\n  "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$checkoutSession = $zoneless->checkout->sessions->retrieve(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  "object": "checkout.session",\n  "after_expiration": null,\n  "allow_promotion_codes": null,\n  "amount_subtotal": 4598,\n  "amount_total": 4598,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_address_collection": null,\n  "branding_settings": null,\n  "cancel_url": null,\n  "client_reference_id": null,\n  "client_secret": null,\n  "collected_information": null,\n  "consent": null,\n  "consent_collection": null,\n  "created": 1723910400,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer": null,\n  "customer_account": null,\n  "customer_creation": "if_required",\n  "customer_details": null,\n  "customer_email": null,\n  "discounts": null,\n  "expires_at": 1723996800,\n  "invoice": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "locale": null,\n  "metadata": {},\n  "mode": "payment",\n  "payment_intent": null,\n  "payment_link": null,\n  "payment_method_collection": "always",\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "payment_status": "unpaid",\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "recovered_from": null,\n  "setup_intent": null,\n  "shipping_address_collection": null,\n  "shipping_cost": null,\n  "shipping_options": [],\n  "status": "open",\n  "submit_type": null,\n  "subscription": null,\n  "success_url": "https://shop.example.com/order/complete",\n  "total_details": {\n    "amount_discount": 0,\n    "amount_shipping": 0,\n    "amount_tax": 0,\n    "breakdown": null\n  },\n  "ui_mode": "hosted_page",\n  "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n  "return_url": null,\n  "platform_account": "acct_z_Platform123abc",\n  "url_slug": "x7k9m2p4q8",\n  "payment_details": null,\n  "adaptive_pricing": null,\n  "currency_conversion": null,\n  "excluded_payment_method_types": null,\n  "integration_identifier": null,\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n  },\n  "managed_payments": null,\n  "name_collection": null,\n  "optional_items": null,\n  "origin_context": null,\n  "payment_method_configuration_details": null,\n  "permissions": null,\n  "presentment_details": null,\n  "redirect_on_completion": null,\n  "saved_payment_method_options": null,\n  "after_completion": null,\n  "tax_id_collection": null,\n  "wallet_options": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all Checkout Sessions',
    description: 'Returns a list of Checkout Sessions.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/list',
    endpoints: [{ method: 'GET', path: '/v1/checkout/sessions' }],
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
                  'Only return Checkout Sessions for the Customer specified by this customer ID.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'Only return Checkout Sessions with this status.',
                enumValues: ['complete', 'expired', 'open'],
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
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return Checkout Sessions that were created during the given date interval.',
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
                  'Only return Checkout Sessions for the Account specified by this ID.',
              },
              {
                name: 'customer_details',
                type: 'object',
                description:
                  'Only return Checkout Sessions with the given customer details.',
                children: [
                  {
                    name: 'email',
                    type: 'string',
                    description:
                      'Only return Checkout Sessions with this customer email.',
                    required: true,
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
                name: 'payment_intent',
                type: 'string',
                description:
                  'Only return Checkout Sessions for the PaymentIntent specified by this ID.',
              },
              {
                name: 'payment_link',
                type: 'string',
                description:
                  'Only return Checkout Sessions for the Payment Link specified by this ID.',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  'Only return Checkout Sessions for the Subscription specified by this ID.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> Checkout Sessions, starting after Checkout Session <code>starting_after</code>. Each entry in the array is a separate <code>Checkout Session</code> object. If no more Checkout Sessions are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/checkout/sessions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/checkout/sessions?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst checkoutSessions = await zoneless.checkout.sessions.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncheckout_sessions = client.v1.checkout.sessions.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$checkoutSessions = $zoneless->checkout->sessions->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/checkout/sessions",\n  "has_more": false,\n  "data": [\n    {\n      "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n      "object": "checkout.session",\n      "after_expiration": null,\n      "allow_promotion_codes": null,\n      "amount_subtotal": 4598,\n      "amount_total": 4598,\n      "automatic_tax": {\n        "enabled": false,\n        "liability": null,\n        "provider": null,\n        "status": null\n      },\n      "billing_address_collection": null,\n      "branding_settings": null,\n      "cancel_url": null,\n      "client_reference_id": null,\n      "client_secret": null,\n      "collected_information": null,\n      "consent": null,\n      "consent_collection": null,\n      "created": 1723910400,\n      "currency": "usdc",\n      "custom_fields": [],\n      "custom_text": {\n        "after_submit": null,\n        "shipping_address": null,\n        "submit": null,\n        "terms_of_service_acceptance": null\n      },\n      "customer": null,\n      "customer_account": null,\n      "customer_creation": "if_required",\n      "customer_details": null,\n      "customer_email": null,\n      "discounts": null,\n      "expires_at": 1723996800,\n      "invoice": null,\n      "invoice_creation": {\n        "enabled": false,\n        "invoice_data": {\n          "account_tax_ids": null,\n          "custom_fields": null,\n          "description": null,\n          "footer": null,\n          "issuer": null,\n          "metadata": {},\n          "rendering_options": null\n        }\n      },\n      "livemode": false,\n      "locale": null,\n      "metadata": {},\n      "mode": "payment",\n      "payment_intent": null,\n      "payment_link": null,\n      "payment_method_collection": "always",\n      "payment_method_options": {\n        "crypto": {}\n      },\n      "payment_method_types": [\n        "crypto"\n      ],\n      "payment_status": "unpaid",\n      "phone_number_collection": {\n        "enabled": false\n      },\n      "recovered_from": null,\n      "setup_intent": null,\n      "shipping_address_collection": null,\n      "shipping_cost": null,\n      "shipping_options": [],\n      "status": "open",\n      "submit_type": null,\n      "subscription": null,\n      "success_url": "https://shop.example.com/order/complete",\n      "total_details": {\n        "amount_discount": 0,\n        "amount_shipping": 0,\n        "amount_tax": 0,\n        "breakdown": null\n      },\n      "ui_mode": "hosted_page",\n      "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n      "return_url": null,\n      "platform_account": "acct_z_Platform123abc",\n      "url_slug": "x7k9m2p4q8",\n      "payment_details": null,\n      "adaptive_pricing": null,\n      "currency_conversion": null,\n      "excluded_payment_method_types": null,\n      "integration_identifier": null,\n      "line_items": {\n        "object": "list",\n        "data": [\n          {\n            "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n            "object": "item",\n            "amount_discount": 0,\n            "amount_subtotal": 4598,\n            "amount_tax": 0,\n            "amount_total": 4598,\n            "currency": "usdc",\n            "description": "Canvas Tote",\n            "discounts": [],\n            "metadata": {},\n            "quantity": 2,\n            "taxes": [],\n            "price": {\n              "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n              "object": "price",\n              "active": true,\n              "billing_scheme": "per_unit",\n              "created": 1723910400,\n              "currency": "usdc",\n              "custom_unit_amount": null,\n              "livemode": false,\n              "lookup_key": null,\n              "metadata": {},\n              "nickname": null,\n              "product": "prod_z_9K2mLpQ8vRxWnJc4",\n              "recurring": null,\n              "tax_behavior": "unspecified",\n              "tiers_mode": null,\n              "transform_quantity": null,\n              "type": "one_time",\n              "unit_amount": 2299,\n              "unit_amount_decimal": "2299",\n              "platform_account": "acct_z_Platform123abc",\n              "subscription_plan_pda": null\n            }\n          }\n        ],\n        "has_more": false,\n        "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n      },\n      "managed_payments": null,\n      "name_collection": null,\n      "optional_items": null,\n      "origin_context": null,\n      "payment_method_configuration_details": null,\n      "permissions": null,\n      "presentment_details": null,\n      "redirect_on_completion": null,\n      "saved_payment_method_options": null,\n      "after_completion": null,\n      "tax_id_collection": null,\n      "wallet_options": null\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list-line-items',
    title: "Retrieve a Checkout Session's line items",
    description:
      "Returns a Checkout Session's line items directly, without expanding <code>line_items</code> on the whole Session.",
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/line_items',
    endpoints: [
      { method: 'GET', path: '/v1/checkout/sessions/:session/line_items' },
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> line items for the given Checkout Session, starting after line item <code>starting_after</code>. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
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
                          '<strong>Difference from Stripe:</strong> Stripe lists many jurisdiction-specific <code>tax_type</code> values. Zoneless types this as a plain string.',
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
              path: '/v1/checkout/sessions/:session/line_items',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst lineItems = await zoneless.checkout.sessions.listLineItems(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nline_items = client.v1.checkout.sessions.line_items.list(\n  "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$lineItems = $zoneless->checkout->sessions->allLineItems(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items",\n  "has_more": false,\n  "data": [\n    {\n      "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n      "object": "item",\n      "amount_discount": 0,\n      "amount_subtotal": 4598,\n      "amount_tax": 0,\n      "amount_total": 4598,\n      "currency": "usdc",\n      "description": "Canvas Tote",\n      "discounts": [],\n      "metadata": {},\n      "quantity": 2,\n      "taxes": [],\n      "price": {\n        "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n        "object": "price",\n        "active": true,\n        "billing_scheme": "per_unit",\n        "created": 1723910400,\n        "currency": "usdc",\n        "custom_unit_amount": null,\n        "livemode": false,\n        "lookup_key": null,\n        "metadata": {},\n        "nickname": null,\n        "product": "prod_z_9K2mLpQ8vRxWnJc4",\n        "recurring": null,\n        "tax_behavior": "unspecified",\n        "tiers_mode": null,\n        "transform_quantity": null,\n        "type": "one_time",\n        "unit_amount": 2299,\n        "unit_amount_decimal": "2299",\n        "platform_account": "acct_z_Platform123abc",\n        "subscription_plan_pda": null\n      }\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'expire',
    title: 'Expire a Checkout Session',
    description:
      'Expires a Checkout Session that is in <code>open</code> status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.',
    stripeDocsUrl: 'https://docs.stripe.com/api/checkout/sessions/expire',
    endpoints: [
      { method: 'POST', path: '/v1/checkout/sessions/:session/expire' },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Note: ',
            text: 'Only Checkout Sessions in <code>open</code> status can be expired. Attempting to expire an already-completed or already-expired Session returns an error.',
            html: true,
          },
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
            text: "Returns a Checkout Session object if the expiration succeeds. Returns an error if the Session has already expired or isn't in an expirable state.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/checkout/sessions/:session/expire',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/expire \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst checkoutSession = await zoneless.checkout.sessions.expire(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncheckout_session = client.v1.checkout.sessions.expire("cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$checkoutSession = $zoneless->checkout->sessions->expire(\n  'cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY",\n  "object": "checkout.session",\n  "after_expiration": null,\n  "allow_promotion_codes": null,\n  "amount_subtotal": 4598,\n  "amount_total": 4598,\n  "automatic_tax": {\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_address_collection": null,\n  "branding_settings": null,\n  "cancel_url": null,\n  "client_reference_id": null,\n  "client_secret": null,\n  "collected_information": null,\n  "consent": null,\n  "consent_collection": null,\n  "created": 1723910400,\n  "currency": "usdc",\n  "custom_fields": [],\n  "custom_text": {\n    "after_submit": null,\n    "shipping_address": null,\n    "submit": null,\n    "terms_of_service_acceptance": null\n  },\n  "customer": null,\n  "customer_account": null,\n  "customer_creation": "if_required",\n  "customer_details": null,\n  "customer_email": null,\n  "discounts": null,\n  "expires_at": 1723996800,\n  "invoice": null,\n  "invoice_creation": {\n    "enabled": false,\n    "invoice_data": {\n      "account_tax_ids": null,\n      "custom_fields": null,\n      "description": null,\n      "footer": null,\n      "issuer": null,\n      "metadata": {},\n      "rendering_options": null\n    }\n  },\n  "livemode": false,\n  "locale": null,\n  "metadata": {},\n  "mode": "payment",\n  "payment_intent": null,\n  "payment_link": null,\n  "payment_method_collection": "always",\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "payment_status": "unpaid",\n  "phone_number_collection": {\n    "enabled": false\n  },\n  "recovered_from": null,\n  "setup_intent": null,\n  "shipping_address_collection": null,\n  "shipping_cost": null,\n  "shipping_options": [],\n  "status": "open",\n  "submit_type": null,\n  "subscription": null,\n  "success_url": "https://shop.example.com/order/complete",\n  "total_details": {\n    "amount_discount": 0,\n    "amount_shipping": 0,\n    "amount_tax": 0,\n    "breakdown": null\n  },\n  "ui_mode": "hosted_page",\n  "url": "https://checkout.yourdomain.com/c/x7k9m2p4q8",\n  "return_url": null,\n  "platform_account": "acct_z_Platform123abc",\n  "url_slug": "x7k9m2p4q8",\n  "payment_details": null,\n  "adaptive_pricing": null,\n  "currency_conversion": null,\n  "excluded_payment_method_types": null,\n  "integration_identifier": null,\n  "line_items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "li_z_1RqBEoLkdIwHu7ixWtXug1yk",\n        "object": "item",\n        "amount_discount": 0,\n        "amount_subtotal": 4598,\n        "amount_tax": 0,\n        "amount_total": 4598,\n        "currency": "usdc",\n        "description": "Canvas Tote",\n        "discounts": [],\n        "metadata": {},\n        "quantity": 2,\n        "taxes": [],\n        "price": {\n          "id": "price_z_1RqEsLkdIwHu7ix7Ssho8Cl",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1723910400,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": null,\n          "product": "prod_z_9K2mLpQ8vRxWnJc4",\n          "recurring": null,\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "one_time",\n          "unit_amount": 2299,\n          "unit_amount_decimal": "2299",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        }\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/checkout/sessions/cs_z_a8KmQ2vLpR5wT9bHxJcFnW4uY/line_items"\n  },\n  "managed_payments": null,\n  "name_collection": null,\n  "optional_items": null,\n  "origin_context": null,\n  "payment_method_configuration_details": null,\n  "permissions": null,\n  "presentment_details": null,\n  "redirect_on_completion": null,\n  "saved_payment_method_options": null,\n  "after_completion": null,\n  "tax_id_collection": null,\n  "wallet_options": null\n}',
          },
        ],
      },
    ],
  },
];
