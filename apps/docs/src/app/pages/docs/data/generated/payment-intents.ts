// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const PAYMENT_INTENTS_SUBSECTION: DocSubSection = {
  id: 'payment-intents',
  title: 'Payment Intents',
  children: [
    { id: 'object', title: 'The PaymentIntent object' },
    { id: 'create', title: 'Create a PaymentIntent' },
    { id: 'update', title: 'Update a PaymentIntent' },
    { id: 'retrieve', title: 'Retrieve a PaymentIntent' },
    { id: 'list', title: 'List all PaymentIntents' },
    {
      id: 'amount-details-line-items',
      title: 'List amount details line items',
    },
    { id: 'cancel', title: 'Cancel a PaymentIntent' },
  ],
};

export const PAYMENT_INTENTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The PaymentIntent object',
    description:
      'A PaymentIntent guides you through collecting a payment from your customer. Create one PaymentIntent per order or customer session, then reference it later to inspect the history of payment attempts for that session.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/payment_intents',
        pageId: 'create',
        title: 'Create a PaymentIntent',
      },
      {
        method: 'POST',
        path: '/v1/payment_intents/:intent',
        pageId: 'update',
        title: 'Update a PaymentIntent',
      },
      {
        method: 'GET',
        path: '/v1/payment_intents/:intent',
        pageId: 'retrieve',
        title: 'Retrieve a PaymentIntent',
      },
      {
        method: 'GET',
        path: '/v1/payment_intents',
        pageId: 'list',
        title: 'List all PaymentIntents',
      },
      {
        method: 'GET',
        path: '/v1/payment_intents/:intent/amount_details_line_items',
        pageId: 'amount-details-line-items',
        title: 'List amount details line items',
      },
      {
        method: 'POST',
        path: '/v1/payment_intents/:intent/cancel',
        pageId: 'cancel',
        title: 'Cancel a PaymentIntent',
      },
    ],
    events: [
      {
        name: 'payment_intent.created',
        type: 'event',
        description: 'Occurs when a new PaymentIntent is created.',
      },
      {
        name: 'payment_intent.updated',
        type: 'event',
        description: 'Occurs when a PaymentIntent is updated.',
      },
      {
        name: 'payment_intent.canceled',
        type: 'event',
        description: 'Occurs when a PaymentIntent is canceled.',
      },
      {
        name: 'payment_intent.payment_failed',
        type: 'event',
        description:
          'Occurs when a PaymentIntent has failed the attempt to create a payment.',
      },
      {
        name: 'payment_intent.processing',
        type: 'event',
        description: 'Occurs when a PaymentIntent has started processing.',
      },
      {
        name: 'payment_intent.requires_action',
        type: 'event',
        description:
          'Occurs when a PaymentIntent transitions to <code>requires_action</code>.',
      },
      {
        name: 'payment_intent.succeeded',
        type: 'event',
        description:
          'Occurs when a PaymentIntent has successfully completed payment.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'A PaymentIntent transitions through multiple statuses as the customer authorizes a USDC wallet payment on Solana. Successful confirmation creates at most one Charge.',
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
                  'Unique identifier for the object. Zoneless PaymentIntent IDs are prefixed with <code>pi_z_</code>.',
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
                  'Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). Supports up to eight digits.',
              },
              {
                name: 'amount_capturable',
                type: 'integer',
                description:
                  'Amount that can be captured from this PaymentIntent.',
              },
              {
                name: 'amount_details',
                type: 'object',
                description:
                  'Provides industry-specific information about the amount.',
                nullable: true,
                children: [
                  {
                    name: 'tip',
                    type: 'object',
                    description:
                      'Portion of the amount that corresponds to a tip.',
                  },
                  {
                    name: 'discount_amount',
                    type: 'integer',
                    description:
                      'The total discount applied on the transaction in the smallest currency unit.',
                  },
                  {
                    name: 'enforce_arithmetic_validation',
                    type: 'boolean',
                    description:
                      '<strong>Zoneless extension:</strong> Whether arithmetic validation errors fail the request. When <code>false</code>, they are returned in the response without failing it.',
                  },
                  {
                    name: 'line_items',
                    type: 'array of objects',
                    description:
                      'A list of line items for products in the PaymentIntent. Maximum of 200 line items.',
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
                          "String representing the object's type. Always <code>payment_intent_amount_details_line_item</code>.",
                      },
                      {
                        name: 'discount_amount',
                        type: 'integer',
                        description:
                          'The discount applied on this line item in the smallest currency unit.',
                        nullable: true,
                      },
                      {
                        name: 'payment_method_options',
                        type: 'object',
                        description:
                          'Payment method-specific information for the line item.',
                        nullable: true,
                      },
                      {
                        name: 'product_code',
                        type: 'string',
                        description:
                          'The product code of the line item, such as an SKU.',
                        nullable: true,
                      },
                      {
                        name: 'product_name',
                        type: 'string',
                        description: 'The product name of the line item.',
                      },
                      {
                        name: 'quantity',
                        type: 'integer',
                        description: 'The quantity of items.',
                      },
                      {
                        name: 'tax',
                        type: 'object',
                        description:
                          'Contains information about the tax on the item.',
                        nullable: true,
                        children: [
                          {
                            name: 'total_tax_amount',
                            type: 'integer',
                            description:
                              'The total amount of tax on the line item in the smallest currency unit.',
                          },
                        ],
                      },
                      {
                        name: 'unit_cost',
                        type: 'integer',
                        description:
                          'The unit cost of the line item in the smallest currency unit.',
                      },
                      {
                        name: 'unit_of_measure',
                        type: 'string',
                        description: 'A unit of measure for the line item.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'shipping',
                    type: 'object',
                    description:
                      'Contains information about the shipping portion of the amount.',
                    children: [
                      {
                        name: 'amount',
                        type: 'integer',
                        description:
                          'The cost of shipping in the smallest currency unit.',
                      },
                      {
                        name: 'from_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped from.',
                      },
                      {
                        name: 'to_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped to.',
                      },
                    ],
                  },
                  {
                    name: 'tax',
                    type: 'object',
                    description:
                      'Contains information about the tax portion of the amount.',
                    children: [
                      {
                        name: 'total_tax_amount',
                        type: 'integer',
                        description:
                          'The total amount of tax on the transaction in the smallest currency unit.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'amount_received',
                type: 'integer',
                description: 'Amount that this PaymentIntent has collected.',
              },
              {
                name: 'application',
                type: 'string',
                description:
                  'ID of the Connect application that created the PaymentIntent.',
                nullable: true,
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.",
                nullable: true,
              },
              {
                name: 'automatic_payment_methods',
                type: 'object',
                description:
                  'Settings that automatically enable compatible payment methods for this PaymentIntent.',
                nullable: true,
                children: [
                  {
                    name: 'allow_redirects',
                    type: 'enum',
                    description:
                      'Controls whether this PaymentIntent accepts redirect-based payment methods. Redirect methods may require a <code>return_url</code> when confirming.',
                    nullable: true,
                    enumValues: [
                      {
                        value: 'never',
                        description:
                          'Do not accept redirect-based payment methods.',
                      },
                      {
                        value: 'always',
                        description:
                          '(Default) Accept redirect-based payment methods.',
                      },
                    ],
                  },
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Whether compatible payment methods are calculated automatically.',
                  },
                ],
              },
              {
                name: 'canceled_at',
                type: 'timestamp',
                description:
                  'Populated when <code>status</code> is <code>canceled</code>. Measured in seconds since the Unix epoch.',
                nullable: true,
              },
              {
                name: 'cancellation_reason',
                type: 'enum',
                description:
                  'Reason for cancellation of this PaymentIntent, either user-provided or generated internally.',
                nullable: true,
                enumValues: [
                  'automatic',
                  'abandoned',
                  'duplicate',
                  'expired',
                  'failed_invoice',
                  'fraudulent',
                  'requested_by_customer',
                  'void_invoice',
                ],
              },
              {
                name: 'capture_method',
                type: 'enum',
                description:
                  "Controls when funds are captured from the customer's account.",
                enumValues: [
                  {
                    value: 'manual',
                    description:
                      'Place a hold when the customer authorizes the payment, and capture funds later. Not all payment methods support this.',
                  },
                  {
                    value: 'automatic',
                    description:
                      'Funds are captured when the customer authorizes the payment.',
                  },
                  {
                    value: 'automatic_async',
                    description:
                      '(Default) Funds are captured asynchronously when the customer authorizes the payment.',
                  },
                ],
              },
              {
                name: 'client_secret',
                type: 'string',
                description:
                  'The client secret of this PaymentIntent. Used for client-side retrieval with a publishable key. Do not store, log, or expose it to anyone other than the customer. Use TLS on any page that includes the client secret.',
                nullable: true,
              },
              {
                name: 'confirmation_method',
                type: 'enum',
                description:
                  'Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation.',
                enumValues: [
                  {
                    value: 'manual',
                    description:
                      'Payment attempts must use a secret key. After handling <code>next_action</code>s, the PaymentIntent returns to <code>requires_confirmation</code>.',
                  },
                  {
                    value: 'automatic',
                    description:
                      '(Default) The PaymentIntent can be confirmed with a publishable key. After <code>next_action</code>s are handled, no additional confirmation is required.',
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
                  '<strong>Difference from Stripe:</strong> Zoneless settles in USDC on Solana rather than fiat currencies.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.',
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
                  'ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.',
                nullable: true,
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'last_payment_error',
                type: 'object',
                description:
                  'The payment error encountered in the previous confirmation attempt. Cleared if the PaymentIntent is later updated.',
                nullable: true,
                children: [
                  {
                    name: 'advice_code',
                    type: 'string',
                    description:
                      'A short string indicating how to proceed with the error, when one is available.',
                    nullable: true,
                  },
                  {
                    name: 'charge',
                    type: 'string',
                    description:
                      'The ID of the failed charge, when applicable.',
                    nullable: true,
                  },
                  {
                    name: 'code',
                    type: 'string',
                    description:
                      'For some errors that can be handled programmatically, a short error code.',
                    nullable: true,
                  },
                  {
                    name: 'decline_code',
                    type: 'string',
                    description:
                      'A short string indicating why the payment was declined, when available.',
                    nullable: true,
                  },
                  {
                    name: 'doc_url',
                    type: 'string',
                    description:
                      'A URL with more information about the reported error code.',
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
                      'An advice code from the payment network, when one is available.',
                    nullable: true,
                  },
                  {
                    name: 'network_decline_code',
                    type: 'string',
                    description:
                      'A decline code from the payment network, when one is available.',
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
                    name: 'payment_method',
                    type: 'object',
                    description:
                      'The PaymentMethod object for errors returned on a request involving a PaymentMethod.',
                    nullable: true,
                  },
                  {
                    name: 'payment_method_type',
                    type: 'string',
                    description:
                      'If the error is specific to a payment method type, the type that had a problem.',
                    nullable: true,
                  },
                  {
                    name: 'source',
                    type: 'object',
                    description: 'Legacy Sources API; safe to leave opaque.',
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
                name: 'latest_charge',
                type: 'string',
                description:
                  'ID of the latest Charge created by this PaymentIntent. <code>null</code> until confirmation is attempted.',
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
                  'If the object exists in live mode, the value is <code>true</code>. If the object exists in test mode, the value is <code>false</code>.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.',
              },
              {
                name: 'next_action',
                type: 'object',
                description:
                  'If present, describes the actions your customer must take to complete the payment—for example, approving a wallet transfer.',
                nullable: true,
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'Type of the next action to perform. Refer to the other child attributes under <code>next_action</code> for available values (for example, <code>redirect_to_url</code>).',
                  },
                  {
                    name: 'redirect_to_url',
                    type: 'object',
                    description:
                      'Contains instructions for authenticating a payment by redirecting your customer to another page or application.',
                    nullable: true,
                    children: [
                      {
                        name: 'return_url',
                        type: 'string',
                        description:
                          'If the customer does not exit their browser while authenticating, they are redirected here after completion.',
                        nullable: true,
                      },
                      {
                        name: 'url',
                        type: 'string',
                        description:
                          'The URL you must redirect your customer to in order to authenticate the payment.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'use_stripe_sdk',
                    type: 'object',
                    description: 'Opaque stub retained for API parity.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The connected account that is the settlement merchant for this payment, when using Connect.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  'ID of the payment method used in this PaymentIntent.',
                nullable: true,
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment-method-specific configuration for this PaymentIntent.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless exposes only the <code>crypto</code> options bag for USDC wallet payments.',
                children: [
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Configuration applied to crypto (USDC wallet) payment attempts.',
                    nullable: true,
                    children: [
                      {
                        name: 'setup_future_usage',
                        type: 'enum',
                        description:
                          "Indicates that you intend to make future payments with this PaymentIntent's payment method.",
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that this PaymentIntent is allowed to use. For Zoneless, this is typically <code>crypto</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless currently accepts <code>crypto</code> (USDC on Solana) rather than cards or other fiat rails.',
              },
              {
                name: 'receipt_email',
                type: 'string',
                description:
                  'Email address that the receipt for the resulting payment will be sent to.',
                nullable: true,
              },
              {
                name: 'setup_future_usage',
                type: 'enum',
                description:
                  "Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer, the payment method can attach after confirmation.",
                nullable: true,
                enumValues: [
                  {
                    value: 'off_session',
                    description:
                      'Use when your customer may or may not be present in your checkout flow.',
                  },
                  {
                    value: 'on_session',
                    description:
                      'Use when you intend to reuse the payment method only while the customer is present.',
                  },
                ],
              },
              {
                name: 'shipping',
                type: 'object',
                description: 'Shipping information for this PaymentIntent.',
                nullable: true,
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Shipping address.',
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
                    name: 'carrier',
                    type: 'string',
                    description:
                      'The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'Recipient name.',
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Recipient phone (including extension).',
                    nullable: true,
                  },
                  {
                    name: 'tracking_number',
                    type: 'string',
                    description:
                      'The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Text retained for API compatibility as a statement descriptor. Solana USDC transfers do not display bank statement descriptors.',
                nullable: true,
              },
              {
                name: 'statement_descriptor_suffix',
                type: 'string',
                description:
                  'Suffix retained for API compatibility with statement descriptors. Blockchain transfers do not display bank statement descriptors.',
                nullable: true,
              },
              {
                name: 'status',
                type: 'enum',
                description: 'Status of this PaymentIntent.',
                enumValues: [
                  {
                    value: 'canceled',
                    description: 'The PaymentIntent has been canceled.',
                  },
                  {
                    value: 'processing',
                    description:
                      'The PaymentIntent is currently being processed.',
                  },
                  {
                    value: 'requires_action',
                    description:
                      'The PaymentIntent requires additional action from the customer.',
                  },
                  {
                    value: 'requires_capture',
                    description:
                      'The PaymentIntent has been confirmed and requires capture.',
                  },
                  {
                    value: 'requires_confirmation',
                    description: 'The PaymentIntent requires confirmation.',
                  },
                  {
                    value: 'requires_payment_method',
                    description:
                      'The PaymentIntent requires a payment method to be attached.',
                  },
                  {
                    value: 'succeeded',
                    description: 'The PaymentIntent has succeeded.',
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'The data that automatically creates a Transfer after the payment finalizes. Used with connected accounts.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred to the destination account. Defaults to the entire payment amount when omitted.',
                    nullable: true,
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the transfer.',
                    nullable: true,
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The account the payment is attributed to for tax reporting, and where funds are transferred after payment success.',
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs attached to the transfer.',
                    nullable: true,
                  },
                  {
                    name: 'payment_data',
                    type: 'object',
                    description:
                      'Data used to populate the destination payment.',
                    nullable: true,
                    children: [
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the destination payment.',
                        nullable: true,
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs attached to the destination payment.',
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies the resulting payment as part of a group.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'excluded_payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types to exclude from use with this payment.',
                nullable: true,
              },
              {
                name: 'hooks',
                type: 'object',
                description:
                  'Automations to run during the PaymentIntent lifecycle.',
                nullable: true,
                children: [
                  {
                    name: 'inputs',
                    type: 'object',
                    description: 'Arguments passed into automations.',
                    nullable: true,
                    children: [
                      {
                        name: 'tax',
                        type: 'object',
                        description: 'Tax arguments.',
                        nullable: true,
                        children: [
                          {
                            name: 'calculation',
                            type: 'string',
                            description: 'The TaxCalculation ID.',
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
                description: 'Settings for managed payments.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Whether managed payments is enabled for this transaction.',
                  },
                ],
              },
              {
                name: 'payment_details',
                type: 'object',
                description: 'Payment details for this PaymentIntent.',
                nullable: true,
                children: [
                  {
                    name: 'customer_reference',
                    type: 'string',
                    description: 'A unique value to identify the customer.',
                    nullable: true,
                  },
                  {
                    name: 'order_reference',
                    type: 'string',
                    description:
                      'A unique value assigned by the business to identify the transaction.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'payment_method_configuration_details',
                type: 'object',
                description:
                  'Information about the payment method configuration used for this PaymentIntent.',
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
                name: 'presentment_details',
                type: 'object',
                description:
                  'Information about the currency presentation to the customer, including the displayed currency and amount.',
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
                name: 'processing',
                type: 'object',
                description:
                  'If present, describes the processing state of the payment.',
                nullable: true,
                children: [
                  {
                    name: 'card',
                    type: 'object',
                    description:
                      'Card-specific processing details. Retained for API parity.',
                    nullable: true,
                    children: [
                      {
                        name: 'customer_notification',
                        type: 'object',
                        description:
                          'Details of a notification asking the customer to approve the payment.',
                        nullable: true,
                        children: [
                          {
                            name: 'approval_requested',
                            type: 'boolean',
                            description:
                              'Whether customer approval has been requested for this payment.',
                            nullable: true,
                          },
                          {
                            name: 'completes_at',
                            type: 'timestamp',
                            description:
                              'If customer approval is required, the time by which the customer must approve.',
                            nullable: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of the payment method for which payment is in the <code>processing</code> state.',
                  },
                ],
              },
              {
                name: 'review',
                type: 'string',
                description:
                  'ID of the review associated with this PaymentIntent, if any.',
                nullable: true,
              },
              {
                name: 'shared_payment_granted_token',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> ID of the shared payment token granted for use with this PaymentIntent.',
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
            title: 'THE PAYMENTINTENT OBJECT',
            code: '{\n  "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  "object": "payment_intent",\n  "amount": 3500,\n  "amount_capturable": 0,\n  "amount_details": {\n    "tip": {}\n  },\n  "amount_received": 0,\n  "application": null,\n  "application_fee_amount": null,\n  "automatic_payment_methods": {\n    "allow_redirects": null,\n    "enabled": true\n  },\n  "canceled_at": null,\n  "cancellation_reason": null,\n  "capture_method": "automatic_async",\n  "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n  "confirmation_method": "automatic",\n  "created": 1721486400,\n  "currency": "usdc",\n  "customer": null,\n  "customer_account": null,\n  "description": null,\n  "excluded_payment_method_types": null,\n  "hooks": null,\n  "last_payment_error": null,\n  "latest_charge": null,\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_action": null,\n  "on_behalf_of": null,\n  "payment_details": null,\n  "payment_method": null,\n  "payment_method_configuration_details": null,\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "presentment_details": null,\n  "processing": null,\n  "receipt_email": null,\n  "review": null,\n  "setup_future_usage": null,\n  "shared_payment_granted_token": null,\n  "shipping": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "requires_payment_method",\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a PaymentIntent',
    description:
      'Creates a PaymentIntent object. After creation, attach a payment method and confirm the PaymentIntent to continue the payment. Create exactly one PaymentIntent per order or checkout session.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/create',
    endpoints: [{ method: 'POST', path: '/v1/payment_intents' }],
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
                  'Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.',
                required: true,
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Defaults to <code>usdc</code>, the only currency accepted.',
              },
              {
                name: 'automatic_payment_methods',
                type: 'object',
                description:
                  'When enabled, this PaymentIntent accepts payment methods that are compatible with its other parameters.',
                children: [
                  {
                    name: 'allow_redirects',
                    type: 'enum',
                    description:
                      'Controls whether this PaymentIntent accepts redirect-based payment methods. Defaults to <code>always</code>.',
                    enumValues: ['always', 'never'],
                  },
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description: 'Whether this feature is enabled.',
                    required: true,
                  },
                ],
              },
              {
                name: 'confirm',
                type: 'boolean',
                description:
                  'Set to <code>true</code> to attempt to confirm this PaymentIntent immediately. Defaults to <code>false</code>.',
                enumNote:
                  'Confirming at creation is not yet supported, and a request that sets this to <code>true</code> is rejected. Create the PaymentIntent, then complete payment through your checkout or wallet flow.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.',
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
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  "ID of the payment method to attach to this PaymentIntent. If the payment method is attached to a Customer, you must also provide that Customer's ID.",
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that this PaymentIntent can use. Pass <code>crypto</code>.',
              },
            ],
            moreAttributes: [
              {
                name: 'amount_details',
                type: 'object',
                description:
                  'Provides industry-specific information about the amount.',
                children: [
                  {
                    name: 'discount_amount',
                    type: 'integer',
                    description:
                      'The total discount applied on the transaction, in the smallest currency unit. An integer greater than 0. Mutually exclusive with per-line-item <code>discount_amount</code>.',
                  },
                  {
                    name: 'enforce_arithmetic_validation',
                    type: 'boolean',
                    description:
                      'Set to <code>false</code> to return arithmetic validation errors in the response without failing the request. Omit or set to <code>true</code> to return a 400 error when validation fails.',
                  },
                  {
                    name: 'line_items',
                    type: 'array of objects',
                    description:
                      'A list of line items for the PaymentIntent. Maximum of 200 line items.',
                    children: [
                      {
                        name: 'discount_amount',
                        type: 'integer',
                        description:
                          'The discount applied on this line item in the smallest currency unit. Mutually exclusive with top-level <code>amount_details.discount_amount</code>.',
                      },
                      {
                        name: 'product_code',
                        type: 'string',
                        description:
                          'The product code of the line item, such as an SKU. At most 12 characters.',
                      },
                      {
                        name: 'product_name',
                        type: 'string',
                        description:
                          'The product name of the line item. At most 1024 characters.',
                        required: true,
                      },
                      {
                        name: 'quantity',
                        type: 'integer',
                        description:
                          'The quantity of items. An integer greater than 0.',
                        required: true,
                      },
                      {
                        name: 'tax',
                        type: 'object',
                        description:
                          'Contains information about the tax on the item.',
                        children: [
                          {
                            name: 'total_tax_amount',
                            type: 'integer',
                            description:
                              'The total amount of tax on this line item in the smallest currency unit. Mutually exclusive with top-level <code>amount_details.tax.total_tax_amount</code>.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'unit_cost',
                        type: 'integer',
                        description:
                          'The unit cost of the line item in the smallest currency unit. An integer greater than or equal to 0.',
                        required: true,
                      },
                      {
                        name: 'unit_of_measure',
                        type: 'string',
                        description:
                          'A unit of measure for the line item, such as gallons or meters. At most 12 characters.',
                      },
                    ],
                  },
                  {
                    name: 'shipping',
                    type: 'object',
                    description:
                      'Contains information about the shipping portion of the amount.',
                    children: [
                      {
                        name: 'amount',
                        type: 'integer',
                        description:
                          'The cost of shipping in the smallest currency unit.',
                      },
                      {
                        name: 'from_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped from. At most 10 characters.',
                      },
                      {
                        name: 'to_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped to. At most 10 characters.',
                      },
                    ],
                  },
                  {
                    name: 'tax',
                    type: 'object',
                    description:
                      'Contains information about the tax portion of the amount.',
                    children: [
                      {
                        name: 'total_tax_amount',
                        type: 'integer',
                        description:
                          'The total amount of tax on the transaction in the smallest currency unit. Mutually exclusive with per-line-item tax amounts.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.",
                nullable: true,
              },
              {
                name: 'capture_method',
                type: 'enum',
                description:
                  "Controls when funds are captured from the customer's account. <code>automatic</code> captures when the customer authorizes the payment. <code>automatic_async</code> (the default) captures asynchronously on authorization. <code>manual</code> places a hold and captures later.",
                enumValues: ['automatic', 'automatic_async', 'manual'],
              },
              {
                name: 'confirmation_method',
                type: 'enum',
                description:
                  'Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation. <code>automatic</code> (the default) is confirmable with a publishable key. <code>manual</code> requires secret-key confirmation for each attempt.',
                enumValues: ['automatic', 'manual'],
              },
              {
                name: 'confirmation_token',
                type: 'string',
                description:
                  'ID of the ConfirmationToken used to confirm this PaymentIntent.',
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.',
              },
              {
                name: 'error_on_requires_action',
                type: 'boolean',
                description:
                  'Set to <code>true</code> to fail the payment attempt if the PaymentIntent transitions into <code>requires_action</code>. Accepted for API compatibility; it currently has no effect.',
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
                name: 'hooks',
                type: 'object',
                description:
                  'Automations to run during the PaymentIntent lifecycle.',
                children: [
                  {
                    name: 'inputs',
                    type: 'object',
                    description: 'Arguments passed into automations.',
                    children: [
                      {
                        name: 'tax',
                        type: 'object',
                        description: 'Tax arguments for automations.',
                        children: [
                          {
                            name: 'calculation',
                            type: 'string',
                            description: 'The TaxCalculation ID.',
                            required: true,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'mandate',
                type: 'string',
                description:
                  'ID of the mandate to be used for this payment. Accepted for API compatibility; it currently has no effect.',
              },
              {
                name: 'mandate_data',
                type: 'object',
                description:
                  'Details about the mandate to create. Accepted for API compatibility; it currently has no effect.',
                children: [
                  {
                    name: 'customer_acceptance',
                    type: 'object',
                    description:
                      "Details about the customer's acceptance of the mandate.",
                    required: true,
                    children: [
                      {
                        name: 'accepted_at',
                        type: 'integer',
                        description:
                          'The time at which the customer accepted the mandate.',
                      },
                      {
                        name: 'offline',
                        type: 'object',
                        description:
                          'Details of a mandate accepted offline. Takes no fields.',
                      },
                      {
                        name: 'online',
                        type: 'object',
                        description: 'Details of a mandate accepted online.',
                        children: [
                          {
                            name: 'ip_address',
                            type: 'string',
                            description:
                              'The IP address from which the mandate was accepted by the customer.',
                            required: true,
                          },
                          {
                            name: 'user_agent',
                            type: 'string',
                            description:
                              'The user agent of the browser from which the mandate was accepted by the customer.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'The type of customer acceptance information included with the mandate. One of <code>online</code> or <code>offline</code>.',
                        required: true,
                        enumValues: ['online', 'offline'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'off_session',
                type: 'boolean | string',
                description:
                  "Set to <code>true</code> to indicate that the customer isn't in your checkout flow during this payment attempt. Accepted for API compatibility; it currently has no effect.",
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The connected account ID for which these funds are intended.',
              },
              {
                name: 'payment_details',
                type: 'object',
                description:
                  'Provides industry-specific information about the charge.',
                children: [
                  {
                    name: 'customer_reference',
                    type: 'string',
                    description: 'A unique value to identify the customer.',
                  },
                  {
                    name: 'order_reference',
                    type: 'string',
                    description:
                      'A unique value assigned by the business to identify the transaction.',
                  },
                ],
              },
              {
                name: 'payment_method_configuration',
                type: 'string',
                description:
                  'The ID of the payment method configuration to use with this PaymentIntent.',
              },
              {
                name: 'payment_method_data',
                type: 'object',
                description:
                  'If provided, this hash is used to create a PaymentMethod, which is set as the <code>payment_method</code> of this PaymentIntent.',
                enumNote:
                  'Creating a PaymentMethod this way is not yet supported, and a request that includes this hash is rejected. Pass the ID of an existing PaymentMethod in <code>payment_method</code> instead.',
                children: [
                  {
                    name: 'allow_redisplay',
                    type: 'enum',
                    description:
                      'Indicates whether this payment method can be shown again to its customer in a checkout flow. Accepted for API compatibility; it currently has no effect.',
                    enumValues: ['always', 'limited', 'unspecified'],
                  },
                  {
                    name: 'billing_details',
                    type: 'object',
                    description:
                      'Billing information associated with the PaymentMethod.',
                    children: [
                      {
                        name: 'address',
                        type: 'object',
                        description: 'Billing address.',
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
                        name: 'email',
                        type: 'string',
                        description: 'Email address.',
                      },
                      {
                        name: 'name',
                        type: 'string',
                        description: 'Full name.',
                      },
                      {
                        name: 'phone',
                        type: 'string',
                        description:
                          'Billing phone number (including extension).',
                      },
                      {
                        name: 'tax_id',
                        type: 'string',
                        description: 'Taxpayer identification number.',
                      },
                    ],
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Options for a <code>crypto</code> PaymentMethod. Takes no fields.',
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
                    name: 'shared_payment_granted_token',
                    type: 'string',
                    description:
                      'ID of a granted shared payment token to pay with.',
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of the PaymentMethod. Use <code>crypto</code>.',
                  },
                ],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment-method-specific configuration for this PaymentIntent.',
                children: [
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      "If this PaymentIntent's <code>payment_method_types</code> includes <code>crypto</code>, this hash contains configuration applied to each payment attempt of that type.",
                    children: [
                      {
                        name: 'setup_future_usage',
                        type: 'string',
                        description:
                          "Indicates that you intend to make future payments with this PaymentIntent's payment method. Use <code>none</code> to override a top-level <code>setup_future_usage</code> value for this payment method.",
                      },
                    ],
                  },
                ],
              },
              {
                name: 'radar_options',
                type: 'object',
                description: 'Options to configure risk assessment.',
                children: [
                  {
                    name: 'session',
                    type: 'string',
                    description:
                      'A session snapshot of browser and device details used for risk assessment.',
                  },
                ],
              },
              {
                name: 'receipt_email',
                type: 'string',
                description: 'Email address to send the receipt to.',
                nullable: true,
              },
              {
                name: 'return_url',
                type: 'string',
                description:
                  'The URL to redirect your customer back to after they authenticate or cancel their payment.',
              },
              {
                name: 'setup_future_usage',
                type: 'enum',
                description:
                  "Indicates that you intend to make future payments with this PaymentIntent's payment method.",
                nullable: true,
                enumValues: ['off_session', 'on_session'],
              },
              {
                name: 'shipping',
                type: 'object',
                description: 'Shipping information for this PaymentIntent.',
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
                  'Text retained for API compatibility as a statement descriptor. Limited to 22 characters. Blockchain transfers do not display bank statement descriptors.',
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
                name: 'transfer_data',
                type: 'object',
                description:
                  'Parameters used to automatically create a Transfer when the payment succeeds. Used with connected accounts.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred automatically when the payment succeeds. Capped at the total transaction amount. If omitted, the full amount is transferred.',
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the transfer.',
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'If specified, successful payments are attributed to the destination account for tax reporting, and funds are transferred to that account after payment success.',
                    required: true,
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs attached to the transfer.',
                  },
                  {
                    name: 'payment_data',
                    type: 'object',
                    description:
                      'Data used to populate the destination payment.',
                    children: [
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the destination payment.',
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs attached to the destination payment.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies the resulting payment as part of a group.',
              },
              {
                name: 'use_stripe_sdk',
                type: 'boolean',
                description:
                  'Accepted for API compatibility; it currently has no effect.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a PaymentIntent object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payment_intents' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_intents \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 3500,\n    "currency": "usdc",\n    "automatic_payment_methods": {\n      "enabled": true\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentIntent = await zoneless.paymentIntents.create({\n  amount: 3500,\n  currency: 'usdc',\n  automatic_payment_methods: {\n    enabled: true,\n  },\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_intent = client.v1.payment_intents.create({\n  "amount": 3500,\n  "currency": "usdc",\n  "automatic_payment_methods": {"enabled": True},\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentIntent = $zoneless->paymentIntents->create([\n  'amount' => 3500,\n  'currency' => 'usdc',\n  'automatic_payment_methods' => ['enabled' => true],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  "object": "payment_intent",\n  "amount": 3500,\n  "amount_capturable": 0,\n  "amount_details": {\n    "tip": {}\n  },\n  "amount_received": 0,\n  "application": null,\n  "application_fee_amount": null,\n  "automatic_payment_methods": {\n    "allow_redirects": null,\n    "enabled": true\n  },\n  "canceled_at": null,\n  "cancellation_reason": null,\n  "capture_method": "automatic_async",\n  "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n  "confirmation_method": "automatic",\n  "created": 1721486400,\n  "currency": "usdc",\n  "customer": null,\n  "customer_account": null,\n  "description": null,\n  "excluded_payment_method_types": null,\n  "hooks": null,\n  "last_payment_error": null,\n  "latest_charge": null,\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_action": null,\n  "on_behalf_of": null,\n  "payment_details": null,\n  "payment_method": null,\n  "payment_method_configuration_details": null,\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "presentment_details": null,\n  "processing": null,\n  "receipt_email": null,\n  "review": null,\n  "setup_future_usage": null,\n  "shared_payment_granted_token": null,\n  "shipping": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "requires_payment_method",\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a PaymentIntent',
    description:
      'Updates properties on a PaymentIntent object without confirming. A PaymentIntent can only be updated while its status is <code>requires_payment_method</code>, <code>requires_confirmation</code>, or <code>requires_action</code>.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/update',
    endpoints: [{ method: 'POST', path: '/v1/payment_intents/:intent' }],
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
                  'Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Use <code>usdc</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.',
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
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'payment_method',
                type: 'string',
                description:
                  "ID of the payment method to attach to this PaymentIntent. If the payment method is attached to a Customer, you must also provide that Customer's ID.",
              },
              {
                name: 'receipt_email',
                type: 'string',
                description: 'Email address to send the receipt to.',
                nullable: true,
              },
              {
                name: 'shipping',
                type: 'object',
                description: 'Shipping information for this PaymentIntent.',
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
            ],
            moreAttributes: [
              {
                name: 'amount_details',
                type: 'object',
                description:
                  'Provides industry-specific information about the amount.',
                children: [
                  {
                    name: 'discount_amount',
                    type: 'integer',
                    description:
                      'The total discount applied on the transaction, in the smallest currency unit. An integer greater than 0. Mutually exclusive with per-line-item <code>discount_amount</code>.',
                  },
                  {
                    name: 'enforce_arithmetic_validation',
                    type: 'boolean',
                    description:
                      'Set to <code>false</code> to return arithmetic validation errors in the response without failing the request. Omit or set to <code>true</code> to return a 400 error when validation fails.',
                  },
                  {
                    name: 'line_items',
                    type: 'array of objects',
                    description:
                      'A list of line items for the PaymentIntent. Maximum of 200 line items.',
                    children: [
                      {
                        name: 'discount_amount',
                        type: 'integer',
                        description:
                          'The discount applied on this line item in the smallest currency unit. Mutually exclusive with top-level <code>amount_details.discount_amount</code>.',
                      },
                      {
                        name: 'product_code',
                        type: 'string',
                        description:
                          'The product code of the line item, such as an SKU. At most 12 characters.',
                      },
                      {
                        name: 'product_name',
                        type: 'string',
                        description:
                          'The product name of the line item. At most 1024 characters.',
                        required: true,
                      },
                      {
                        name: 'quantity',
                        type: 'integer',
                        description:
                          'The quantity of items. An integer greater than 0.',
                        required: true,
                      },
                      {
                        name: 'tax',
                        type: 'object',
                        description:
                          'Contains information about the tax on the item.',
                        children: [
                          {
                            name: 'total_tax_amount',
                            type: 'integer',
                            description:
                              'The total amount of tax on this line item in the smallest currency unit. Mutually exclusive with top-level <code>amount_details.tax.total_tax_amount</code>.',
                            required: true,
                          },
                        ],
                      },
                      {
                        name: 'unit_cost',
                        type: 'integer',
                        description:
                          'The unit cost of the line item in the smallest currency unit. An integer greater than or equal to 0.',
                        required: true,
                      },
                      {
                        name: 'unit_of_measure',
                        type: 'string',
                        description:
                          'A unit of measure for the line item, such as gallons or meters. At most 12 characters.',
                      },
                    ],
                  },
                  {
                    name: 'shipping',
                    type: 'object',
                    description:
                      'Contains information about the shipping portion of the amount.',
                    children: [
                      {
                        name: 'amount',
                        type: 'integer',
                        description:
                          'The cost of shipping in the smallest currency unit.',
                      },
                      {
                        name: 'from_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped from. At most 10 characters.',
                      },
                      {
                        name: 'to_postal_code',
                        type: 'string',
                        description:
                          'Postal code of where the good is being shipped to. At most 10 characters.',
                      },
                    ],
                  },
                  {
                    name: 'tax',
                    type: 'object',
                    description:
                      'Contains information about the tax portion of the amount.',
                    children: [
                      {
                        name: 'total_tax_amount',
                        type: 'integer',
                        description:
                          'The total amount of tax on the transaction in the smallest currency unit. Mutually exclusive with per-line-item tax amounts.',
                        required: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.",
                nullable: true,
              },
              {
                name: 'capture_method',
                type: 'enum',
                description:
                  "Controls when funds are captured from the customer's account. <code>automatic</code> captures when the customer authorizes the payment. <code>automatic_async</code> (the default) captures asynchronously on authorization. <code>manual</code> places a hold and captures later.",
                enumValues: ['automatic', 'automatic_async', 'manual'],
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.',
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
                name: 'hooks',
                type: 'object',
                description:
                  'Automations to run during the PaymentIntent lifecycle.',
                children: [
                  {
                    name: 'inputs',
                    type: 'object',
                    description: 'Arguments passed into automations.',
                    children: [
                      {
                        name: 'tax',
                        type: 'object',
                        description: 'Tax arguments for automations.',
                        children: [
                          {
                            name: 'calculation',
                            type: 'string',
                            description: 'The TaxCalculation ID.',
                            required: true,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'payment_details',
                type: 'object',
                description:
                  'Provides industry-specific information about the charge.',
                children: [
                  {
                    name: 'customer_reference',
                    type: 'string',
                    description: 'A unique value to identify the customer.',
                  },
                  {
                    name: 'order_reference',
                    type: 'string',
                    description:
                      'A unique value assigned by the business to identify the transaction.',
                  },
                ],
              },
              {
                name: 'payment_method_configuration',
                type: 'string',
                description:
                  'The ID of the payment method configuration to use with this PaymentIntent.',
              },
              {
                name: 'payment_method_data',
                type: 'object',
                description:
                  'If provided, this hash is used to create a PaymentMethod, which is set as the <code>payment_method</code> of this PaymentIntent.',
                enumNote:
                  'Creating a PaymentMethod this way is not yet supported, and a request that includes this hash is rejected. Pass the ID of an existing PaymentMethod in <code>payment_method</code> instead.',
                children: [
                  {
                    name: 'allow_redisplay',
                    type: 'enum',
                    description:
                      'Indicates whether this payment method can be shown again to its customer in a checkout flow. Accepted for API compatibility; it currently has no effect.',
                    enumValues: ['always', 'limited', 'unspecified'],
                  },
                  {
                    name: 'billing_details',
                    type: 'object',
                    description:
                      'Billing information associated with the PaymentMethod.',
                    children: [
                      {
                        name: 'address',
                        type: 'object',
                        description: 'Billing address.',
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
                        name: 'email',
                        type: 'string',
                        description: 'Email address.',
                      },
                      {
                        name: 'name',
                        type: 'string',
                        description: 'Full name.',
                      },
                      {
                        name: 'phone',
                        type: 'string',
                        description:
                          'Billing phone number (including extension).',
                      },
                      {
                        name: 'tax_id',
                        type: 'string',
                        description: 'Taxpayer identification number.',
                      },
                    ],
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Options for a <code>crypto</code> PaymentMethod. Takes no fields.',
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
                    name: 'shared_payment_granted_token',
                    type: 'string',
                    description:
                      'ID of a granted shared payment token to pay with.',
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of the PaymentMethod. Use <code>crypto</code>.',
                  },
                ],
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment-method-specific configuration for this PaymentIntent.',
                children: [
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      "If this PaymentIntent's <code>payment_method_types</code> includes <code>crypto</code>, this hash contains configuration applied to each payment attempt of that type.",
                    children: [
                      {
                        name: 'setup_future_usage',
                        type: 'string',
                        description:
                          "Indicates that you intend to make future payments with this PaymentIntent's payment method. Use <code>none</code> to override a top-level <code>setup_future_usage</code> value for this payment method.",
                      },
                    ],
                  },
                ],
              },
              {
                name: 'payment_method_types',
                type: 'array of strings',
                description:
                  'The list of payment method types that this PaymentIntent can use. Pass <code>crypto</code>.',
              },
              {
                name: 'setup_future_usage',
                type: 'enum',
                description:
                  "Indicates that you intend to make future payments with this PaymentIntent's payment method.",
                nullable: true,
                enumValues: ['off_session', 'on_session'],
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Text retained for API compatibility as a statement descriptor. Limited to 22 characters. Blockchain transfers do not display bank statement descriptors.',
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
                name: 'transfer_data',
                type: 'object',
                description:
                  'Updates transfer data when a Transfer will be created after payment success. <code>destination</code> can only be set at create time.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred automatically when the payment succeeds. Capped at the total transaction amount. If omitted, the full amount is transferred.',
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to the transfer.',
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs attached to the transfer.',
                  },
                  {
                    name: 'payment_data',
                    type: 'object',
                    description:
                      'Data used to populate the destination payment.',
                    children: [
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the destination payment.',
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs attached to the destination payment.',
                      },
                    ],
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
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a PaymentIntent object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/payment_intents/:intent' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_intents/pi_z_3PqK8mLkdIwHu7ix2nR5wT9b \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "9142"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentIntent = await zoneless.paymentIntents.update(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b',\n  {\n    metadata: {\n      order_id: '9142',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_intent = client.v1.payment_intents.update(\n  "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  {"metadata": {"order_id": "9142"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentIntent = $zoneless->paymentIntents->update(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b',\n  ['metadata' => ['order_id' => '9142']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  "object": "payment_intent",\n  "amount": 3500,\n  "amount_capturable": 0,\n  "amount_details": {\n    "tip": {}\n  },\n  "amount_received": 0,\n  "application": null,\n  "application_fee_amount": null,\n  "automatic_payment_methods": {\n    "allow_redirects": null,\n    "enabled": true\n  },\n  "canceled_at": null,\n  "cancellation_reason": null,\n  "capture_method": "automatic_async",\n  "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n  "confirmation_method": "automatic",\n  "created": 1721486400,\n  "currency": "usdc",\n  "customer": null,\n  "customer_account": null,\n  "description": null,\n  "excluded_payment_method_types": null,\n  "hooks": null,\n  "last_payment_error": null,\n  "latest_charge": null,\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_action": null,\n  "on_behalf_of": null,\n  "payment_details": null,\n  "payment_method": null,\n  "payment_method_configuration_details": null,\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "presentment_details": null,\n  "processing": null,\n  "receipt_email": null,\n  "review": null,\n  "setup_future_usage": null,\n  "shared_payment_granted_token": null,\n  "shipping": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "requires_payment_method",\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a PaymentIntent',
    description:
      'Retrieves the details of a PaymentIntent that has previously been created.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/payment_intents/:intent' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'client_secret',
                type: 'string',
                description: 'The client secret of the PaymentIntent.',
                required: true,
                requiredText: 'Required if you use a publishable key',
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
            text: 'Returns a PaymentIntent if a valid identifier was provided.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/payment_intents/:intent' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_intents/pi_z_3PqK8mLkdIwHu7ix2nR5wT9b \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentIntent = await zoneless.paymentIntents.retrieve(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_intent = client.v1.payment_intents.retrieve("pi_z_3PqK8mLkdIwHu7ix2nR5wT9b")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentIntent = $zoneless->paymentIntents->retrieve(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  "object": "payment_intent",\n  "amount": 3500,\n  "amount_capturable": 0,\n  "amount_details": {\n    "tip": {}\n  },\n  "amount_received": 0,\n  "application": null,\n  "application_fee_amount": null,\n  "automatic_payment_methods": {\n    "allow_redirects": null,\n    "enabled": true\n  },\n  "canceled_at": null,\n  "cancellation_reason": null,\n  "capture_method": "automatic_async",\n  "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n  "confirmation_method": "automatic",\n  "created": 1721486400,\n  "currency": "usdc",\n  "customer": null,\n  "customer_account": null,\n  "description": null,\n  "excluded_payment_method_types": null,\n  "hooks": null,\n  "last_payment_error": null,\n  "latest_charge": null,\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_action": null,\n  "on_behalf_of": null,\n  "payment_details": null,\n  "payment_method": null,\n  "payment_method_configuration_details": null,\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "presentment_details": null,\n  "processing": null,\n  "receipt_email": null,\n  "review": null,\n  "setup_future_usage": null,\n  "shared_payment_granted_token": null,\n  "shipping": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "requires_payment_method",\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all PaymentIntents',
    description: 'Returns a list of PaymentIntents.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/list',
    endpoints: [{ method: 'GET', path: '/v1/payment_intents' }],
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
                  'Only return PaymentIntents for the customer specified by this customer ID.',
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'Only return PaymentIntents for the account representing the customer specified by this ID.',
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  '<strong>Zoneless extension:</strong> Only return PaymentIntents with this status. <code>incomplete</code> matches every status other than <code>succeeded</code> and <code>canceled</code>.',
                enumValues: [
                  'canceled',
                  'processing',
                  'requires_action',
                  'requires_capture',
                  'requires_confirmation',
                  'requires_payment_method',
                  'succeeded',
                  'incomplete',
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return PaymentIntents that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> PaymentIntents, starting after PaymentIntent <code>starting_after</code>. Each entry in the array is a separate <code>PaymentIntent</code> object. If no more PaymentIntents are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/payment_intents' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/payment_intents?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentIntents = await zoneless.paymentIntents.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_intents = client.v1.payment_intents.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentIntents = $zoneless->paymentIntents->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/payment_intents",\n  "has_more": false,\n  "data": [\n    {\n      "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n      "object": "payment_intent",\n      "amount": 3500,\n      "amount_capturable": 0,\n      "amount_details": {\n        "tip": {}\n      },\n      "amount_received": 0,\n      "application": null,\n      "application_fee_amount": null,\n      "automatic_payment_methods": {\n        "allow_redirects": null,\n        "enabled": true\n      },\n      "canceled_at": null,\n      "cancellation_reason": null,\n      "capture_method": "automatic_async",\n      "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n      "confirmation_method": "automatic",\n      "created": 1721486400,\n      "currency": "usdc",\n      "customer": null,\n      "customer_account": null,\n      "description": null,\n      "excluded_payment_method_types": null,\n      "hooks": null,\n      "last_payment_error": null,\n      "latest_charge": null,\n      "livemode": false,\n      "managed_payments": null,\n      "metadata": {},\n      "next_action": null,\n      "on_behalf_of": null,\n      "payment_details": null,\n      "payment_method": null,\n      "payment_method_configuration_details": null,\n      "payment_method_options": {\n        "crypto": {}\n      },\n      "payment_method_types": [\n        "crypto"\n      ],\n      "presentment_details": null,\n      "processing": null,\n      "receipt_email": null,\n      "review": null,\n      "setup_future_usage": null,\n      "shared_payment_granted_token": null,\n      "shipping": null,\n      "statement_descriptor": null,\n      "statement_descriptor_suffix": null,\n      "status": "requires_payment_method",\n      "transfer_data": null,\n      "transfer_group": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'amount-details-line-items',
    title: 'List amount details line items',
    description:
      'Lists all line items under <code>amount_details</code> for a given PaymentIntent.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/payment_intents/amount_details_line_items',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/payment_intents/:intent/amount_details_line_items',
      },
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> line items for the given PaymentIntent, starting after line item <code>starting_after</code>. Each entry in the array is a separate line item object. If no more line items are available, the resulting array is empty.',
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
                  "String representing the object's type. Always <code>payment_intent_amount_details_line_item</code>.",
              },
              {
                name: 'discount_amount',
                type: 'integer',
                description:
                  'The discount applied on this line item in the smallest currency unit.',
                nullable: true,
              },
              {
                name: 'payment_method_options',
                type: 'object',
                description:
                  'Payment method-specific information for the line item.',
                nullable: true,
              },
              {
                name: 'product_code',
                type: 'string',
                description:
                  'The product code of the line item, such as an SKU.',
                nullable: true,
              },
              {
                name: 'product_name',
                type: 'string',
                description: 'The product name of the line item.',
              },
              {
                name: 'quantity',
                type: 'integer',
                description: 'The quantity of items.',
              },
              {
                name: 'tax',
                type: 'object',
                description: 'Contains information about the tax on the item.',
                nullable: true,
                children: [
                  {
                    name: 'total_tax_amount',
                    type: 'integer',
                    description:
                      'The total amount of tax on the line item in the smallest currency unit.',
                  },
                ],
              },
              {
                name: 'unit_cost',
                type: 'integer',
                description:
                  'The unit cost of the line item in the smallest currency unit.',
              },
              {
                name: 'unit_of_measure',
                type: 'string',
                description: 'A unit of measure for the line item.',
                nullable: true,
              },
            ],
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/payment_intents/:intent/amount_details_line_items',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_intents/pi_z_3PqK8mLkdIwHu7ix2nR5wT9b/amount_details_line_items \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst amountDetailsLineItems = await zoneless.paymentIntents.listAmountDetailsLineItems(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\namount_details_line_items = client.v1.payment_intents.amount_details_line_items.list(\n  "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$amountDetailsLineItems = $zoneless->paymentIntents->allAmountDetailsLineItems(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/payment_intents/pi_z_3PqK8mLkdIwHu7ix2nR5wT9b/amount_details_line_items",\n  "has_more": false,\n  "data": [\n    {\n      "id": "uli_z_K8mWqR2vLpQbNx",\n      "object": "payment_intent_amount_details_line_item",\n      "discount_amount": 75,\n      "payment_method_options": null,\n      "product_code": "SKU214",\n      "product_name": "Ceramic Mug",\n      "quantity": 1,\n      "tax": {\n        "total_tax_amount": 28\n      },\n      "unit_cost": 3500,\n      "unit_of_measure": "each"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a PaymentIntent',
    description:
      'Cancels a PaymentIntent whose status is <code>requires_payment_method</code>, <code>requires_capture</code>, <code>requires_confirmation</code>, <code>requires_action</code>, or (in rare cases) <code>processing</code>. After cancellation, no additional charges are made and operations on the PaymentIntent fail with an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/payment_intents/cancel',
    endpoints: [{ method: 'POST', path: '/v1/payment_intents/:intent/cancel' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'cancellation_reason',
                type: 'enum',
                description: 'Reason for canceling this PaymentIntent.',
                enumValues: [
                  'abandoned',
                  'duplicate',
                  'fraudulent',
                  'requested_by_customer',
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
            text: "Returns a PaymentIntent object if the cancellation succeeds. Returns an error if the PaymentIntent is already canceled or isn't in a cancelable state.",
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/payment_intents/:intent/cancel',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/payment_intents/pi_z_3PqK8mLkdIwHu7ix2nR5wT9b/cancel \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "cancellation_reason": "requested_by_customer"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst paymentIntent = await zoneless.paymentIntents.cancel(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b',\n  {\n    cancellation_reason: 'requested_by_customer',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\npayment_intent = client.v1.payment_intents.cancel(\n  "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  {"cancellation_reason": "requested_by_customer"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$paymentIntent = $zoneless->paymentIntents->cancel(\n  'pi_z_3PqK8mLkdIwHu7ix2nR5wT9b',\n  ['cancellation_reason' => 'requested_by_customer']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b",\n  "object": "payment_intent",\n  "amount": 3500,\n  "amount_capturable": 0,\n  "amount_details": {\n    "tip": {}\n  },\n  "amount_received": 0,\n  "application": null,\n  "application_fee_amount": null,\n  "automatic_payment_methods": {\n    "allow_redirects": null,\n    "enabled": true\n  },\n  "canceled_at": null,\n  "cancellation_reason": null,\n  "capture_method": "automatic_async",\n  "client_secret": "pi_z_3PqK8mLkdIwHu7ix2nR5wT9b_secret_mK8vLpQ2nR5wT9bHxJcF",\n  "confirmation_method": "automatic",\n  "created": 1721486400,\n  "currency": "usdc",\n  "customer": null,\n  "customer_account": null,\n  "description": null,\n  "excluded_payment_method_types": null,\n  "hooks": null,\n  "last_payment_error": null,\n  "latest_charge": null,\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_action": null,\n  "on_behalf_of": null,\n  "payment_details": null,\n  "payment_method": null,\n  "payment_method_configuration_details": null,\n  "payment_method_options": {\n    "crypto": {}\n  },\n  "payment_method_types": [\n    "crypto"\n  ],\n  "presentment_details": null,\n  "processing": null,\n  "receipt_email": null,\n  "review": null,\n  "setup_future_usage": null,\n  "shared_payment_granted_token": null,\n  "shipping": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "requires_payment_method",\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
];
