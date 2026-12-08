// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const INVOICES_SUBSECTION: DocSubSection = {
  id: 'invoices',
  title: 'Invoices',
  children: [
    { id: 'object', title: 'The Invoice object' },
    { id: 'create', title: 'Create an invoice' },
    { id: 'update', title: 'Update an invoice' },
    { id: 'retrieve', title: 'Retrieve an invoice' },
    { id: 'list', title: 'List all invoices' },
    { id: 'delete', title: 'Delete a draft invoice' },
    { id: 'finalize', title: 'Finalize an invoice' },
    { id: 'mark_uncollectible', title: 'Mark an invoice as uncollectible' },
    { id: 'pay', title: 'Pay an invoice' },
    { id: 'void', title: 'Void an invoice' },
  ],
};

export const INVOICES_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Invoice object',
    description:
      'Invoices are statements of amounts owed by a customer. They are generated one-off, or periodically from a subscription. They contain invoice items and proration adjustments that may be caused by subscription upgrades or downgrades. Invoices settle in USDC on Solana.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/invoices',
        pageId: 'create',
        title: 'Create an invoice',
      },
      {
        method: 'POST',
        path: '/v1/invoices/:invoice',
        pageId: 'update',
        title: 'Update an invoice',
      },
      {
        method: 'GET',
        path: '/v1/invoices/:invoice',
        pageId: 'retrieve',
        title: 'Retrieve an invoice',
      },
      {
        method: 'GET',
        path: '/v1/invoices',
        pageId: 'list',
        title: 'List all invoices',
      },
      {
        method: 'DELETE',
        path: '/v1/invoices/:invoice',
        pageId: 'delete',
        title: 'Delete a draft invoice',
      },
      {
        method: 'POST',
        path: '/v1/invoices/:invoice/finalize',
        pageId: 'finalize',
        title: 'Finalize an invoice',
      },
      {
        method: 'POST',
        path: '/v1/invoices/:invoice/mark_uncollectible',
        pageId: 'mark_uncollectible',
        title: 'Mark an invoice as uncollectible',
      },
      {
        method: 'POST',
        path: '/v1/invoices/:invoice/pay',
        pageId: 'pay',
        title: 'Pay an invoice',
      },
      {
        method: 'POST',
        path: '/v1/invoices/:invoice/void',
        pageId: 'void',
        title: 'Void an invoice',
      },
    ],
    events: [
      {
        name: 'invoice.created',
        type: 'event',
        description: 'Occurs whenever a new invoice is created.',
      },
      {
        name: 'invoice.deleted',
        type: 'event',
        description: 'Occurs whenever a draft invoice is deleted.',
      },
      {
        name: 'invoice.finalized',
        type: 'event',
        description:
          'Occurs whenever a draft invoice is finalized and updated to be an open invoice.',
      },
      {
        name: 'invoice.marked_uncollectible',
        type: 'event',
        description: 'Occurs whenever an invoice is marked uncollectible.',
      },
      {
        name: 'invoice.paid',
        type: 'event',
        description:
          'Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.',
      },
      {
        name: 'invoice.payment_failed',
        type: 'event',
        description:
          'Occurs whenever an invoice payment attempt fails, for example due to insufficient USDC or a missing payment method.',
      },
      {
        name: 'invoice.payment_succeeded',
        type: 'event',
        description: 'Occurs whenever an invoice payment attempt succeeds.',
      },
      {
        name: 'invoice.updated',
        type: 'event',
        description:
          'Occurs whenever an invoice changes (for example, the invoice amount).',
      },
      {
        name: 'invoice.voided',
        type: 'event',
        description: 'Occurs whenever an invoice is voided.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'paragraph',
            text: 'If your invoice is configured for automatic collection, Zoneless finalizes the invoice and attempts payment after webhooks are delivered. If configured for <code>send_invoice</code>, Zoneless emails the customer with a link to the hosted invoice page. Any customer credit balance is applied before determining the amount due.',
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
                  'Unique identifier for the object. Zoneless invoice IDs are prefixed with <code>in_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'account_country',
                type: 'string',
                description:
                  'The country of the business associated with this invoice, most often the business creating the invoice.',
                nullable: true,
              },
              {
                name: 'account_name',
                type: 'string',
                description:
                  'The public name of the business associated with this invoice, most often the business creating the invoice.',
                nullable: true,
              },
              {
                name: 'amount_due',
                type: 'integer',
                description:
                  "Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, or if there is account credit that can be applied, <code>amount_due</code> may be 0. The payment collected for the invoice is for this amount. For USDC, this is cents (e.g., 100 = $1 USDC).",
              },
              {
                name: 'amount_overpaid',
                type: 'integer',
                description:
                  "Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.",
              },
              {
                name: 'amount_paid',
                type: 'integer',
                description:
                  'The amount, in the smallest currency unit, that was paid.',
              },
              {
                name: 'amount_remaining',
                type: 'integer',
                description:
                  'The difference between amount_due and amount_paid, in the smallest currency unit.',
              },
              {
                name: 'attempt_count',
                type: 'integer',
                description:
                  'Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count.',
              },
              {
                name: 'attempted',
                type: 'boolean',
                description:
                  'Whether an attempt has been made to pay the invoice. An invoice is not attempted until after the <code>invoice.created</code> webhook is delivered, so you might not want to display that invoice as unpaid to your users yet.',
              },
              {
                name: 'auto_advance',
                type: 'boolean',
                description:
                  "Controls whether Zoneless performs automatic collection of the invoice. If <code>false</code>, the invoice's state doesn't automatically advance without an explicit action.",
              },
              {
                name: 'billing_reason',
                type: 'enum',
                description:
                  'Indicates the reason why the invoice was created.',
                nullable: true,
                enumValues: [
                  'automatic_pending_invoice_item_invoice',
                  {
                    value: 'manual',
                    description:
                      'Unrelated to a subscription, for example created via the API or Dashboard.',
                  },
                  'quote_accept',
                  'subscription',
                  {
                    value: 'subscription_create',
                    description: 'A new subscription was created.',
                  },
                  {
                    value: 'subscription_cycle',
                    description: 'A subscription advanced into a new period.',
                  },
                  {
                    value: 'subscription_threshold',
                    description: 'A subscription reached a billing threshold.',
                  },
                  {
                    value: 'subscription_update',
                    description: 'A subscription was updated.',
                  },
                  'upcoming',
                ],
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'Either <code>charge_automatically</code> or <code>send_invoice</code>. When charging automatically, Zoneless attempts to pay this invoice using the default payment method attached to the customer. When sending an invoice, Zoneless emails the customer with payment instructions.',
                enumValues: [
                  {
                    value: 'charge_automatically',
                    description:
                      'Attempt payment using the default payment method attached to the customer.',
                  },
                  {
                    value: 'send_invoice',
                    description: 'Email payment instructions to the customer.',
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
                description: 'The ID of the customer to bill.',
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
                  "The customer's email. Until the invoice is finalized, this field equals <code>customer.email</code>. Once finalized, it is no longer updated.",
                nullable: true,
              },
              {
                name: 'customer_name',
                type: 'string',
                description:
                  "The customer's name. Until the invoice is finalized, this field equals <code>customer.name</code>. Once finalized, it is no longer updated.",
                nullable: true,
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the Dashboard.',
                nullable: true,
              },
              {
                name: 'due_date',
                type: 'timestamp',
                description:
                  'The date on which payment for this invoice is due. This value is <code>null</code> for invoices where <code>collection_method=charge_automatically</code>.',
                nullable: true,
              },
              {
                name: 'hosted_invoice_url',
                type: 'string',
                description:
                  'The URL for the hosted invoice page, which allows customers to view and pay an invoice. <code>null</code> if the invoice has not been finalized yet.',
                nullable: true,
              },
              {
                name: 'invoice_pdf',
                type: 'string',
                description:
                  'The link to download the PDF for the invoice. <code>null</code> if the invoice has not been finalized yet.',
                nullable: true,
              },
              {
                name: 'lines',
                type: 'object',
                description:
                  'The individual line items that make up the invoice. Sorted as: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.',
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Always has the value <code>list</code>.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each line item.',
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
                        name: 'amount',
                        type: 'integer',
                        description:
                          'The amount, in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).',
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
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the object. Often useful for displaying to users.',
                        nullable: true,
                      },
                      {
                        name: 'discount_amounts',
                        type: 'array of objects',
                        description:
                          'The amount of discount calculated per discount for this line item.',
                        nullable: true,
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
                      {
                        name: 'discountable',
                        type: 'boolean',
                        description:
                          'If true, discounts will apply to this line item. Always false for prorations.',
                      },
                      {
                        name: 'discounts',
                        type: 'array of strings',
                        description:
                          'The discounts applied to the invoice line item. Line item discounts are applied before invoice discounts.',
                      },
                      {
                        name: 'invoice',
                        type: 'string',
                        description:
                          'The ID of the invoice that contains this line item.',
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
                          'Set of key-value pairs that you can attach to an object. For subscription line items, this reflects the current metadata from the subscription unless the line was updated directly.',
                      },
                      {
                        name: 'parent',
                        type: 'object',
                        description:
                          'The parent that generated this line item.',
                        nullable: true,
                        children: [
                          {
                            name: 'invoice_item_details',
                            type: 'object',
                            description:
                              'Details about the invoice item that generated this line item. Present when type is invoice_item_details.',
                            nullable: true,
                            children: [
                              {
                                name: 'invoice_item',
                                type: 'string',
                                description:
                                  'The invoice item that generated this line item. Expandable.',
                                tooltip: {
                                  label: 'Expandable',
                                  content:
                                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                                },
                              },
                              {
                                name: 'proration',
                                type: 'boolean',
                                description: 'Whether this is a proration.',
                              },
                              {
                                name: 'proration_details',
                                type: 'object',
                                description:
                                  'Additional details for proration line items.',
                                nullable: true,
                                children: [
                                  {
                                    name: 'credited_items',
                                    type: 'object',
                                    description:
                                      'For a credit proration line_item, the original debit line_items to which the credit proration applies.',
                                    nullable: true,
                                    children: [
                                      {
                                        name: 'invoice',
                                        type: 'string',
                                        description:
                                          'Invoice containing the credited invoice line items.',
                                      },
                                      {
                                        name: 'invoice_line_items',
                                        type: 'array of strings',
                                        description:
                                          'Credited invoice line items.',
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                name: 'subscription',
                                type: 'string',
                                description:
                                  'The subscription that the invoice item belongs to.',
                                nullable: true,
                              },
                            ],
                          },
                          {
                            name: 'subscription_item_details',
                            type: 'object',
                            description:
                              'Details about the subscription item that generated this line item. Present when type is subscription_item_details.',
                            nullable: true,
                            children: [
                              {
                                name: 'invoice_item',
                                type: 'string',
                                description:
                                  'The invoice item that generated this line item. Expandable.',
                                nullable: true,
                                tooltip: {
                                  label: 'Expandable',
                                  content:
                                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                                },
                              },
                              {
                                name: 'proration',
                                type: 'boolean',
                                description: 'Whether this is a proration.',
                              },
                              {
                                name: 'proration_details',
                                type: 'object',
                                description:
                                  'Additional details for proration line items.',
                                nullable: true,
                                children: [
                                  {
                                    name: 'credited_items',
                                    type: 'object',
                                    description:
                                      'For a credit proration line_item, the original debit line_items to which the credit proration applies.',
                                    nullable: true,
                                    children: [
                                      {
                                        name: 'invoice',
                                        type: 'string',
                                        description:
                                          'Invoice containing the credited invoice line items.',
                                      },
                                      {
                                        name: 'invoice_line_items',
                                        type: 'array of strings',
                                        description:
                                          'Credited invoice line items.',
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                name: 'subscription',
                                type: 'string',
                                description:
                                  'The subscription that the subscription item belongs to.',
                                nullable: true,
                              },
                              {
                                name: 'subscription_item',
                                type: 'string',
                                description:
                                  'The subscription item that generated this line item.',
                              },
                            ],
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'The type of parent that generated this line item.',
                            enumValues: [
                              'invoice_item_details',
                              'subscription_item_details',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'period',
                        type: 'object',
                        description:
                          'The period this line item covers. For subscription line items, this is the subscription period. For invoice items, this is the time at which the invoice item was created or the period of the item.',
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
                        name: 'pretax_credit_amounts',
                        type: 'array of objects',
                        description:
                          'Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this line item.',
                        nullable: true,
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'The amount, in the smallest currency unit, of the pretax credit amount.',
                          },
                          {
                            name: 'credit_balance_transaction',
                            type: 'string',
                            description:
                              'The credit balance transaction that was applied to get this pretax credit amount. Present when type is credit_balance_transaction. Expandable.',
                            nullable: true,
                          },
                          {
                            name: 'discount',
                            type: 'string',
                            description:
                              'The discount that was applied to get this pretax credit amount. Present when type is discount. Expandable.',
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
                            description:
                              'Type of the pretax credit amount referenced.',
                            enumValues: [
                              'credit_balance_transaction',
                              'discount',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'pricing',
                        type: 'object',
                        description:
                          'The pricing information of the line item.',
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
                        name: 'quantity',
                        type: 'integer',
                        description:
                          'Quantity of units for the invoice line item in integer format. For full-precision quantity, use <code>quantity_decimal</code>.',
                        nullable: true,
                      },
                      {
                        name: 'quantity_decimal',
                        type: 'string',
                        description:
                          'Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.',
                        nullable: true,
                      },
                      {
                        name: 'subtotal',
                        type: 'integer',
                        description:
                          'The subtotal of the line item, in the smallest currency unit, before any discounts or taxes.',
                      },
                      {
                        name: 'taxes',
                        type: 'array of objects',
                        description: 'The tax information of the line item.',
                        nullable: true,
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'The amount of the tax, in the smallest currency unit.',
                          },
                          {
                            name: 'tax_behavior',
                            type: 'enum',
                            description:
                              'Whether this tax is inclusive or exclusive.',
                            enumValues: ['exclusive', 'inclusive'],
                          },
                          {
                            name: 'tax_rate_details',
                            type: 'object',
                            description:
                              'Additional details about the tax rate. Only present when type is tax_rate_details.',
                            nullable: true,
                            children: [
                              {
                                name: 'tax_rate',
                                type: 'string',
                                description: 'ID of the tax rate. Expandable.',
                                tooltip: {
                                  label: 'Expandable',
                                  content:
                                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                                },
                              },
                            ],
                          },
                          {
                            name: 'taxability_reason',
                            type: 'enum',
                            description:
                              'The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.',
                            enumValues: [
                              'customer_exempt',
                              'not_available',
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
                          {
                            name: 'type',
                            type: 'string',
                            description: 'The type of tax information.',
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
                    name: 'total_count',
                    type: 'integer',
                    description:
                      '<strong>Zoneless extension:</strong> Total number of line items on the invoice.',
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
                name: 'number',
                type: 'string',
                description:
                  "A unique, identifying string that appears on emails sent to the customer for this invoice. Starts with the customer's unique <code>invoice_prefix</code> if it is specified.",
                nullable: true,
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  'The status of the invoice, one of draft, open, paid, uncollectible, or void.',
                nullable: true,
                enumValues: ['draft', 'open', 'paid', 'uncollectible', 'void'],
              },
              {
                name: 'status_transitions',
                type: 'object',
                description:
                  'The timestamps at which the invoice status was updated.',
                children: [
                  {
                    name: 'finalized_at',
                    type: 'timestamp',
                    description:
                      'The time that the invoice draft was finalized.',
                    nullable: true,
                  },
                  {
                    name: 'marked_uncollectible_at',
                    type: 'timestamp',
                    description:
                      'The time that the invoice was marked uncollectible.',
                    nullable: true,
                  },
                  {
                    name: 'paid_at',
                    type: 'timestamp',
                    description: 'The time that the invoice was paid.',
                    nullable: true,
                  },
                  {
                    name: 'voided_at',
                    type: 'timestamp',
                    description: 'The time that the invoice was voided.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'subtotal',
                type: 'integer',
                description:
                  'Total of all subscriptions, invoice items, and prorations on the invoice before any invoice-level discount or exclusive tax is applied. Item discounts are already incorporated.',
              },
              {
                name: 'total',
                type: 'integer',
                description: 'Total after discounts and taxes.',
              },
            ],
            moreAttributes: [
              {
                name: 'account_tax_ids',
                type: 'array of strings',
                description:
                  'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
                nullable: true,
              },
              {
                name: 'amount_paid_off_stripe',
                type: 'integer',
                description:
                  'Amount, in the smallest currency unit, that was paid on the invoice outside of Zoneless.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Field name is retained for API parity; the value represents amounts paid outside of Zoneless.',
              },
              {
                name: 'amount_shipping',
                type: 'integer',
                description: 'The sum of all shipping amounts on the invoice.',
              },
              {
                name: 'application',
                type: 'string',
                description:
                  'ID of the Connect application that created the invoice.',
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Settings and latest results for automatic tax lookup for this invoice.',
                children: [
                  {
                    name: 'disabled_reason',
                    type: 'enum',
                    description:
                      'If Zoneless disabled automatic tax, this enum describes why.',
                    nullable: true,
                    enumValues: [
                      'finalization_requires_location_inputs',
                      'finalization_system_error',
                    ],
                  },
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Whether Zoneless automatically computes tax on this invoice.',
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
                          'The connected account being referenced when <code>type</code> is <code>account</code>.',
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
                      'The status of the most recent automated tax calculation for this invoice.',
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
                name: 'automatically_finalizes_at',
                type: 'timestamp',
                description:
                  'The time when this invoice is currently scheduled to be automatically finalized. <code>null</code> if the invoice is not scheduled to finalize, or if it is no longer in draft.',
                nullable: true,
              },
              {
                name: 'confirmation_secret',
                type: 'object',
                description:
                  'The confirmation secret associated with this invoice. Contains the <code>client_secret</code> of the PaymentIntent created during invoice finalization.',
                nullable: true,
                children: [
                  {
                    name: 'client_secret',
                    type: 'string',
                    description:
                      'The client secret of the payment created for the invoice after finalization.',
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of client secret. Currently always <code>payment_intent</code>.',
                  },
                ],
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
                name: 'customer_account',
                type: 'string',
                description:
                  'The ID of the account representing the customer to bill.',
                nullable: true,
              },
              {
                name: 'customer_address',
                type: 'object',
                description:
                  "The customer's address. Until the invoice is finalized, this field equals <code>customer.address</code>. Once finalized, it is no longer updated.",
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
                      'State, county, province, or region (ISO 3166-2).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'customer_phone',
                type: 'string',
                description:
                  "The customer's phone number. Until the invoice is finalized, this field equals <code>customer.phone</code>. Once finalized, it is no longer updated.",
                nullable: true,
              },
              {
                name: 'customer_shipping',
                type: 'object',
                description:
                  "The customer's shipping information. Until the invoice is finalized, this field equals <code>customer.shipping</code>. Once finalized, it is no longer updated.",
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Customer shipping address.',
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
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Customer phone (including extension).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'customer_tax_exempt',
                type: 'enum',
                description:
                  "The customer's tax exempt status. Until the invoice is finalized, this field equals <code>customer.tax_exempt</code>. Once finalized, it is no longer updated.",
                nullable: true,
                enumValues: ['exempt', 'none', 'reverse'],
              },
              {
                name: 'customer_tax_ids',
                type: 'array of objects',
                description:
                  "The customer's tax IDs. Until the invoice is finalized, this field contains the same tax IDs as <code>customer.tax_ids</code>. Once finalized, it is no longer updated.",
                nullable: true,
                enumNote:
                  'Stripe supports 100+ country-specific tax ID types; kept as a plain string here for maintainability, matching CustomerTaxId.type.',
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of the tax ID (e.g. <code>us_ein</code>, <code>eu_vat</code>).',
                    enumNote:
                      '<strong>Difference from Stripe:</strong> Stripe supports 100+ country-specific tax ID types. Zoneless keeps this as a plain string for maintainability.',
                  },
                  {
                    name: 'value',
                    type: 'string',
                    description: 'The value of the tax ID.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.',
                nullable: true,
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of objects',
                description: 'The tax rates applied to this invoice, if any.',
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
                name: 'discounts',
                type: 'array of strings',
                description:
                  'The discounts applied to the invoice. Line item discounts are applied before invoice discounts.',
              },
              {
                name: 'effective_at',
                type: 'timestamp',
                description:
                  'The date when this invoice is in effect. Same as <code>finalized_at</code> unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.',
                nullable: true,
              },
              {
                name: 'ending_balance',
                type: 'integer',
                description:
                  'Ending customer balance after the invoice is finalized. <code>null</code> if the invoice has not been finalized yet.',
                nullable: true,
              },
              {
                name: 'footer',
                type: 'string',
                description: 'Footer displayed on the invoice.',
                nullable: true,
              },
              {
                name: 'from_invoice',
                type: 'object',
                description:
                  'Details of the invoice that was cloned for a revision.',
                nullable: true,
                children: [
                  {
                    name: 'action',
                    type: 'string',
                    description:
                      'The relation between this invoice and the cloned invoice.',
                  },
                  {
                    name: 'invoice',
                    type: 'string',
                    description: 'The invoice that was cloned.',
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                ],
              },
              {
                name: 'issuer',
                type: 'object',
                description:
                  'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
                children: [
                  {
                    name: 'account',
                    type: 'string',
                    description:
                      'The connected account being referenced when <code>type</code> is <code>account</code>.',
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
                name: 'last_finalization_error',
                type: 'object',
                description:
                  'The error encountered during the previous attempt to finalize the invoice. Cleared when the invoice is successfully finalized.',
                nullable: true,
                children: [
                  {
                    name: 'advice_code',
                    type: 'string',
                    description:
                      'For card errors resulting from a card issuer decline, a short string indicating how to proceed with an error if they provide one.',
                    nullable: true,
                  },
                  {
                    name: 'code',
                    type: 'string',
                    description:
                      'For some errors that could be handled programmatically, a short string indicating the error code reported.',
                    nullable: true,
                  },
                  {
                    name: 'doc_url',
                    type: 'string',
                    description:
                      'A URL to more information about the error code reported.',
                    nullable: true,
                  },
                  {
                    name: 'message',
                    type: 'string',
                    description:
                      'A human-readable message providing more details about the error.',
                    nullable: true,
                  },
                  {
                    name: 'network_advice_code',
                    type: 'string',
                    description:
                      'For card errors resulting from a card issuer decline, a 2 digit code which indicates the advice given to merchant by the card network on how to proceed with an error.',
                    nullable: true,
                  },
                  {
                    name: 'network_decline_code',
                    type: 'string',
                    description:
                      'For payments declined by the network, an alphanumeric code which indicates the reason the payment failed.',
                    nullable: true,
                  },
                  {
                    name: 'param',
                    type: 'string',
                    description:
                      'If the error is parameter-specific, the parameter related to the error.',
                    nullable: true,
                  },
                  {
                    name: 'payment_method_type',
                    type: 'string',
                    description:
                      'If the error is specific to the type of payment method, the payment method type that had a problem. Only populated for invoice-related errors.',
                    nullable: true,
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description: 'The type of error returned.',
                    enumValues: [
                      'api_error',
                      'card_error',
                      'idempotency_error',
                      'invalid_request_error',
                    ],
                  },
                ],
              },
              {
                name: 'latest_revision',
                type: 'string',
                description:
                  'The ID of the most recent non-draft revision of this invoice.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'next_payment_attempt',
                type: 'timestamp',
                description:
                  'The time at which payment will next be attempted. <code>null</code> for invoices where <code>collection_method=send_invoice</code>.',
                nullable: true,
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'parent',
                type: 'object',
                description: 'The parent that generated this invoice.',
                nullable: true,
                children: [
                  {
                    name: 'quote_details',
                    type: 'object',
                    description:
                      'Details about the quote that generated this invoice.',
                    nullable: true,
                    children: [
                      {
                        name: 'quote',
                        type: 'string',
                        description: 'The quote that generated this invoice.',
                      },
                    ],
                  },
                  {
                    name: 'subscription_details',
                    type: 'object',
                    description:
                      'Details about the subscription that generated this invoice.',
                    nullable: true,
                    children: [
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Subscription metadata snapshotted when the invoice is created. Becomes immutable at finalization.',
                        nullable: true,
                      },
                      {
                        name: 'subscription',
                        type: 'string',
                        description:
                          'The subscription that generated this invoice.',
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                      {
                        name: 'subscription_proration_date',
                        type: 'timestamp',
                        description:
                          'Only set for upcoming invoices that preview prorations. The time used to calculate prorations.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'The type of parent that generated this invoice.',
                    enumValues: [
                      {
                        value: 'quote_details',
                        description:
                          'Details of the parent can be found in the <code>quote_details</code> hash.',
                      },
                      {
                        value: 'subscription_details',
                        description:
                          'Details of the parent can be found in the <code>subscription_details</code> hash.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Configuration settings for payment collection when the invoice is finalized.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless only accepts USDC wallet payments, so only the <code>crypto</code> payment method options bag is exposed.',
                children: [
                  {
                    name: 'default_mandate',
                    type: 'string',
                    description:
                      "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's <code>default_payment_method</code> or <code>default_source</code>, if set.",
                    nullable: true,
                  },
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration to provide when collecting payment for the invoice.',
                    nullable: true,
                  },
                  {
                    name: 'payment_method_types',
                    type: 'array of strings',
                    description:
                      'The list of payment method types to provide when collecting payment for the invoice. If not set, Zoneless attempts to determine the types to use automatically.',
                    nullable: true,
                    enumNote:
                      '<strong>Difference from Stripe:</strong> Zoneless only supports <code>crypto</code>. Card and other fiat payment method types are not available.',
                  },
                ],
              },
              {
                name: 'payments',
                type: 'object',
                description: 'Payments for this invoice.',
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Always has the value <code>list</code>.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each invoice payment.',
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
                        name: 'amount_paid',
                        type: 'integer',
                        description:
                          "Amount that was actually paid for this invoice, in the smallest currency unit. This field is null until the payment is paid. This amount can be less than amount_requested if the PaymentIntent's amount_received is not sufficient to pay all of the invoices that it is attached to.",
                        nullable: true,
                      },
                      {
                        name: 'amount_requested',
                        type: 'integer',
                        description:
                          'Amount intended to be paid toward this invoice, in the smallest currency unit.',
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
                          'Three-letter ISO currency code, in lowercase. Must be a supported currency.',
                      },
                      {
                        name: 'invoice',
                        type: 'string',
                        description: 'The invoice that was paid. Expandable.',
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                      {
                        name: 'is_default',
                        type: 'boolean',
                        description:
                          "Zoneless automatically creates a default InvoicePayment when the invoice is finalized, and keeps it synchronized with the invoice's amount_remaining. The PaymentIntent associated with the default payment can't be edited or canceled directly.",
                      },
                      {
                        name: 'livemode',
                        type: 'boolean',
                        description:
                          'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
                      },
                      {
                        name: 'payment',
                        type: 'object',
                        description: 'The details on the payment.',
                        children: [
                          {
                            name: 'charge',
                            type: 'string',
                            description:
                              'ID of the successful charge for this payment when type is charge. Charge is only surfaced if the charge object is not associated with a payment intent. If the charge object does have a payment intent, the Invoice Payment surfaces the payment intent instead. Expandable.',
                            nullable: true,
                            tooltip: {
                              label: 'Expandable',
                              content:
                                'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                            },
                          },
                          {
                            name: 'payment_intent',
                            type: 'string',
                            description:
                              'ID of the PaymentIntent associated with this payment when type is payment_intent. Expandable.',
                            nullable: true,
                            tooltip: {
                              label: 'Expandable',
                              content:
                                'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                            },
                          },
                          {
                            name: 'payment_record',
                            type: 'string',
                            description:
                              'ID of the PaymentRecord associated with this payment when type is payment_record. Expandable.',
                            nullable: true,
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'Type of payment object associated with this invoice payment.',
                            enumValues: [
                              'charge',
                              'payment_intent',
                              'payment_record',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'status',
                        type: 'enum',
                        description:
                          'The status of the payment, one of open, paid, or canceled.',
                        enumValues: ['open', 'paid', 'canceled'],
                      },
                      {
                        name: 'status_transitions',
                        type: 'object',
                        description:
                          "The timestamps when the payment's status was updated.",
                        children: [
                          {
                            name: 'canceled_at',
                            type: 'timestamp',
                            description:
                              'The time that the payment was canceled.',
                            nullable: true,
                          },
                          {
                            name: 'paid_at',
                            type: 'timestamp',
                            description: 'The time that the payment succeeded.',
                            nullable: true,
                          },
                        ],
                      },
                      {
                        name: 'platform_account',
                        type: 'string',
                        description:
                          '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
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
                    name: 'total_count',
                    type: 'integer',
                    description:
                      '<strong>Zoneless extension:</strong> Total number of payments on the invoice.',
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: 'The URL where this list can be accessed.',
                  },
                ],
              },
              {
                name: 'period_end',
                type: 'timestamp',
                description:
                  'The latest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.',
              },
              {
                name: 'period_start',
                type: 'timestamp',
                description:
                  'The earliest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.',
              },
              {
                name: 'post_payment_credit_notes_amount',
                type: 'integer',
                description:
                  'Total amount of all post-payment credit notes issued for this invoice.',
              },
              {
                name: 'pre_payment_credit_notes_amount',
                type: 'integer',
                description:
                  'Total amount of all pre-payment credit notes issued for this invoice.',
              },
              {
                name: 'receipt_number',
                type: 'string',
                description:
                  'The transaction number that appears on email receipts sent for this invoice.',
                nullable: true,
              },
              {
                name: 'rendering',
                type: 'object',
                description:
                  'The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as PDF and Hosted Invoice Page.',
                nullable: true,
                children: [
                  {
                    name: 'amount_tax_display',
                    type: 'string',
                    description:
                      'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of <code>exclude_tax</code> or <code>include_inclusive_tax</code>.',
                    nullable: true,
                  },
                  {
                    name: 'pdf',
                    type: 'object',
                    description: 'Invoice PDF rendering options.',
                    nullable: true,
                    children: [
                      {
                        name: 'page_size',
                        type: 'enum',
                        description:
                          'Page size of the invoice PDF. If set to <code>auto</code>, page size switches to <code>a4</code> or <code>letter</code> based on customer locale.',
                        nullable: true,
                        enumValues: ['a4', 'auto', 'letter'],
                      },
                    ],
                  },
                  {
                    name: 'template',
                    type: 'string',
                    description:
                      'ID of the rendering template that the invoice is formatted by.',
                    nullable: true,
                  },
                  {
                    name: 'template_version',
                    type: 'integer',
                    description:
                      'Version of the rendering template that the invoice is using.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'shipping_cost',
                type: 'object',
                description:
                  'The details of the cost of shipping, including the shipping rate applied on the invoice.',
                nullable: true,
                children: [
                  {
                    name: 'amount_subtotal',
                    type: 'integer',
                    description:
                      'Total shipping cost before any taxes are applied.',
                  },
                  {
                    name: 'amount_tax',
                    type: 'integer',
                    description:
                      'Total tax amount applied due to shipping costs. Defaults to 0 if no tax was applied.',
                  },
                  {
                    name: 'amount_total',
                    type: 'integer',
                    description: 'Total shipping cost after taxes are applied.',
                  },
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the shipping rate for this invoice.',
                    nullable: true,
                  },
                  {
                    name: 'taxes',
                    type: 'array of objects',
                    description:
                      'The taxes applied to the shipping rate. Expandable.',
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
                          'The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.',
                        nullable: true,
                        enumValues: [
                          'customer_exempt',
                          'not_available',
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
                name: 'shipping_details',
                type: 'object',
                description:
                  'Shipping details for the invoice. The invoice PDF uses <code>shipping_details</code> if set; otherwise it renders the shipping address from the customer.',
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Customer shipping address.',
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
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Customer phone (including extension).',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'starting_balance',
                type: 'integer',
                description:
                  'Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this is the current customer balance.',
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about an invoice shown on the customer's payment statement or receipt.",
                nullable: true,
              },
              {
                name: 'subtotal_excluding_tax',
                type: 'integer',
                description:
                  'The integer amount in the smallest currency unit representing the subtotal of the invoice before any invoice-level discount or tax is applied. Item discounts are already incorporated.',
                nullable: true,
              },
              {
                name: 'test_clock',
                type: 'string',
                description: 'ID of the test clock this invoice belongs to.',
                nullable: true,
              },
              {
                name: 'threshold_reason',
                type: 'object',
                description:
                  'If <code>billing_reason</code> is <code>subscription_threshold</code>, this returns more information on which threshold rules triggered the invoice.',
                nullable: true,
                children: [
                  {
                    name: 'amount_gte',
                    type: 'integer',
                    description:
                      'The total invoice amount threshold boundary if it triggered the threshold invoice.',
                    nullable: true,
                  },
                  {
                    name: 'item_reasons',
                    type: 'array of objects',
                    description:
                      'Indicates which line items triggered a threshold invoice.',
                    children: [
                      {
                        name: 'line_item_ids',
                        type: 'array of strings',
                        description:
                          'The IDs of the line items that triggered the threshold invoice.',
                      },
                      {
                        name: 'usage_gte',
                        type: 'integer',
                        description:
                          'The quantity threshold boundary that applied to the given line item.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'total_discount_amounts',
                type: 'array of objects',
                description:
                  'The aggregate amounts calculated per discount across all line items.',
                nullable: true,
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
              {
                name: 'total_excluding_tax',
                type: 'integer',
                description:
                  'The integer amount in the smallest currency unit representing the total amount of the invoice including all discounts but excluding all tax.',
                nullable: true,
              },
              {
                name: 'total_pretax_credit_amounts',
                type: 'array of objects',
                description:
                  'Pretax credit amounts (for example discounts or credit grants) that apply to this invoice, combined across all invoice line items.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount, in the smallest currency unit, of the pretax credit amount.',
                  },
                  {
                    name: 'credit_balance_transaction',
                    type: 'string',
                    description:
                      'The credit balance transaction that was applied to get this pretax credit amount. Present when type is credit_balance_transaction. Expandable.',
                    nullable: true,
                  },
                  {
                    name: 'discount',
                    type: 'string',
                    description:
                      'The discount that was applied to get this pretax credit amount. Present when type is discount. Expandable.',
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
                    description: 'Type of the pretax credit amount referenced.',
                    enumValues: ['credit_balance_transaction', 'discount'],
                  },
                ],
              },
              {
                name: 'total_taxes',
                type: 'array of objects',
                description: 'The aggregate tax information of all line items.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount of the tax, in the smallest currency unit.',
                  },
                  {
                    name: 'tax_behavior',
                    type: 'enum',
                    description: 'Whether this tax is inclusive or exclusive.',
                    enumValues: ['exclusive', 'inclusive'],
                  },
                  {
                    name: 'tax_rate_details',
                    type: 'object',
                    description:
                      'Additional details about the tax rate. Only present when type is tax_rate_details.',
                    nullable: true,
                    children: [
                      {
                        name: 'tax_rate',
                        type: 'string',
                        description: 'ID of the tax rate. Expandable.',
                        tooltip: {
                          label: 'Expandable',
                          content:
                            'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                        },
                      },
                    ],
                  },
                  {
                    name: 'taxability_reason',
                    type: 'enum',
                    description:
                      'The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.',
                    enumValues: [
                      'customer_exempt',
                      'not_available',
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
                  {
                    name: 'type',
                    type: 'string',
                    description: 'The type of tax information.',
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> The account (if any) the payment will be attributed to for tax reporting, and where funds from the payment will be transferred to.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.',
                    nullable: true,
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The account where funds from the payment will be transferred upon payment success.',
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                ],
              },
              {
                name: 'webhooks_delivered_at',
                type: 'timestamp',
                description:
                  'Invoices are automatically paid or sent after webhooks are delivered, or until all webhook delivery attempts have been exhausted. This field tracks when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this is set while the invoice is being created.',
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
            title: 'THE INVOICE OBJECT',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create an invoice',
    description:
      'Creates a draft invoice for a given customer. The invoice remains a draft until you finalize it, which allows you to pay or send the invoice to your customer.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/create',
    endpoints: [{ method: 'POST', path: '/v1/invoices' }],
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
                description: 'The ID of the customer to bill.',
                required: true,
                requiredText: 'Required unless from_invoice is provided',
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'Either <code>charge_automatically</code> or <code>send_invoice</code>. When charging automatically, the invoice is paid using the default payment method attached to the customer. When sending an invoice, the customer is emailed payment instructions. Defaults to <code>charge_automatically</code>.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'The currency to create this invoice in. Defaults to that of <code>customer</code> if not specified. Use <code>usdc</code>.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the dashboard.',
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
            ],
            moreAttributes: [
              {
                name: 'account_tax_ids',
                type: 'array of strings',
                description:
                  'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
                nullable: true,
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "A fee in the smallest currency unit that will be applied to the invoice and transferred to the application owner's account.",
              },
              {
                name: 'auto_advance',
                type: 'boolean',
                description:
                  "Controls whether automatic collection of the invoice is performed. If <code>false</code>, the invoice's state doesn't automatically advance without an explicit action.",
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Settings for automatic tax lookup for this invoice.',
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
                name: 'automatically_finalizes_at',
                type: 'integer',
                description:
                  "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.",
              },
              {
                name: 'custom_fields',
                type: 'array of objects',
                description:
                  'A list of up to 4 custom fields to be displayed on the invoice.',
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
                name: 'customer_account',
                type: 'string',
                description: 'The ID of the account to bill.',
              },
              {
                name: 'days_until_due',
                type: 'integer',
                description:
                  'The number of days from when the invoice is created until it is due. Valid only for invoices where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.',
                nullable: true,
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates that will apply to any line item that does not have <code>tax_rates</code> set.',
              },
              {
                name: 'discounts',
                type: 'array of objects | string',
                description:
                  "The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.",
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
                name: 'due_date',
                type: 'integer',
                description:
                  'The date on which payment for this invoice is due. Valid only for invoices where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'effective_at',
                type: 'integer',
                description:
                  'The date when this invoice is in effect. Same as <code>finalized_at</code> unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.',
                nullable: true,
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'footer',
                type: 'string',
                description: 'Footer to be displayed on the invoice.',
                nullable: true,
              },
              {
                name: 'from_invoice',
                type: 'object',
                description:
                  'Revise an existing invoice. The new invoice will be created in <code>status=draft</code>.',
                required: true,
                requiredText: 'Required unless customer is provided',
                children: [
                  {
                    name: 'action',
                    type: 'string',
                    description:
                      'The relation between the new invoice and the original invoice. Only <code>revision</code> is permitted.',
                    required: true,
                  },
                  {
                    name: 'invoice',
                    type: 'string',
                    description:
                      'The <code>id</code> of the invoice that will be cloned.',
                    required: true,
                  },
                ],
              },
              {
                name: 'issuer',
                type: 'object',
                description:
                  'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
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
                    description:
                      'Type of the account referenced. <code>account</code> is a connected account related to the account making the request; <code>self</code> is the account making the request.',
                    required: true,
                    enumValues: ['account', 'self'],
                  },
                ],
              },
              {
                name: 'number',
                type: 'string',
                description:
                  'Set the number for this invoice. If no number is present, one is assigned automatically when the invoice is finalized. Maximum length is 26 characters.',
                nullable: true,
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.',
                nullable: true,
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Configuration settings for payment collection when the invoice is finalized.',
                children: [
                  {
                    name: 'default_mandate',
                    type: 'string',
                    description:
                      "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's <code>default_payment_method</code> or <code>default_source</code>, if set.",
                  },
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration to provide when collecting payment for the invoice.',
                    children: [
                      {
                        name: 'crypto',
                        type: 'object',
                        description: 'Configuration for USDC wallet payments.',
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
                      'The list of payment method types to provide when collecting payment for the invoice. If not set, the types to use are determined automatically.',
                  },
                ],
              },
              {
                name: 'pending_invoice_items_behavior',
                type: 'enum',
                description:
                  'How to handle pending invoice items on invoice creation. <code>exclude</code> always creates an empty invoice draft. <code>include</code> adds any pending invoice items, and creates an empty draft if none exist. Defaults to <code>exclude</code>.',
                enumValues: ['exclude', 'include'],
              },
              {
                name: 'rendering',
                type: 'object',
                description:
                  'The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as the PDF and hosted invoice page.',
                children: [
                  {
                    name: 'amount_tax_display',
                    type: 'enum',
                    description:
                      'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of <code>exclude_tax</code> or <code>include_inclusive_tax</code>.',
                    enumValues: ['exclude_tax', 'include_inclusive_tax'],
                  },
                  {
                    name: 'pdf',
                    type: 'object',
                    description: 'Invoice PDF rendering options.',
                    children: [
                      {
                        name: 'page_size',
                        type: 'enum',
                        description:
                          'Page size of the invoice PDF. If set to <code>auto</code>, page size switches to <code>a4</code> or <code>letter</code> based on customer locale.',
                        enumValues: ['a4', 'auto', 'letter'],
                      },
                    ],
                  },
                  {
                    name: 'template',
                    type: 'string',
                    description:
                      'ID of the rendering template that the invoice is formatted by.',
                  },
                  {
                    name: 'template_version',
                    type: 'integer',
                    description:
                      'Version of the rendering template that the invoice is using.',
                  },
                ],
              },
              {
                name: 'shipping_cost',
                type: 'object',
                description:
                  'Settings for the cost of shipping for this invoice.',
                children: [
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the shipping rate to use for this invoice. Pass this or <code>shipping_rate_data</code>.',
                  },
                  {
                    name: 'shipping_rate_data',
                    type: 'object',
                    description:
                      'Parameters to create a new ad-hoc shipping rate for this invoice.',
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
                          'Describes a fixed amount to charge for shipping. Must be present when <code>type</code> is <code>fixed_amount</code>.',
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'A non-negative integer in the smallest currency unit representing how much to charge.',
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
                                  'A non-negative integer in the smallest currency unit representing how much to charge.',
                                required: true,
                              },
                              {
                                name: 'tax_behavior',
                                type: 'enum',
                                description:
                                  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>.',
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
                          'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>.',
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
                          'The type of calculation to use on the shipping rate. Only <code>fixed_amount</code> is supported, and it is the default.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'shipping_details',
                type: 'object',
                description:
                  'Shipping details for the invoice. The invoice PDF uses <code>shipping_details</code> if set; otherwise it renders the shipping address from the customer.',
                nullable: true,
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
                    description: 'Recipient name.',
                    required: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Recipient phone (including extension).',
                  },
                ],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about a charge for the customer's payment statement or receipt. It must contain at least one letter.",
                nullable: true,
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  "The ID of the subscription to invoice, if any. If set, the created invoice only includes pending invoice items for that subscription. The subscription's billing cycle and regular subscription events aren't affected.",
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.",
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
          {
            type: 'paragraph',
            text: 'Returns the invoice object. Raises an error if the customer ID provided is invalid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoices' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoices \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "customer": "cus_z_TpL8wQkR3nVmY"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.create({\n  customer: 'cus_z_TpL8wQkR3nVmY',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.create({"customer": "cus_z_TpL8wQkR3nVmY"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->create(['customer' => 'cus_z_TpL8wQkR3nVmY']);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update an invoice',
    description:
      'Draft invoices are fully editable. Once an invoice is finalized, monetary values and <code>collection_method</code> become uneditable. To stop automatic finalization, payment reattempts and reminders, pass <code>auto_advance=false</code>.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/update',
    endpoints: [{ method: 'POST', path: '/v1/invoices/:invoice' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'auto_advance',
                type: 'boolean',
                description:
                  "Controls whether automatic collection of the invoice is performed. If <code>false</code>, the invoice's state doesn't automatically advance without an explicit action.",
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'Either <code>charge_automatically</code> or <code>send_invoice</code>. When charging automatically, the invoice is paid using the default payment method attached to the customer. When sending an invoice, the customer is emailed payment instructions. Defaults to <code>charge_automatically</code>.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the dashboard.',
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
            ],
            moreAttributes: [
              {
                name: 'account_tax_ids',
                type: 'array of strings',
                description:
                  'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
                nullable: true,
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "A fee in the smallest currency unit that will be applied to the invoice and transferred to the application owner's account.",
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description:
                  'Settings for automatic tax lookup for this invoice.',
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
                name: 'automatically_finalizes_at',
                type: 'integer',
                description:
                  "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.",
              },
              {
                name: 'custom_fields',
                type: 'array of objects | string',
                description:
                  'A list of up to 4 custom fields to be displayed on the invoice. The list replaces the existing custom fields on this invoice. Pass an empty string to remove previously-defined fields.',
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
                name: 'days_until_due',
                type: 'integer',
                description:
                  'The number of days from when the invoice is created until it is due. Valid only for invoices where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.',
                nullable: true,
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of strings | string',
                description:
                  'The tax rates that will apply to any line item that does not have <code>tax_rates</code> set. Pass an empty string to remove previously-defined tax rates.',
              },
              {
                name: 'discounts',
                type: 'array of objects | string',
                description:
                  'The discounts that will apply to the invoice. Pass an empty string to remove previously-defined discounts.',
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
                name: 'due_date',
                type: 'integer',
                description:
                  'The date on which payment for this invoice is due. Valid only for invoices where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'effective_at',
                type: 'integer',
                description:
                  'The date when this invoice is in effect. Same as <code>finalized_at</code> unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.',
                nullable: true,
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'footer',
                type: 'string',
                description: 'Footer to be displayed on the invoice.',
                nullable: true,
              },
              {
                name: 'issuer',
                type: 'object',
                description:
                  'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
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
                    description:
                      'Type of the account referenced. <code>account</code> is a connected account related to the account making the request; <code>self</code> is the account making the request.',
                    required: true,
                    enumValues: ['account', 'self'],
                  },
                ],
              },
              {
                name: 'number',
                type: 'string',
                description:
                  'Set the number for this invoice. If no number is present, one is assigned automatically when the invoice is finalized. Maximum length is 26 characters.',
                nullable: true,
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.',
                nullable: true,
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Configuration settings for payment collection when the invoice is finalized.',
                children: [
                  {
                    name: 'default_mandate',
                    type: 'string',
                    description:
                      "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's <code>default_payment_method</code> or <code>default_source</code>, if set.",
                  },
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration to provide when collecting payment for the invoice.',
                    children: [
                      {
                        name: 'crypto',
                        type: 'object',
                        description: 'Configuration for USDC wallet payments.',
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
                      'The list of payment method types to provide when collecting payment for the invoice. If not set, the types to use are determined automatically.',
                  },
                ],
              },
              {
                name: 'rendering',
                type: 'object',
                description:
                  'The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as the PDF and hosted invoice page.',
                children: [
                  {
                    name: 'amount_tax_display',
                    type: 'enum',
                    description:
                      'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of <code>exclude_tax</code> or <code>include_inclusive_tax</code>.',
                    enumValues: ['exclude_tax', 'include_inclusive_tax'],
                  },
                  {
                    name: 'pdf',
                    type: 'object',
                    description: 'Invoice PDF rendering options.',
                    children: [
                      {
                        name: 'page_size',
                        type: 'enum',
                        description:
                          'Page size of the invoice PDF. If set to <code>auto</code>, page size switches to <code>a4</code> or <code>letter</code> based on customer locale.',
                        enumValues: ['a4', 'auto', 'letter'],
                      },
                    ],
                  },
                  {
                    name: 'template',
                    type: 'string',
                    description:
                      'ID of the rendering template that the invoice is formatted by.',
                  },
                  {
                    name: 'template_version',
                    type: 'integer',
                    description:
                      'Version of the rendering template that the invoice is using.',
                  },
                ],
              },
              {
                name: 'shipping_cost',
                type: 'object',
                description:
                  'Settings for the cost of shipping for this invoice.',
                children: [
                  {
                    name: 'shipping_rate',
                    type: 'string',
                    description:
                      'The ID of the shipping rate to use for this invoice. Pass this or <code>shipping_rate_data</code>.',
                  },
                  {
                    name: 'shipping_rate_data',
                    type: 'object',
                    description:
                      'Parameters to create a new ad-hoc shipping rate for this invoice.',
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
                          'Describes a fixed amount to charge for shipping. Must be present when <code>type</code> is <code>fixed_amount</code>.',
                        children: [
                          {
                            name: 'amount',
                            type: 'integer',
                            description:
                              'A non-negative integer in the smallest currency unit representing how much to charge.',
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
                                  'A non-negative integer in the smallest currency unit representing how much to charge.',
                                required: true,
                              },
                              {
                                name: 'tax_behavior',
                                type: 'enum',
                                description:
                                  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>.',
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
                          'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of <code>inclusive</code>, <code>exclusive</code>, or <code>unspecified</code>.',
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
                          'The type of calculation to use on the shipping rate. Only <code>fixed_amount</code> is supported, and it is the default.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'shipping_details',
                type: 'object',
                description:
                  'Shipping details for the invoice. The invoice PDF uses <code>shipping_details</code> if set; otherwise it renders the shipping address from the customer.',
                nullable: true,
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
                    description: 'Recipient name.',
                    required: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Recipient phone (including extension).',
                  },
                ],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  "Extra information about a charge for the customer's payment statement or receipt. It must contain at least one letter.",
                nullable: true,
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge. Pass an empty string to unset.",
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
          {
            type: 'paragraph',
            text: 'Returns the invoice object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoices/:invoice' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "9284"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.update(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c',\n  {\n    metadata: {\n      order_id: '9284',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.update(\n  "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  {"metadata": {"order_id": "9284"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->update(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c',\n  ['metadata' => ['order_id' => '9284']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve an invoice',
    description: 'Retrieves the invoice with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/invoices/:invoice' }],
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
            text: 'Returns an invoice object if a valid invoice ID was provided. Raises an error otherwise.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'The invoice object contains a <code>lines</code> hash with the subscriptions and invoice items applied to the invoice, as well as any prorations calculated automatically. Its <code>next_payment_attempt</code> attribute is the next time payment will be attempted automatically. For invoices with manual payment collection, that have been closed, or that have reached the maximum number of retries, <code>next_payment_attempt</code> is <code>null</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/invoices/:invoice' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.retrieve(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.retrieve("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->retrieve('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all invoices',
    description:
      'Lists all invoices, or the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/list',
    endpoints: [{ method: 'GET', path: '/v1/invoices' }],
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
                  'Only return invoices for the customer specified by this customer ID.',
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  'The status of the invoice, one of <code>draft</code>, <code>open</code>, <code>paid</code>, <code>uncollectible</code>, or <code>void</code>.',
                enumValues: ['draft', 'open', 'paid', 'uncollectible', 'void'],
              },
              {
                name: 'subscription',
                type: 'string',
                description:
                  'Only return invoices for the subscription specified by this subscription ID.',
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
                name: 'collection_method',
                type: 'enum',
                description:
                  'The collection method of the invoice to retrieve. Either <code>charge_automatically</code> or <code>send_invoice</code>.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return invoices that were created during the given date interval.',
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
                  'Only return invoices for the account representing the customer specified by this account ID.',
              },
              {
                name: 'due_date',
                type: 'integer | object',
                description:
                  'Only return invoices that are due during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> invoices, starting after invoice <code>starting_after</code>. Each entry in the array is a separate invoice object. If no more invoices are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/invoices' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/invoices?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoices = await zoneless.invoices.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoices = client.v1.invoices.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoices = $zoneless->invoices->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/invoices",\n  "has_more": false,\n  "data": [\n    {\n      "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n      "object": "invoice",\n      "account_country": "US",\n      "account_name": "Zoneless Docs",\n      "account_tax_ids": null,\n      "amount_due": 0,\n      "amount_paid": 0,\n      "amount_overpaid": 0,\n      "amount_remaining": 0,\n      "amount_shipping": 0,\n      "application": null,\n      "attempt_count": 0,\n      "attempted": false,\n      "auto_advance": false,\n      "automatic_tax": {\n        "disabled_reason": null,\n        "enabled": false,\n        "liability": null,\n        "provider": null,\n        "status": null\n      },\n      "billing_reason": "manual",\n      "collection_method": "charge_automatically",\n      "created": 1723820400,\n      "currency": "usdc",\n      "custom_fields": null,\n      "customer": "cus_z_TpL8wQkR3nVmY",\n      "customer_address": null,\n      "customer_email": "maya.chen@example.com",\n      "customer_name": "Maya Chen",\n      "customer_phone": null,\n      "customer_shipping": null,\n      "customer_tax_exempt": "none",\n      "customer_tax_ids": [],\n      "confirmation_secret": null,\n      "default_payment_method": null,\n      "default_source": null,\n      "default_tax_rates": [],\n      "description": null,\n      "discounts": [],\n      "due_date": null,\n      "ending_balance": null,\n      "footer": null,\n      "from_invoice": null,\n      "hosted_invoice_url": null,\n      "invoice_pdf": null,\n      "issuer": {\n        "account": null,\n        "type": "self"\n      },\n      "last_finalization_error": null,\n      "latest_revision": null,\n      "lines": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "total_count": 0,\n        "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n      },\n      "payments": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "total_count": 0,\n        "url": "/v1/invoice_payments"\n      },\n      "livemode": false,\n      "metadata": {},\n      "next_payment_attempt": null,\n      "number": null,\n      "on_behalf_of": null,\n      "parent": null,\n      "payment_settings": {\n        "default_mandate": null,\n        "payment_method_options": null,\n        "payment_method_types": null\n      },\n      "period_end": 1723820400,\n      "period_start": 1723820400,\n      "post_payment_credit_notes_amount": 0,\n      "pre_payment_credit_notes_amount": 0,\n      "receipt_number": null,\n      "shipping_cost": null,\n      "shipping_details": null,\n      "starting_balance": 0,\n      "statement_descriptor": null,\n      "status": "draft",\n      "status_transitions": {\n        "finalized_at": null,\n        "marked_uncollectible_at": null,\n        "paid_at": null,\n        "voided_at": null\n      },\n      "subtotal": 0,\n      "subtotal_excluding_tax": 0,\n      "test_clock": null,\n      "total": 0,\n      "total_discount_amounts": [],\n      "total_excluding_tax": 0,\n      "total_taxes": [],\n      "transfer_data": null,\n      "webhooks_delivered_at": 1723820400,\n      "platform_account": "acct_z_Platform123abc",\n      "amount_paid_off_stripe": 0,\n      "automatically_finalizes_at": null,\n      "customer_account": null,\n      "effective_at": null,\n      "rendering": null,\n      "threshold_reason": null,\n      "total_pretax_credit_amounts": []\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a draft invoice',
    description:
      'Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized, or if it is for a subscription, it must be voided.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/delete',
    endpoints: [{ method: 'DELETE', path: '/v1/invoices/:invoice' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A successfully deleted invoice. Otherwise, this call raises an error, such as if the invoice has already been deleted.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'DELETE', path: '/v1/invoices/:invoice' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.invoices.del('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.invoices.delete("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->invoices->delete('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'finalize',
    title: 'Finalize an invoice',
    description:
      'Drafts are finalized automatically before sending and attempting payment on invoices. Use this method to finalize a draft invoice manually.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/finalize',
    endpoints: [{ method: 'POST', path: '/v1/invoices/:invoice/finalize' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'auto_advance',
                type: 'boolean',
                description:
                  "Controls whether automatic collection of the invoice is performed. If <code>false</code>, the invoice's state doesn't automatically advance without an explicit action.",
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
            text: 'Returns an invoice object with <code>status=open</code>, or <code>paid</code> if the amount due is zero.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/invoices/:invoice/finalize',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/finalize \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.finalizeInvoice(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.finalize_invoice("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->finalizeInvoice(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'mark_uncollectible',
    title: 'Mark an invoice as uncollectible',
    description:
      'Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/mark_uncollectible',
    endpoints: [
      { method: 'POST', path: '/v1/invoices/:invoice/mark_uncollectible' },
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
            text: 'Returns the invoice object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/invoices/:invoice/mark_uncollectible',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/mark_uncollectible \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.markUncollectible(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.mark_uncollectible("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->markUncollectible(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'pay',
    title: 'Pay an invoice',
    description:
      'Payment is collected automatically on invoices for customers on subscriptions. Use this endpoint to attempt payment on an invoice outside of the normal collection schedule. Collection settles in USDC on Solana.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/pay',
    endpoints: [{ method: 'POST', path: '/v1/invoices/:invoice/pay' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'paid_out_of_band',
                type: 'boolean',
                description:
                  'Whether the invoice is paid outside of Zoneless. This results in no on-chain collection being made. Defaults to <code>false</code>.',
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  'A PaymentMethod to be charged. The PaymentMethod must belong to the customer associated with the invoice being paid.',
              },
              {
                name: 'settlement_signature',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> When set, skips on-chain collection and records settlement with this Solana transaction signature (for example, when checkout already collected the first period).',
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
                name: 'forgive',
                type: 'boolean',
                description:
                  "When the source used to pay the invoice has insufficient funds, <code>forgive=true</code> attempts a charge for the full amount available on the source, up to the amount needed to fully pay the invoice. <code>forgive=false</code> fails the charge if the source hasn't been pre-funded with the right amount. Defaults to <code>false</code>.",
              },
              {
                name: 'mandate',
                type: 'string',
                description:
                  "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the <code>payment_method</code> param or the invoice's <code>default_payment_method</code> or <code>default_source</code>, if set.",
              },
              {
                name: 'off_session',
                type: 'boolean',
                description:
                  'Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to <code>true</code> (off-session).',
              },
              {
                name: 'source',
                type: 'string',
                description:
                  'A payment source to be charged. The source must belong to the customer associated with the invoice being paid.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the invoice object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoices/:invoice/pay' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/pay \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.pay('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.pay("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->pay('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'void',
    title: 'Void an invoice',
    description:
      'Marks a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to deletion, but it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/void',
    endpoints: [{ method: 'POST', path: '/v1/invoices/:invoice/void' }],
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
            text: 'Returns the voided invoice object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/invoices/:invoice/void' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/void \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst invoice = await zoneless.invoices.voidInvoice(\n  'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ninvoice = client.v1.invoices.void_invoice("in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$invoice = $zoneless->invoices->voidInvoice('in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c",\n  "object": "invoice",\n  "account_country": "US",\n  "account_name": "Zoneless Docs",\n  "account_tax_ids": null,\n  "amount_due": 0,\n  "amount_paid": 0,\n  "amount_overpaid": 0,\n  "amount_remaining": 0,\n  "amount_shipping": 0,\n  "application": null,\n  "attempt_count": 0,\n  "attempted": false,\n  "auto_advance": false,\n  "automatic_tax": {\n    "disabled_reason": null,\n    "enabled": false,\n    "liability": null,\n    "provider": null,\n    "status": null\n  },\n  "billing_reason": "manual",\n  "collection_method": "charge_automatically",\n  "created": 1723820400,\n  "currency": "usdc",\n  "custom_fields": null,\n  "customer": "cus_z_TpL8wQkR3nVmY",\n  "customer_address": null,\n  "customer_email": "maya.chen@example.com",\n  "customer_name": "Maya Chen",\n  "customer_phone": null,\n  "customer_shipping": null,\n  "customer_tax_exempt": "none",\n  "customer_tax_ids": [],\n  "confirmation_secret": null,\n  "default_payment_method": null,\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": null,\n  "discounts": [],\n  "due_date": null,\n  "ending_balance": null,\n  "footer": null,\n  "from_invoice": null,\n  "hosted_invoice_url": null,\n  "invoice_pdf": null,\n  "issuer": {\n    "account": null,\n    "type": "self"\n  },\n  "last_finalization_error": null,\n  "latest_revision": null,\n  "lines": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoices/in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c/lines"\n  },\n  "payments": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/invoice_payments"\n  },\n  "livemode": false,\n  "metadata": {},\n  "next_payment_attempt": null,\n  "number": null,\n  "on_behalf_of": null,\n  "parent": null,\n  "payment_settings": {\n    "default_mandate": null,\n    "payment_method_options": null,\n    "payment_method_types": null\n  },\n  "period_end": 1723820400,\n  "period_start": 1723820400,\n  "post_payment_credit_notes_amount": 0,\n  "pre_payment_credit_notes_amount": 0,\n  "receipt_number": null,\n  "shipping_cost": null,\n  "shipping_details": null,\n  "starting_balance": 0,\n  "statement_descriptor": null,\n  "status": "draft",\n  "status_transitions": {\n    "finalized_at": null,\n    "marked_uncollectible_at": null,\n    "paid_at": null,\n    "voided_at": null\n  },\n  "subtotal": 0,\n  "subtotal_excluding_tax": 0,\n  "test_clock": null,\n  "total": 0,\n  "total_discount_amounts": [],\n  "total_excluding_tax": 0,\n  "total_taxes": [],\n  "transfer_data": null,\n  "webhooks_delivered_at": 1723820400,\n  "platform_account": "acct_z_Platform123abc",\n  "amount_paid_off_stripe": 0,\n  "automatically_finalizes_at": null,\n  "customer_account": null,\n  "effective_at": null,\n  "rendering": null,\n  "threshold_reason": null,\n  "total_pretax_credit_amounts": []\n}',
          },
        ],
      },
    ],
  },
];
