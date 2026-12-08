// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const CUSTOMERS_SUBSECTION: DocSubSection = {
  id: 'customers',
  title: 'Customers',
  children: [
    { id: 'object', title: 'The Customer object' },
    { id: 'create', title: 'Create a customer' },
    { id: 'update', title: 'Update a customer' },
    { id: 'retrieve', title: 'Retrieve a customer' },
    { id: 'list', title: 'List all customers' },
    { id: 'delete', title: 'Delete a customer' },
  ],
};

export const CUSTOMERS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Customer object',
    description:
      'This object represents a customer of your business. Use it to create recurring subscriptions, save wallet and contact information, and track USDC payments that belong to the same customer.',
    stripeDocsUrl: 'https://docs.stripe.com/api/customers/object',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/customers',
        pageId: 'create',
        title: 'Create a customer',
      },
      {
        method: 'POST',
        path: '/v1/customers/:customer',
        pageId: 'update',
        title: 'Update a customer',
      },
      {
        method: 'GET',
        path: '/v1/customers/:customer',
        pageId: 'retrieve',
        title: 'Retrieve a customer',
      },
      {
        method: 'GET',
        path: '/v1/customers',
        pageId: 'list',
        title: 'List all customers',
      },
      {
        method: 'DELETE',
        path: '/v1/customers/:customer',
        pageId: 'delete',
        title: 'Delete a customer',
      },
    ],
    events: [
      {
        name: 'customer.created',
        type: 'event',
        description: 'Occurs whenever a new customer is created.',
      },
      {
        name: 'customer.updated',
        type: 'event',
        description: 'Occurs whenever any property of a customer changes.',
      },
      {
        name: 'customer.deleted',
        type: 'event',
        description: 'Occurs whenever a customer is deleted.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'A customer\'s <code>sources</code> are linked Solana wallets used to pay your platform, not bank accounts. This is distinct from <a href="/external-wallets">External Wallets</a>, which sellers use to receive USDC payouts.',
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
                  'Unique identifier for the object. Zoneless customer IDs are prefixed with <code>cus_z_</code>.',
              },
              {
                name: 'address',
                type: 'object',
                description: "The customer's address.",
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
                name: 'balance',
                type: 'integer',
                description:
                  "The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Zoneless hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see <code>invoice_credit_balance</code>.",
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
                  'Three-letter ISO code for the currency the customer can be charged in for recurring billing purposes.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless only settles in <code>usdc</code>, so this field is either <code>null</code> or <code>usdc</code>.',
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the customer. If you use payment methods created through the PaymentMethods API, see the <code>invoice_settings.default_payment_method</code> field instead.',
                nullable: true,
                enumNote:
                  "<strong>Difference from Stripe:</strong> Stripe's default source is a bank account or card ID. Zoneless's default source is a linked Solana wallet ID (<code>src_z_</code> prefix).",
              },
              {
                name: 'delinquent',
                type: 'boolean',
                description:
                  "Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the invoice's <code>due_date</code> will set this field to true.",
                nullable: true,
                enumNote:
                  "If an invoice becomes uncollectible by dunning, <code>delinquent</code> doesn't reset to false.<br/><br/>If you care whether the customer has paid their most recent subscription invoice, use <code>subscription.status</code> instead.",
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'discount',
                type: 'object',
                description:
                  'Describes the current discount active on the customer, if there is one.',
                nullable: true,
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
              {
                name: 'email',
                type: 'string',
                description: "The customer's email address.",
                nullable: true,
              },
              {
                name: 'invoice_prefix',
                type: 'string',
                description:
                  'The prefix for the customer used to generate unique invoice numbers.',
                nullable: true,
              },
              {
                name: 'invoice_settings',
                type: 'object',
                description: "The customer's default invoice settings.",
                children: [
                  {
                    name: 'custom_fields',
                    type: 'array of objects',
                    description:
                      'Default custom fields to be displayed on invoices for this customer.',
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
                    name: 'default_payment_method',
                    type: 'string',
                    description:
                      "ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
                    nullable: true,
                  },
                  {
                    name: 'footer',
                    type: 'string',
                    description:
                      'Default footer to be displayed on invoices for this customer.',
                    nullable: true,
                  },
                  {
                    name: 'rendering_options',
                    type: 'object',
                    description:
                      'Default options for invoice PDF rendering for this customer.',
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
                          "ID of the invoice rendering template to be used for this customer's invoices. If set, the template will be used on all invoices for this customer unless a template is set directly on the invoice.",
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
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'name',
                type: 'string',
                description: "The customer's full name or business name.",
                nullable: true,
              },
              {
                name: 'next_invoice_sequence',
                type: 'integer',
                description:
                  "The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.",
                nullable: true,
              },
              {
                name: 'phone',
                type: 'string',
                description: "The customer's phone number.",
                nullable: true,
              },
              {
                name: 'preferred_locales',
                type: 'array of strings',
                description:
                  "The customer's preferred locales (languages), ordered by preference.",
                nullable: true,
              },
              {
                name: 'shipping',
                type: 'object',
                description:
                  'Mailing and shipping address for the customer. Appears on invoices emailed to this customer.',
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
                name: 'sources',
                type: 'object',
                description: "The customer's payment sources, if any.",
                nullable: true,
                enumNote:
                  "For Zoneless these represent linked wallets, equivalent to Stripe's bank account sources.",
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Objects of the same type share the same value. Always has the value list.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each object.',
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
                        name: 'account',
                        type: 'string',
                        description:
                          'The account this wallet belongs to. Only applicable on Accounts (not customers).',
                        nullable: true,
                      },
                      {
                        name: 'account_holder_name',
                        type: 'string',
                        description:
                          'The name of the person or business that owns the wallet.',
                        nullable: true,
                      },
                      {
                        name: 'account_holder_type',
                        type: 'enum',
                        description:
                          'The type of entity that holds the wallet.',
                        nullable: true,
                        enumValues: [
                          {
                            value: 'individual',
                            description: 'A person who owns the wallet.',
                          },
                          {
                            value: 'company',
                            description:
                              'A business entity that owns the wallet.',
                          },
                        ],
                      },
                      {
                        name: 'account_type',
                        type: 'string',
                        description:
                          "<strong>Zoneless extension:</strong> The Solana account type. Equivalent to Stripe's bank account_type.",
                        nullable: true,
                      },
                      {
                        name: 'available_payout_methods',
                        type: 'array of enums',
                        description:
                          'A set of available payout methods for this wallet. Only values from this set should be passed as the method when creating a payout.',
                        nullable: true,
                        enumValues: [
                          {
                            value: 'standard',
                            description: 'Standard transfer timing.',
                          },
                          {
                            value: 'instant',
                            description: 'Immediate transfer to the wallet.',
                          },
                        ],
                      },
                      {
                        name: 'bank_name',
                        type: 'string',
                        description:
                          "<strong>Zoneless extension:</strong> Name of the wallet provider associated with the address (e.g., PHANTOM). Equivalent to Stripe's bank_name.",
                        nullable: true,
                      },
                      {
                        name: 'country',
                        type: 'string',
                        description:
                          "Two-letter ISO code representing the country the wallet's owner is located in.",
                      },
                      {
                        name: 'currency',
                        type: 'string',
                        description:
                          'Three-letter ISO code for the currency paid out to the wallet.',
                      },
                      {
                        name: 'customer',
                        type: 'string',
                        description:
                          'The ID of the customer that the wallet is associated with.',
                        nullable: true,
                      },
                      {
                        name: 'fingerprint',
                        type: 'string',
                        description:
                          'Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same.',
                        nullable: true,
                      },
                      {
                        name: 'last4',
                        type: 'string',
                        description:
                          "The last four characters of the wallet's public address.",
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                        nullable: true,
                      },
                      {
                        name: 'routing_number',
                        type: 'string',
                        description:
                          '<strong>Zoneless extension:</strong> Not applicable to Solana wallets; retained for Stripe API parity.',
                        nullable: true,
                      },
                      {
                        name: 'status',
                        type: 'enum',
                        description:
                          "A wallet that hasn't had any activity or validation performed is <code>new</code>. If Zoneless can determine that the wallet exists, its status is <code>validated</code>. If customer wallet ownership verification succeeds, the status is <code>verified</code>. If a payout sent to this wallet fails, we set the status to <code>errored</code> and stop sending scheduled payouts until the wallet details are updated.",
                        enumValues: [
                          'new',
                          'validated',
                          'verified',
                          'verification_failed',
                          'tokenized_account_number_deactivated',
                          'errored',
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
                name: 'subscriptions',
                type: 'object',
                description: "The customer's current subscriptions, if any.",
                nullable: true,
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Objects of the same type share the same value. Always has the value list.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each object.',
                    enumNote:
                      'See the <a href="/subscriptions/object">Subscription object</a>.',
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
                name: 'tax_exempt',
                type: 'enum',
                description:
                  'Describes the customer\'s tax exemption status, which is none, exempt, or reverse. When set to reverse, invoice and receipt PDFs include the following text: "Reverse charge".',
                nullable: true,
                enumValues: ['exempt', 'none', 'reverse'],
              },
              {
                name: 'tax_ids',
                type: 'object',
                description: "The customer's tax IDs.",
                nullable: true,
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Objects of the same type share the same value. Always has the value list.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description: 'Details about each object.',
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
                      },
                      {
                        name: 'customer_account',
                        type: 'string',
                        description:
                          'ID of the Account representing the customer.',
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
                        description:
                          'The account or customer the tax ID belongs to.',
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
                          'Type of the tax ID, e.g. <code>us_ein</code>, <code>eu_vat</code>, <code>gb_vat</code>, <code>jp_trn</code>.',
                        enumNote:
                          '<strong>Difference from Stripe:</strong> Stripe supports 100+ country-specific values. Zoneless keeps this as a plain string for maintainability.',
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
                              'Verification status, one of pending, verified, unverified, or unavailable.',
                            enumValues: [
                              'pending',
                              'unavailable',
                              'unverified',
                              'verified',
                            ],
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
                name: 'test_clock',
                type: 'string',
                description:
                  'ID of the test clock that this customer belongs to.',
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
                name: 'business_name',
                type: 'string',
                description:
                  "The customer's business name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'cash_balance',
                type: 'object',
                description:
                  'The current funds being held on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The <code>settings.reconciliation_mode</code> field describes if these funds apply to these payment intents manually or automatically.',
                nullable: true,
                enumNote:
                  "<strong>Difference from Stripe:</strong> Stripe's cash balance can hold any supported fiat currency. Zoneless cash balances are always denominated in USDC.",
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Objects of the same type share the same value.",
                  },
                  {
                    name: 'available',
                    type: 'object',
                    description:
                      'A hash of all cash balances available to this customer, keyed by three-letter currency code. You cannot delete a customer with any cash balances, even if the balance is 0. Amounts are represented in the smallest currency unit.',
                    nullable: true,
                  },
                  {
                    name: 'customer',
                    type: 'string',
                    description:
                      'The ID of the customer whose cash balance this object represents.',
                  },
                  {
                    name: 'customer_account',
                    type: 'string',
                    description:
                      'The ID of an Account representing a customer whose cash balance this object represents.',
                    nullable: true,
                  },
                  {
                    name: 'livemode',
                    type: 'boolean',
                    description:
                      'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
                  },
                  {
                    name: 'settings',
                    type: 'object',
                    description: 'A hash of settings for this cash balance.',
                    children: [
                      {
                        name: 'reconciliation_mode',
                        type: 'enum',
                        description:
                          'The configuration for how funds that land in the customer cash balance are reconciled.',
                        enumValues: ['automatic', 'manual'],
                      },
                      {
                        name: 'using_merchant_default',
                        type: 'boolean',
                        description:
                          "A flag to indicate if the reconciliation mode returned is the platform's default or is specific to this customer's cash balance.",
                      },
                    ],
                  },
                ],
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.',
                nullable: true,
              },
              {
                name: 'individual_name',
                type: 'string',
                description:
                  "The customer's individual name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'invoice_credit_balance',
                type: 'object',
                description:
                  "The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. Keyed by three-letter currency code.",
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
              },
              {
                name: 'tax',
                type: 'object',
                description: 'Tax details for the customer.',
                children: [
                  {
                    name: 'automatic_tax',
                    type: 'enum',
                    description:
                      'Surfaces if automatic tax computation is possible given the current customer location information.',
                    enumValues: [
                      {
                        value: 'failed',
                        description:
                          "There was an error determining the customer's location. Retrieve the customer to try again.",
                      },
                      {
                        value: 'not_collecting',
                        description:
                          "The customer is located in a country or state where you're not registered to collect tax.",
                      },
                      {
                        value: 'supported',
                        description:
                          "The customer is located in a country or state where you're collecting tax.",
                      },
                      {
                        value: 'unrecognized_location',
                        description:
                          "The customer's location couldn't be determined.",
                      },
                    ],
                  },
                  {
                    name: 'ip_address',
                    type: 'string',
                    description:
                      'A recent IP address of the customer used for tax reporting and tax location inference.',
                    nullable: true,
                  },
                  {
                    name: 'location',
                    type: 'object',
                    description: 'The identified tax location of the customer.',
                    nullable: true,
                    children: [
                      {
                        name: 'country',
                        type: 'string',
                        description:
                          'The identified tax country of the customer.',
                        nullable: true,
                      },
                      {
                        name: 'source',
                        type: 'string',
                        description:
                          "The data source used to infer the customer's location.",
                        nullable: true,
                      },
                      {
                        name: 'state',
                        type: 'string',
                        description:
                          'The identified tax state, county, province, or region of the customer.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'provider',
                    type: 'string',
                    description:
                      'The tax calculation provider used for location resolution.',
                    enumNote:
                      "<strong>Difference from Stripe:</strong> Stripe supports third-party tax providers. Zoneless doesn't, so this is always <code>zoneless</code>.",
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
        ],
        right: [
          {
            type: 'object',
            title: 'THE CUSTOMER OBJECT',
            code: '{\n  "id": "cus_z_NffrFeUfNV2Hib",\n  "object": "customer",\n  "address": null,\n  "balance": 0,\n  "business_name": null,\n  "cash_balance": {\n    "object": "cash_balance",\n    "available": {},\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "livemode": false,\n    "settings": {\n      "reconciliation_mode": "automatic",\n      "using_merchant_default": true\n    }\n  },\n  "created": 1778894772,\n  "currency": null,\n  "customer_account": null,\n  "default_source": null,\n  "delinquent": false,\n  "description": null,\n  "discount": null,\n  "email": "tomjones@example.com",\n  "individual_name": null,\n  "invoice_credit_balance": {},\n  "invoice_prefix": "024A99CD",\n  "invoice_settings": {\n    "custom_fields": null,\n    "default_payment_method": null,\n    "footer": null,\n    "rendering_options": null\n  },\n  "livemode": false,\n  "metadata": {},\n  "name": "Tom Jones",\n  "next_invoice_sequence": 1,\n  "phone": null,\n  "preferred_locales": [],\n  "shipping": null,\n  "sources": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/sources"\n  },\n  "subscriptions": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/subscriptions"\n  },\n  "tax": {\n    "automatic_tax": "not_collecting",\n    "ip_address": null,\n    "location": null,\n    "provider": "zoneless"\n  },\n  "tax_exempt": "none",\n  "tax_ids": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids"\n  },\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a customer',
    description: 'Creates a new customer object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/customers/create',
    endpoints: [{ method: 'POST', path: '/v1/customers' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'address',
                type: 'object',
                description:
                  "The customer's address. Recommended if you plan to calculate tax for this customer.",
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
                      'A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).',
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
                name: 'balance',
                type: 'integer',
                description:
                  "An integer amount in the smallest currency unit that represents the customer's current balance, which affects the customer's future invoices. A negative amount is a credit that decreases the amount due on an invoice; a positive amount increases it. For USDC this is cents (100 = 1 USDC).",
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "An arbitrary string that you can attach to a customer object. It's displayed alongside the customer in the dashboard.",
                nullable: true,
              },
              {
                name: 'email',
                type: 'string',
                description:
                  "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. The maximum length is 512 characters.",
                nullable: true,
              },
              {
                name: 'invoice_prefix',
                type: 'string',
                description:
                  'The prefix for the customer used to generate unique invoice numbers. Must be 3–12 uppercase letters or numbers.',
              },
              {
                name: 'invoice_settings',
                type: 'object',
                description: 'Default invoice settings for this customer.',
                children: [
                  {
                    name: 'custom_fields',
                    type: 'array of objects',
                    description:
                      'The list of up to 4 default custom fields to be displayed on invoices for this customer.',
                    nullable: true,
                    children: [
                      {
                        name: 'name',
                        type: 'string',
                        description:
                          'The name of the custom field. The maximum length is 40 characters.',
                        required: true,
                      },
                      {
                        name: 'value',
                        type: 'string',
                        description:
                          'The value of the custom field. The maximum length is 140 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'default_payment_method',
                    type: 'string',
                    description:
                      "ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
                    nullable: true,
                  },
                  {
                    name: 'footer',
                    type: 'string',
                    description:
                      'Default footer to be displayed on invoices for this customer.',
                    nullable: true,
                  },
                  {
                    name: 'rendering_options',
                    type: 'object',
                    description:
                      'Default options for invoice PDF rendering for this customer.',
                    nullable: true,
                    children: [
                      {
                        name: 'amount_tax_display',
                        type: 'enum',
                        description:
                          'How line-item prices and amounts are displayed with respect to tax on invoice PDFs.',
                        nullable: true,
                        enumValues: [
                          {
                            value: 'exclude_tax',
                            description:
                              'Exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
                          },
                          {
                            value: 'include_inclusive_tax',
                            description:
                              'Include inclusive tax (and exclude exclusive tax) in invoice PDF amounts.',
                          },
                        ],
                      },
                      {
                        name: 'template',
                        type: 'string',
                        description:
                          'ID of the invoice rendering template to use for future invoices.',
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
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'name',
                type: 'string',
                description:
                  "The customer's full name or business name. The maximum length is 256 characters.",
                nullable: true,
              },
              {
                name: 'next_invoice_sequence',
                type: 'integer',
                description:
                  "The sequence to be used on the customer's next invoice. Defaults to 1.",
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  'The ID of the payment method to attach to the customer.',
              },
              {
                name: 'phone',
                type: 'string',
                description:
                  "The customer's phone number. The maximum length is 20 characters.",
                nullable: true,
              },
              {
                name: 'preferred_locales',
                type: 'array of strings',
                description:
                  "Customer's preferred languages, ordered by preference.",
              },
              {
                name: 'shipping',
                type: 'object',
                description:
                  "The customer's shipping information. Appears on invoices emailed to this customer.",
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Customer shipping address.',
                    required: true,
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
                          'A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).',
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
                    required: true,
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
                name: 'tax_exempt',
                type: 'enum',
                description:
                  "The customer's tax exemption. One of <code>none</code>, <code>exempt</code>, or <code>reverse</code>.",
                nullable: true,
                enumValues: ['exempt', 'none', 'reverse'],
              },
            ],
            moreAttributes: [
              {
                name: 'business_name',
                type: 'string',
                description:
                  "The customer's business name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'cash_balance',
                type: 'object',
                description:
                  'Balance information and default balance settings for this customer.',
                children: [
                  {
                    name: 'settings',
                    type: 'object',
                    description:
                      "Settings controlling the behavior of the customer's cash balance, such as reconciliation of funds received.",
                    children: [
                      {
                        name: 'reconciliation_mode',
                        type: 'enum',
                        description:
                          'Controls how funds transferred by the customer are applied to payment intents and invoices. A request that leaves it out keeps the mode the customer has.',
                        enumValues: ['automatic', 'manual', 'merchant_default'],
                      },
                    ],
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
                name: 'individual_name',
                type: 'string',
                description:
                  "The customer's full name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'source',
                type: 'string',
                description:
                  'Creates a new source object, makes it the customer default source, and deletes the old default if one exists. To add sources without replacing the default, use the External Wallets API.',
              },
              {
                name: 'tax',
                type: 'object',
                description: 'Tax details about the customer.',
                children: [
                  {
                    name: 'ip_address',
                    type: 'string',
                    description:
                      'A recent IP address of the customer used for tax reporting and tax location inference. Update it when a new payment method is attached or the <code>address</code> field on the customer changes.',
                    nullable: true,
                  },
                  {
                    name: 'validate_location',
                    type: 'enum',
                    description:
                      "When to validate the customer's tax location. Defaults to <code>deferred</code>.",
                    enumValues: [
                      {
                        value: 'deferred',
                        description:
                          "Defer the validation of the customer's tax location until needed, such as when calculating taxes on an invoice.",
                      },
                      {
                        value: 'immediately',
                        description:
                          "Validate the customer's tax location immediately. An error is returned if the tax location is invalid. Recommended if calculating taxes.",
                      },
                    ],
                  },
                ],
              },
              {
                name: 'tax_id_data',
                type: 'array of objects',
                description: "The customer's tax IDs.",
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'Type of the tax ID, for example <code>us_ein</code>, <code>eu_vat</code>, <code>gb_vat</code>, or <code>jp_trn</code>.',
                    required: true,
                    enumNote:
                      '<strong>Difference from Stripe:</strong> Stripe supports 100+ country-specific values. Zoneless keeps this as a free-form string for maintainability.',
                  },
                  {
                    name: 'value',
                    type: 'string',
                    description: 'Value of the tax ID.',
                    required: true,
                  },
                ],
              },
              {
                name: 'test_clock',
                type: 'string',
                description: 'ID of the test clock to attach to the customer.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Customer</code> object after successful customer creation. Raises <a href="/errors">an error</a> if create parameters are invalid (for example, specifying an invalid source).',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/customers' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/customers \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "name": "Tom Jones",\n    "email": "tomjones@example.com"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst customer = await zoneless.customers.create({\n  name: 'Tom Jones',\n  email: 'tomjones@example.com',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncustomer = client.v1.customers.create({\n  "name": "Tom Jones",\n  "email": "tomjones@example.com",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$customer = $zoneless->customers->create([\n  'name' => 'Tom Jones',\n  'email' => 'tomjones@example.com',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cus_z_NffrFeUfNV2Hib",\n  "object": "customer",\n  "address": null,\n  "balance": 0,\n  "business_name": null,\n  "cash_balance": {\n    "object": "cash_balance",\n    "available": {},\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "livemode": false,\n    "settings": {\n      "reconciliation_mode": "automatic",\n      "using_merchant_default": true\n    }\n  },\n  "created": 1778894772,\n  "currency": null,\n  "customer_account": null,\n  "default_source": null,\n  "delinquent": false,\n  "description": null,\n  "discount": null,\n  "email": "tomjones@example.com",\n  "individual_name": null,\n  "invoice_credit_balance": {},\n  "invoice_prefix": "024A99CD",\n  "invoice_settings": {\n    "custom_fields": null,\n    "default_payment_method": null,\n    "footer": null,\n    "rendering_options": null\n  },\n  "livemode": false,\n  "metadata": {},\n  "name": "Tom Jones",\n  "next_invoice_sequence": 1,\n  "phone": null,\n  "preferred_locales": [],\n  "shipping": null,\n  "sources": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/sources"\n  },\n  "subscriptions": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/subscriptions"\n  },\n  "tax": {\n    "automatic_tax": "not_collecting",\n    "ip_address": null,\n    "location": null,\n    "provider": "zoneless"\n  },\n  "tax_exempt": "none",\n  "tax_ids": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids"\n  },\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a customer',
    description:
      'Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/customers/update',
    endpoints: [{ method: 'POST', path: '/v1/customers/:customer' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'address',
                type: 'object',
                description:
                  "The customer's address. Recommended if you plan to calculate tax for this customer.",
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
                      'A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).',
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
                name: 'balance',
                type: 'integer',
                description:
                  "An integer amount in the smallest currency unit that represents the customer's current balance, which affects the customer's future invoices. A negative amount is a credit that decreases the amount due on an invoice; a positive amount increases it. For USDC this is cents (100 = 1 USDC).",
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  "The ID of a payment source already attached to this customer, to make it the customer's default payment source. To add a new payment source and make it the default, use <code>source</code>. The maximum length is 500 characters.",
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "An arbitrary string that you can attach to a customer object. It's displayed alongside the customer in the dashboard.",
                nullable: true,
              },
              {
                name: 'email',
                type: 'string',
                description:
                  "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. The maximum length is 512 characters.",
                nullable: true,
              },
              {
                name: 'invoice_prefix',
                type: 'string',
                description:
                  'The prefix for the customer used to generate unique invoice numbers. Must be 3–12 uppercase letters or numbers.',
              },
              {
                name: 'invoice_settings',
                type: 'object',
                description: 'Default invoice settings for this customer.',
                children: [
                  {
                    name: 'custom_fields',
                    type: 'array of objects',
                    description:
                      'The list of up to 4 default custom fields to be displayed on invoices for this customer.',
                    nullable: true,
                    children: [
                      {
                        name: 'name',
                        type: 'string',
                        description:
                          'The name of the custom field. The maximum length is 40 characters.',
                        required: true,
                      },
                      {
                        name: 'value',
                        type: 'string',
                        description:
                          'The value of the custom field. The maximum length is 140 characters.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'default_payment_method',
                    type: 'string',
                    description:
                      "ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
                    nullable: true,
                  },
                  {
                    name: 'footer',
                    type: 'string',
                    description:
                      'Default footer to be displayed on invoices for this customer.',
                    nullable: true,
                  },
                  {
                    name: 'rendering_options',
                    type: 'object',
                    description:
                      'Default options for invoice PDF rendering for this customer.',
                    nullable: true,
                    children: [
                      {
                        name: 'amount_tax_display',
                        type: 'enum',
                        description:
                          'How line-item prices and amounts are displayed with respect to tax on invoice PDFs.',
                        nullable: true,
                        enumValues: [
                          {
                            value: 'exclude_tax',
                            description:
                              'Exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
                          },
                          {
                            value: 'include_inclusive_tax',
                            description:
                              'Include inclusive tax (and exclude exclusive tax) in invoice PDF amounts.',
                          },
                        ],
                      },
                      {
                        name: 'template',
                        type: 'string',
                        description:
                          'ID of the invoice rendering template to use for future invoices.',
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
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'name',
                type: 'string',
                description:
                  "The customer's full name or business name. The maximum length is 256 characters.",
                nullable: true,
              },
              {
                name: 'next_invoice_sequence',
                type: 'integer',
                description:
                  "The sequence to be used on the customer's next invoice. Defaults to 1.",
              },
              {
                name: 'phone',
                type: 'string',
                description:
                  "The customer's phone number. The maximum length is 20 characters.",
                nullable: true,
              },
              {
                name: 'preferred_locales',
                type: 'array of strings',
                description:
                  "Customer's preferred languages, ordered by preference.",
              },
              {
                name: 'shipping',
                type: 'object',
                description:
                  "The customer's shipping information. Appears on invoices emailed to this customer.",
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Customer shipping address.',
                    required: true,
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
                          'A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).',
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
                    required: true,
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
                name: 'tax_exempt',
                type: 'enum',
                description:
                  "The customer's tax exemption. One of <code>none</code>, <code>exempt</code>, or <code>reverse</code>.",
                nullable: true,
                enumValues: ['exempt', 'none', 'reverse'],
              },
            ],
            moreAttributes: [
              {
                name: 'business_name',
                type: 'string',
                description:
                  "The customer's business name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'cash_balance',
                type: 'object',
                description:
                  'Balance information and default balance settings for this customer.',
                children: [
                  {
                    name: 'settings',
                    type: 'object',
                    description:
                      "Settings controlling the behavior of the customer's cash balance, such as reconciliation of funds received.",
                    children: [
                      {
                        name: 'reconciliation_mode',
                        type: 'enum',
                        description:
                          'Controls how funds transferred by the customer are applied to payment intents and invoices. A request that leaves it out keeps the mode the customer has.',
                        enumValues: ['automatic', 'manual', 'merchant_default'],
                      },
                    ],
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
                name: 'individual_name',
                type: 'string',
                description:
                  "The customer's full name. The maximum length is 150 characters.",
                nullable: true,
              },
              {
                name: 'source',
                type: 'string',
                description:
                  'Creates a new source object, makes it the customer default source, and deletes the old default if one exists. To add sources without replacing the default, use the External Wallets API.',
              },
              {
                name: 'tax',
                type: 'object',
                description: 'Tax details about the customer.',
                children: [
                  {
                    name: 'ip_address',
                    type: 'string',
                    description:
                      'A recent IP address of the customer used for tax reporting and tax location inference. Update it when a new payment method is attached or the <code>address</code> field on the customer changes.',
                    nullable: true,
                  },
                  {
                    name: 'validate_location',
                    type: 'enum',
                    description:
                      "When to validate the customer's tax location. Defaults to <code>auto</code>.",
                    enumValues: [
                      {
                        value: 'auto',
                        description:
                          'Validate the tax location when the address or IP address changes.',
                      },
                      {
                        value: 'deferred',
                        description:
                          "Defer the validation of the customer's tax location until needed, such as when calculating taxes on an invoice.",
                      },
                      {
                        value: 'immediately',
                        description:
                          "Validate the customer's tax location immediately. An error is returned if the tax location is invalid. Recommended if calculating taxes.",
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
            text: 'Returns the <code>Customer</code> object if the update succeeded. Raises <a href="/errors">an error</a> if update parameters are invalid (for example, specifying an invalid source).',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/customers/:customer' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst customer = await zoneless.customers.update(\n  'cus_z_NffrFeUfNV2Hib',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncustomer = client.v1.customers.update(\n  "cus_z_NffrFeUfNV2Hib",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$customer = $zoneless->customers->update(\n  'cus_z_NffrFeUfNV2Hib',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cus_z_NffrFeUfNV2Hib",\n  "object": "customer",\n  "address": null,\n  "balance": 0,\n  "business_name": null,\n  "cash_balance": {\n    "object": "cash_balance",\n    "available": {},\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "livemode": false,\n    "settings": {\n      "reconciliation_mode": "automatic",\n      "using_merchant_default": true\n    }\n  },\n  "created": 1778894772,\n  "currency": null,\n  "customer_account": null,\n  "default_source": null,\n  "delinquent": false,\n  "description": null,\n  "discount": null,\n  "email": "tomjones@example.com",\n  "individual_name": null,\n  "invoice_credit_balance": {},\n  "invoice_prefix": "024A99CD",\n  "invoice_settings": {\n    "custom_fields": null,\n    "default_payment_method": null,\n    "footer": null,\n    "rendering_options": null\n  },\n  "livemode": false,\n  "metadata": {},\n  "name": "Tom Jones",\n  "next_invoice_sequence": 1,\n  "phone": null,\n  "preferred_locales": [],\n  "shipping": null,\n  "sources": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/sources"\n  },\n  "subscriptions": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/subscriptions"\n  },\n  "tax": {\n    "automatic_tax": "not_collecting",\n    "ip_address": null,\n    "location": null,\n    "provider": "zoneless"\n  },\n  "tax_exempt": "none",\n  "tax_ids": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids"\n  },\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a customer',
    description: 'Retrieves a Customer object.',
    endpoints: [{ method: 'GET', path: '/v1/customers/:customer' }],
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
            text: "Returns the <code>Customer</code> object for a valid identifier. If it's for a deleted customer, a subset of the customer's information is returned, including a <code>deleted</code> property that's set to <code>true</code>.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/customers/:customer' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst customer = await zoneless.customers.retrieve('cus_z_NffrFeUfNV2Hib');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncustomer = client.v1.customers.retrieve("cus_z_NffrFeUfNV2Hib")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$customer = $zoneless->customers->retrieve('cus_z_NffrFeUfNV2Hib');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cus_z_NffrFeUfNV2Hib",\n  "object": "customer",\n  "address": null,\n  "balance": 0,\n  "business_name": null,\n  "cash_balance": {\n    "object": "cash_balance",\n    "available": {},\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "customer_account": null,\n    "livemode": false,\n    "settings": {\n      "reconciliation_mode": "automatic",\n      "using_merchant_default": true\n    }\n  },\n  "created": 1778894772,\n  "currency": null,\n  "customer_account": null,\n  "default_source": null,\n  "delinquent": false,\n  "description": null,\n  "discount": null,\n  "email": "tomjones@example.com",\n  "individual_name": null,\n  "invoice_credit_balance": {},\n  "invoice_prefix": "024A99CD",\n  "invoice_settings": {\n    "custom_fields": null,\n    "default_payment_method": null,\n    "footer": null,\n    "rendering_options": null\n  },\n  "livemode": false,\n  "metadata": {},\n  "name": "Tom Jones",\n  "next_invoice_sequence": 1,\n  "phone": null,\n  "preferred_locales": [],\n  "shipping": null,\n  "sources": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/sources"\n  },\n  "subscriptions": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/subscriptions"\n  },\n  "tax": {\n    "automatic_tax": "not_collecting",\n    "ip_address": null,\n    "location": null,\n    "provider": "zoneless"\n  },\n  "tax_exempt": "none",\n  "tax_ids": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids"\n  },\n  "test_clock": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all customers',
    description:
      'Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.',
    endpoints: [{ method: 'GET', path: '/v1/customers' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'email',
                type: 'string',
                description:
                  "A case-sensitive filter on the list based on the customer's <code>email</code> field. The maximum length is 512 characters.",
              },
              {
                name: 'test_clock',
                type: 'string',
                description:
                  "Only return customers associated with the specified test clock. The response doesn't include customers with test clocks if this parameter isn't set.",
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return customers that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> customers, starting after customer <code>starting_after</code>. Passing an optional <code>email</code> results in filtering to customers with only that exact email address. Each entry in the array is a separate customer object. If no more customers are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/customers' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/customers?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst customers = await zoneless.customers.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncustomers = client.v1.customers.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$customers = $zoneless->customers->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/customers",\n  "has_more": false,\n  "data": [\n    {\n      "id": "cus_z_NffrFeUfNV2Hib",\n      "object": "customer",\n      "address": null,\n      "balance": 0,\n      "business_name": null,\n      "cash_balance": {\n        "object": "cash_balance",\n        "available": {},\n        "customer": "cus_z_NffrFeUfNV2Hib",\n        "customer_account": null,\n        "livemode": false,\n        "settings": {\n          "reconciliation_mode": "automatic",\n          "using_merchant_default": true\n        }\n      },\n      "created": 1778894772,\n      "currency": null,\n      "customer_account": null,\n      "default_source": null,\n      "delinquent": false,\n      "description": null,\n      "discount": null,\n      "email": "tomjones@example.com",\n      "individual_name": null,\n      "invoice_credit_balance": {},\n      "invoice_prefix": "024A99CD",\n      "invoice_settings": {\n        "custom_fields": null,\n        "default_payment_method": null,\n        "footer": null,\n        "rendering_options": null\n      },\n      "livemode": false,\n      "metadata": {},\n      "name": "Tom Jones",\n      "next_invoice_sequence": 1,\n      "phone": null,\n      "preferred_locales": [],\n      "shipping": null,\n      "sources": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/sources"\n      },\n      "subscriptions": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/subscriptions"\n      },\n      "tax": {\n        "automatic_tax": "not_collecting",\n        "ip_address": null,\n        "location": null,\n        "provider": "zoneless"\n      },\n      "tax_exempt": "none",\n      "tax_ids": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "url": "/v1/customers/cus_z_NffrFeUfNV2Hib/tax_ids"\n      },\n      "test_clock": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete a customer',
    description:
      'Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.',
    endpoints: [{ method: 'DELETE', path: '/v1/customers/:customer' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an object with a <code>deleted</code> parameter on success. If the customer ID does not exist, this call raises <a href="/errors">an error</a>.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Unlike other objects, deleted customers can still be retrieved through the API in order to be able to track their history. Deleting customers removes all wallet details and prevents any further operations to be performed (such as adding a new subscription).',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'DELETE', path: '/v1/customers/:customer' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/customers/cus_z_NffrFeUfNV2Hib \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.customers.del('cus_z_NffrFeUfNV2Hib');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.customers.delete("cus_z_NffrFeUfNV2Hib")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->customers->delete('cus_z_NffrFeUfNV2Hib');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "cus_z_NffrFeUfNV2Hib",\n  "object": "customer",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
];
