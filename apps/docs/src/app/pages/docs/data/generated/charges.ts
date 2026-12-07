// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const CHARGES_SUBSECTION: DocSubSection = {
  id: 'charges',
  title: 'Charges',
  children: [
    { id: 'object', title: 'The Charge object' },
    { id: 'create', title: 'Create a charge' },
    { id: 'update', title: 'Update a charge' },
    { id: 'retrieve', title: 'Retrieve a charge' },
    { id: 'list', title: 'List all charges' },
    { id: 'capture', title: 'Capture a charge' },
  ],
};

export const CHARGES_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Charge object',
    description:
      'The Charge object represents a single attempt to move money into your Zoneless account. PaymentIntent confirmation is the most common way to create Charges. Some legacy payment flows create Charges directly, which is not recommended for new integrations.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/charges',
        pageId: 'create',
        title: 'Create a charge',
      },
      {
        method: 'POST',
        path: '/v1/charges/:charge',
        pageId: 'update',
        title: 'Update a charge',
      },
      {
        method: 'GET',
        path: '/v1/charges/:charge',
        pageId: 'retrieve',
        title: 'Retrieve a charge',
      },
      {
        method: 'GET',
        path: '/v1/charges',
        pageId: 'list',
        title: 'List all charges',
      },
      {
        method: 'POST',
        path: '/v1/charges/:charge/capture',
        pageId: 'capture',
        title: 'Capture a charge',
      },
    ],
    events: [
      {
        name: 'charge.captured',
        type: 'event',
        description:
          'Occurs whenever a previously uncaptured charge is captured.',
      },
      {
        name: 'charge.expired',
        type: 'event',
        description: 'Occurs whenever an uncaptured charge expires.',
      },
      {
        name: 'charge.failed',
        type: 'event',
        description: 'Occurs whenever a failed charge attempt occurs.',
      },
      {
        name: 'charge.pending',
        type: 'event',
        description: 'Occurs whenever a pending charge is created.',
      },
      {
        name: 'charge.refunded',
        type: 'event',
        description:
          'Occurs whenever a charge is refunded, including partial refunds.',
      },
      {
        name: 'charge.succeeded',
        type: 'event',
        description: 'Occurs whenever a charge is successful.',
      },
      {
        name: 'charge.updated',
        type: 'event',
        description:
          'Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Charges track a payment attempt settled in USDC. Prefer creating PaymentIntents and confirming them. Confirmation creates the Charge used to record the wallet payment.',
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
                  'Unique identifier for the object. Zoneless charge IDs are prefixed with <code>ch_z_</code>.',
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
                  'Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). The amount value supports up to eight digits.',
              },
              {
                name: 'amount_captured',
                type: 'integer',
                description:
                  'Amount in the smallest currency unit captured (can be less than <code>amount</code> if a partial capture was made).',
              },
              {
                name: 'amount_refunded',
                type: 'integer',
                description:
                  'Amount in the smallest currency unit refunded (can be less than <code>amount</code> if a partial refund was issued).',
              },
              {
                name: 'application',
                type: 'string',
                description:
                  'ID of the Connect application that created the charge.',
                nullable: true,
              },
              {
                name: 'application_fee',
                type: 'string',
                description: 'The application fee (if any) for the charge.',
                nullable: true,
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  'The amount of the application fee (if any) requested for the charge, in the smallest currency unit.',
                nullable: true,
              },
              {
                name: 'balance_transaction',
                type: 'string',
                description:
                  'ID of the balance transaction that describes the impact of this charge on your account balance (not including refunds or disputes).',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'billing_details',
                type: 'object',
                description:
                  'Billing information associated with the payment method at the time of the transaction.',
                children: [
                  {
                    name: 'address',
                    type: 'object',
                    description: 'Billing address.',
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
                    name: 'email',
                    type: 'string',
                    description: 'Email address.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'Full name.',
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description: 'Billing phone number (including extension).',
                    nullable: true,
                  },
                  {
                    name: 'tax_id',
                    type: 'string',
                    description:
                      'Taxpayer identification number, when provided.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'calculated_statement_descriptor',
                type: 'string',
                description:
                  'The full statement descriptor after static and dynamic portions are combined. Retained for API compatibility; USDC transfers on Solana do not display bank statement descriptors.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Blockchain payments have no card network statement descriptor. This field is typically <code>null</code>.',
              },
              {
                name: 'captured',
                type: 'boolean',
                description:
                  'If the charge was created without capturing, this Boolean represents whether it is still uncaptured or has since been captured.',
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
                  'Three-letter currency code, in lowercase. For Zoneless, this is typically <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Uses <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'ID of the customer this charge is for, if one exists.',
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
                  'An arbitrary string attached to the object. Often useful for displaying to users.',
                nullable: true,
              },
              {
                name: 'disputed',
                type: 'boolean',
                description: 'Whether the charge has been disputed.',
              },
              {
                name: 'failure_balance_transaction',
                type: 'string',
                description:
                  'ID of the balance transaction that describes the reversal of the balance on your account due to payment failure.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'failure_code',
                type: 'string',
                description:
                  'Error code explaining the reason for charge failure, if available.',
                nullable: true,
              },
              {
                name: 'failure_message',
                type: 'string',
                description:
                  'Message further explaining the reason for charge failure, if available.',
                nullable: true,
              },
              {
                name: 'fraud_details',
                type: 'object',
                description: 'Information on fraud assessments for the charge.',
                nullable: true,
                children: [
                  {
                    name: 'stripe_report',
                    type: 'enum',
                    description:
                      'Automated fraud assessment value. If set, the value is <code>fraudulent</code>.',
                    nullable: true,
                    enumNote:
                      '<strong>Note:</strong> Field name retained for API compatibility. Prefer <code>user_report</code> for your own assessments.',
                  },
                  {
                    name: 'user_report',
                    type: 'enum',
                    description:
                      'Assessment reported by you. Possible values are <code>safe</code> and <code>fraudulent</code>.',
                    nullable: true,
                    enumValues: ['fraudulent', 'safe'],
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
                  'Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.',
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The connected account (if any) the charge was made on behalf of without triggering an automatic transfer.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'outcome',
                type: 'object',
                description:
                  'Details about whether the payment was accepted, and why.',
                nullable: true,
                children: [
                  {
                    name: 'advice_code',
                    type: 'enum',
                    description:
                      'A more detailed explanation of how to proceed after a declined payment.',
                    nullable: true,
                    enumValues: [
                      'confirm_card_data',
                      'do_not_try_again',
                      'try_again_later',
                    ],
                  },
                  {
                    name: 'network_advice_code',
                    type: 'string',
                    description:
                      'For declined charges, a code indicating advice returned by the network.',
                    nullable: true,
                  },
                  {
                    name: 'network_decline_code',
                    type: 'string',
                    description:
                      'For declined charges, a code indicating why the charge failed.',
                    nullable: true,
                  },
                  {
                    name: 'network_status',
                    type: 'enum',
                    description:
                      'Possible values are <code>approved_by_network</code>, <code>declined_by_network</code>, <code>not_sent_to_network</code>, and <code>reversed_after_approval</code>.',
                    nullable: true,
                    enumValues: [
                      'approved_by_network',
                      'declined_by_network',
                      'not_sent_to_network',
                      'reversed_after_approval',
                    ],
                  },
                  {
                    name: 'reason',
                    type: 'string',
                    description:
                      "A more detailed explanation of the outcome's <code>type</code>.",
                    nullable: true,
                  },
                  {
                    name: 'risk_level',
                    type: 'enum',
                    description:
                      'Risk evaluation for the payment. Possible values are <code>normal</code>, <code>elevated</code>, <code>highest</code>, <code>not_assessed</code>, or <code>unknown</code>.',
                    nullable: true,
                    enumValues: [
                      'normal',
                      'elevated',
                      'highest',
                      'not_assessed',
                      'unknown',
                    ],
                  },
                  {
                    name: 'risk_score',
                    type: 'integer',
                    description:
                      'Numeric risk score between 0 and 100, when available.',
                    nullable: true,
                  },
                  {
                    name: 'rule',
                    type: 'string',
                    description:
                      'The ID of the risk rule that matched the payment, if applicable.',
                    nullable: true,
                  },
                  {
                    name: 'seller_message',
                    type: 'string',
                    description:
                      'A human-readable description of the outcome, intended for you (the recipient of the payment), not your customer.',
                    nullable: true,
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description: 'Outcome type for the charge.',
                    enumValues: [
                      'authorized',
                      'manual_review',
                      'issuer_declined',
                      'blocked',
                      'invalid',
                    ],
                  },
                ],
              },
              {
                name: 'paid',
                type: 'boolean',
                description:
                  '<code>true</code> if the charge succeeded, or was successfully authorized for later capture.',
              },
              {
                name: 'payment_intent',
                type: 'string',
                description:
                  'ID of the PaymentIntent associated with this charge, if one exists.',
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
                description: 'ID of the payment method used in this charge.',
                nullable: true,
              },
              {
                name: 'payment_method_details',
                type: 'object',
                description:
                  'Details about the payment method at the time of the transaction.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless charges typically use <code>type: "crypto"</code> with USDC wallet details. Other payment method hashes may appear for API compatibility but are not used for settlement.',
                children: [
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'The type of transaction-specific details. For Zoneless, this is typically <code>crypto</code>. An additional hash is included with a name matching this value.',
                  },
                  {
                    name: 'crypto',
                    type: 'object',
                    description:
                      'Snapshot of the crypto payment method used for this charge.',
                    nullable: true,
                    children: [
                      {
                        name: 'buyer_address',
                        type: 'string',
                        description: 'The wallet address of the customer.',
                        nullable: true,
                      },
                      {
                        name: 'fingerprint',
                        type: 'string',
                        description:
                          '<strong>Zoneless extension:</strong> A unique fingerprint of the crypto wallet used for this payment.',
                        nullable: true,
                      },
                      {
                        name: 'network',
                        type: 'enum',
                        description:
                          'The blockchain network that the transaction was sent on.',
                        nullable: true,
                        enumValues: [
                          'base',
                          'ethereum',
                          'polygon',
                          {
                            value: 'solana',
                            description:
                              'Solana (primary network for Zoneless).',
                          },
                          'sui',
                          'tempo',
                        ],
                        enumNote:
                          '<strong>Difference from Stripe:</strong> Zoneless settles on Solana. Other networks are accepted for schema compatibility.',
                      },
                      {
                        name: 'token_currency',
                        type: 'enum',
                        description:
                          'The token currency that the transaction was sent with.',
                        nullable: true,
                        enumValues: [
                          {
                            value: 'usdc',
                            description:
                              'USDC (primary currency for Zoneless).',
                          },
                          'phantom_cash',
                          'usdg',
                          'usdp',
                          'usdsui',
                          'usdt',
                        ],
                      },
                      {
                        name: 'transaction_hash',
                        type: 'string',
                        description:
                          'The blockchain transaction hash of the crypto payment.',
                        nullable: true,
                      },
                    ],
                  },
                ],
              },
              {
                name: 'presentment_details',
                type: 'object',
                description:
                  'Information about the currency presentation to the customer, including the displayed currency and amount used for conversion.',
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
                name: 'radar_options',
                type: 'object',
                description:
                  'Options used for fraud/risk assessment, when provided.',
                nullable: true,
                children: [
                  {
                    name: 'session',
                    type: 'string',
                    description:
                      'A session snapshot of browser and device details used for risk assessment.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'receipt_email',
                type: 'string',
                description:
                  'The email address that the receipt for this charge was sent to.',
                nullable: true,
              },
              {
                name: 'receipt_number',
                type: 'string',
                description:
                  'The transaction number that appears on email receipts sent for this charge. This attribute is <code>null</code> until a receipt has been sent.',
                nullable: true,
              },
              {
                name: 'receipt_url',
                type: 'string',
                description:
                  'URL to view the receipt for this charge, when available.',
                nullable: true,
              },
              {
                name: 'refunded',
                type: 'boolean',
                description:
                  'Whether the charge has been fully refunded. If the charge is only partially refunded, this attribute remains <code>false</code>.',
              },
              {
                name: 'refunds',
                type: 'object',
                description:
                  'A list of refunds that have been applied to the charge.',
                nullable: true,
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
                    description: 'Details about each refund.',
                    children: [
                      {
                        name: 'id',
                        type: 'string',
                        description: 'Unique identifier for the refund.',
                      },
                      {
                        name: 'object',
                        type: 'string',
                        description:
                          "String representing the object's type. Always <code>refund</code>.",
                      },
                      {
                        name: 'amount',
                        type: 'integer',
                        description:
                          'Amount refunded, in the smallest currency unit.',
                      },
                      {
                        name: 'balance_transaction',
                        type: 'string',
                        description:
                          'Balance transaction that describes the impact on your account balance.',
                        nullable: true,
                      },
                      {
                        name: 'charge',
                        type: 'string',
                        description: "ID of the charge that's refunded.",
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
                          'Three-letter currency code, in lowercase. Typically <code>usdc</code>.',
                      },
                      {
                        name: 'description',
                        type: 'string',
                        description:
                          'An arbitrary string attached to the refund.',
                        nullable: true,
                      },
                      {
                        name: 'destination_details',
                        type: 'object',
                        description:
                          'Transaction-specific details for the refund.',
                        nullable: true,
                        children: [
                          {
                            name: 'type',
                            type: 'string',
                            description:
                              'The type of refund destination details. For Zoneless, this is typically <code>crypto</code>.',
                          },
                          {
                            name: 'crypto',
                            type: 'object',
                            description: 'Crypto-specific refund details.',
                            nullable: true,
                            children: [
                              {
                                name: 'reference',
                                type: 'string',
                                description:
                                  'The blockchain transaction hash of the refund.',
                                nullable: true,
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'failure_balance_transaction',
                        type: 'string',
                        description:
                          'After the refund fails, this balance transaction describes the adjustment that reverses the initial balance transaction.',
                        nullable: true,
                      },
                      {
                        name: 'failure_reason',
                        type: 'enum',
                        description:
                          'Reason for the refund failure, when available (for example, <code>insufficient_funds</code> or <code>declined</code>).',
                        nullable: true,
                        enumValues: [
                          'unknown',
                          'lost_or_stolen_card',
                          'expired_or_canceled_card',
                          'charge_for_pending_refund_disputed',
                          'insufficient_funds',
                          'declined',
                          'merchant_request',
                        ],
                      },
                      {
                        name: 'instructions_email',
                        type: 'string',
                        description:
                          'Email address for refund instructions when native refund support is unavailable.',
                        nullable: true,
                      },
                      {
                        name: 'metadata',
                        type: 'object',
                        description:
                          'Set of key-value pairs attached to the refund.',
                        nullable: true,
                      },
                      {
                        name: 'next_action',
                        type: 'object',
                        description:
                          'The next action required to complete the refund, when its status is <code>requires_action</code>.',
                        nullable: true,
                        children: [
                          {
                            name: 'type',
                            type: 'string',
                            description: 'The type of next action to perform.',
                          },
                          {
                            name: 'display_details',
                            type: 'object',
                            description:
                              'Details to display to the customer about the action.',
                            nullable: true,
                            children: [
                              {
                                name: 'email_sent',
                                type: 'object',
                                description:
                                  'Details of the email sent to the customer.',
                                children: [
                                  {
                                    name: 'email_sent_at',
                                    type: 'timestamp',
                                    description: 'The time the email was sent.',
                                  },
                                  {
                                    name: 'email_sent_to',
                                    type: 'string',
                                    description:
                                      'The email address the email was sent to.',
                                  },
                                ],
                              },
                              {
                                name: 'expires_at',
                                type: 'timestamp',
                                description:
                                  'The time by which the customer must complete the action.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'payment_intent',
                        type: 'string',
                        description: "ID of the PaymentIntent that's refunded.",
                        nullable: true,
                      },
                      {
                        name: 'pending_reason',
                        type: 'enum',
                        description: 'Reason the refund is pending.',
                        nullable: true,
                        enumValues: [
                          'processing',
                          'insufficient_funds',
                          'charge_pending',
                        ],
                      },
                      {
                        name: 'reason',
                        type: 'enum',
                        description: 'Reason for the refund.',
                        nullable: true,
                        enumValues: [
                          'duplicate',
                          'fraudulent',
                          'requested_by_customer',
                          'expired_uncaptured_charge',
                        ],
                      },
                      {
                        name: 'receipt_number',
                        type: 'string',
                        description:
                          'Transaction number that appears on email receipts for this refund.',
                        nullable: true,
                      },
                      {
                        name: 'source_transfer_reversal',
                        type: 'string',
                        description:
                          'ID of the transfer reversal associated with the refund, when the charge came from another account.',
                        nullable: true,
                      },
                      {
                        name: 'status',
                        type: 'enum',
                        description: 'Status of the refund.',
                        nullable: true,
                        enumValues: [
                          'pending',
                          'failed',
                          'canceled',
                          'requires_action',
                          'succeeded',
                        ],
                      },
                      {
                        name: 'transfer_reversal',
                        type: 'string',
                        description:
                          "ID of the transfer reversal created when the refund reverses the charge's destination transfer.",
                        nullable: true,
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
                name: 'review',
                type: 'string',
                description:
                  'ID of the review associated with this charge, if one exists.',
                nullable: true,
              },
              {
                name: 'shipping',
                type: 'object',
                description: 'Shipping information for the charge.',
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
                name: 'source_transfer',
                type: 'string',
                description:
                  'The transfer ID which created this charge. Only present if the charge came from another Zoneless account.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Text that appears as the statement descriptor for non-card charges. Retained for API compatibility; Solana USDC transfers do not display bank statement descriptors.',
                nullable: true,
              },
              {
                name: 'statement_descriptor_suffix',
                type: 'string',
                description:
                  'Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.',
                nullable: true,
              },
              {
                name: 'status',
                type: 'enum',
                description: 'The status of the payment.',
                enumValues: [
                  {
                    value: 'pending',
                    description:
                      'The charge is authorized but not yet captured, or still processing.',
                  },
                  { value: 'failed', description: 'The charge failed.' },
                  { value: 'succeeded', description: 'The charge succeeded.' },
                ],
              },
              {
                name: 'transfer',
                type: 'string',
                description:
                  'ID of the transfer to the destination account (only applicable if the charge was created using destination / transfer data).',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'An optional dictionary including the account to automatically transfer to as part of a destination charge.',
                nullable: true,
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.',
                    nullable: true,
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'ID of an existing connected account to transfer funds to.',
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group.',
                nullable: true,
              },
            ],
            moreAttributes: [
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
            title: 'THE CHARGE OBJECT',
            code: '{\n  "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "object": "charge",\n  "amount": 2500,\n  "amount_captured": 2500,\n  "amount_refunded": 0,\n  "application": null,\n  "application_fee": null,\n  "application_fee_amount": null,\n  "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n  "billing_details": {\n    "address": {\n      "city": null,\n      "country": null,\n      "line1": null,\n      "line2": null,\n      "postal_code": null,\n      "state": null\n    },\n    "email": "ava.chen@example.com",\n    "name": "Ava Chen",\n    "phone": null,\n    "tax_id": null\n  },\n  "calculated_statement_descriptor": null,\n  "captured": true,\n  "created": 1716234567,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n  "disputed": false,\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "fraud_details": {},\n  "livemode": false,\n  "metadata": {},\n  "on_behalf_of": null,\n  "outcome": {\n    "advice_code": null,\n    "network_advice_code": null,\n    "network_decline_code": null,\n    "network_status": "approved_by_network",\n    "reason": null,\n    "risk_level": "normal",\n    "risk_score": null,\n    "rule": null,\n    "seller_message": "Payment complete.",\n    "type": "authorized"\n  },\n  "paid": true,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "payment_method_details": {\n    "type": "crypto",\n    "crypto": {\n      "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n      "fingerprint": null,\n      "network": "solana",\n      "token_currency": "usdc",\n      "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n    }\n  },\n  "presentment_details": null,\n  "radar_options": null,\n  "receipt_email": "ava.chen@example.com",\n  "receipt_number": null,\n  "receipt_url": null,\n  "refunded": false,\n  "refunds": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n  },\n  "review": null,\n  "shipping": null,\n  "source_transfer": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "succeeded",\n  "transfer": null,\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a charge',
    description:
      'Creates a charge directly. This is retained for API compatibility; for new integrations, create and confirm a PaymentIntent, which creates the Charge for you.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/create',
    endpoints: [{ method: 'POST', path: '/v1/charges' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Prefer Payment Intents: ',
            text: 'Creating Charges directly is retained for API compatibility. For new integrations, create and confirm a PaymentIntent so wallet authorization and on-chain settlement are handled correctly.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'amount',
                type: 'integer',
                description:
                  'Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.',
                required: true,
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Defaults to <code>usdc</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description:
                  'The ID of an existing customer that will be charged in this request.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string which you can attach to a Charge object. It is displayed in the dashboard alongside the charge.',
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
                name: 'source',
                type: 'string',
                description:
                  'A payment source to be charged, such as a payment method or wallet ID. For new integrations, prefer PaymentIntents with <code>payment_method</code>.',
              },
            ],
            moreAttributes: [
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  "A fee in the smallest currency unit that will be applied to the charge and transferred to the application owner's account. The request must be made on behalf of a connected account.",
              },
              {
                name: 'capture',
                type: 'boolean',
                description:
                  'Whether to immediately capture the charge. Defaults to <code>true</code>. When <code>false</code>, the charge issues an authorization and must be captured later. Uncaptured charges expire after a set number of days (7 by default).',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The connected account ID for which these funds are intended. Use this to set the business of record without triggering an automatic transfer.',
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
                description:
                  "The email address to which this charge's receipt will be sent. The receipt is not sent until the charge is paid. Receipts are not sent for test mode charges.",
              },
              {
                name: 'shipping',
                type: 'object',
                description:
                  'Shipping information for the charge. Helps prevent fraud on charges for physical goods.',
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
                  'Text that appears as the statement descriptor. Limited to 22 characters. Retained for API compatibility; blockchain transfers do not display bank statement descriptors.',
              },
              {
                name: 'statement_descriptor_suffix',
                type: 'string',
                description:
                  'Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.',
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'An optional dictionary including the account to automatically transfer to as part of a destination charge.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.',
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
                    description: 'ID of an existing connected account.',
                    required: true,
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the charge object if the charge succeeded. This call raises an error if something goes wrong, for example an invalid source or insufficient available balance.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/charges' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/charges \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 2500,\n    "currency": "usdc",\n    "source": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n    "customer": "cus_z_NffrFeUfNV2Hib",\n    "description": "Order #4821"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst charge = await zoneless.charges.create({\n  amount: 2500,\n  currency: 'usdc',\n  source: 'pm_z_1NqR2xLkdIwHu7ixWallet9',\n  customer: 'cus_z_NffrFeUfNV2Hib',\n  description: 'Order #4821',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncharge = client.v1.charges.create({\n  "amount": 2500,\n  "currency": "usdc",\n  "source": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$charge = $zoneless->charges->create([\n  'amount' => 2500,\n  'currency' => 'usdc',\n  'source' => 'pm_z_1NqR2xLkdIwHu7ixWallet9',\n  'customer' => 'cus_z_NffrFeUfNV2Hib',\n  'description' => 'Order #4821',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "object": "charge",\n  "amount": 2500,\n  "amount_captured": 2500,\n  "amount_refunded": 0,\n  "application": null,\n  "application_fee": null,\n  "application_fee_amount": null,\n  "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n  "billing_details": {\n    "address": {\n      "city": null,\n      "country": null,\n      "line1": null,\n      "line2": null,\n      "postal_code": null,\n      "state": null\n    },\n    "email": "ava.chen@example.com",\n    "name": "Ava Chen",\n    "phone": null,\n    "tax_id": null\n  },\n  "calculated_statement_descriptor": null,\n  "captured": true,\n  "created": 1716234567,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n  "disputed": false,\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "fraud_details": {},\n  "livemode": false,\n  "metadata": {},\n  "on_behalf_of": null,\n  "outcome": {\n    "advice_code": null,\n    "network_advice_code": null,\n    "network_decline_code": null,\n    "network_status": "approved_by_network",\n    "reason": null,\n    "risk_level": "normal",\n    "risk_score": null,\n    "rule": null,\n    "seller_message": "Payment complete.",\n    "type": "authorized"\n  },\n  "paid": true,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "payment_method_details": {\n    "type": "crypto",\n    "crypto": {\n      "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n      "fingerprint": null,\n      "network": "solana",\n      "token_currency": "usdc",\n      "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n    }\n  },\n  "presentment_details": null,\n  "radar_options": null,\n  "receipt_email": "ava.chen@example.com",\n  "receipt_number": null,\n  "receipt_url": null,\n  "refunded": false,\n  "refunds": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n  },\n  "review": null,\n  "shipping": null,\n  "source_transfer": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "succeeded",\n  "transfer": null,\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a charge',
    description:
      'Updates the specified charge by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/update',
    endpoints: [{ method: 'POST', path: '/v1/charges/:charge' }],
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
                  'The ID of an existing customer that will be associated with this request. This field may only be updated if there is no existing associated customer with this charge.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  'An arbitrary string which you can attach to a charge object. It is displayed in the dashboard alongside the charge.',
                nullable: true,
              },
              {
                name: 'fraud_details',
                type: 'object',
                description:
                  'A set of key-value pairs you can attach to a charge giving information about its riskiness. If you believe a charge is fraudulent, include a <code>user_report</code> key with a value of <code>fraudulent</code>. If you believe a charge is safe, use <code>safe</code>.',
                children: [
                  {
                    name: 'user_report',
                    type: 'enum',
                    description:
                      'Either <code>safe</code> or <code>fraudulent</code>.',
                    required: true,
                    enumValues: ['safe', 'fraudulent'],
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
                name: 'receipt_email',
                type: 'string',
                description:
                  'The email address that the receipt for this charge will be sent to. If this field is updated, a new email receipt is sent to the updated address.',
                nullable: true,
              },
              {
                name: 'shipping',
                type: 'object',
                description:
                  'Shipping information for the charge. Helps prevent fraud on charges for physical goods.',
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
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group. <code>transfer_group</code> may only be provided if it has not already been set.',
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
            text: 'Returns the charge object if the update succeeded. This call raises an error if update parameters are invalid.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/charges/:charge' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "shipping": "express"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst charge = await zoneless.charges.update(\n  'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n  {\n    metadata: {\n      shipping: 'express',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncharge = client.v1.charges.update(\n  "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  {"metadata": {"shipping": "express"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$charge = $zoneless->charges->update(\n  'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',\n  ['metadata' => ['shipping' => 'express']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "object": "charge",\n  "amount": 2500,\n  "amount_captured": 2500,\n  "amount_refunded": 0,\n  "application": null,\n  "application_fee": null,\n  "application_fee_amount": null,\n  "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n  "billing_details": {\n    "address": {\n      "city": null,\n      "country": null,\n      "line1": null,\n      "line2": null,\n      "postal_code": null,\n      "state": null\n    },\n    "email": "ava.chen@example.com",\n    "name": "Ava Chen",\n    "phone": null,\n    "tax_id": null\n  },\n  "calculated_statement_descriptor": null,\n  "captured": true,\n  "created": 1716234567,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n  "disputed": false,\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "fraud_details": {},\n  "livemode": false,\n  "metadata": {},\n  "on_behalf_of": null,\n  "outcome": {\n    "advice_code": null,\n    "network_advice_code": null,\n    "network_decline_code": null,\n    "network_status": "approved_by_network",\n    "reason": null,\n    "risk_level": "normal",\n    "risk_score": null,\n    "rule": null,\n    "seller_message": "Payment complete.",\n    "type": "authorized"\n  },\n  "paid": true,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "payment_method_details": {\n    "type": "crypto",\n    "crypto": {\n      "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n      "fingerprint": null,\n      "network": "solana",\n      "token_currency": "usdc",\n      "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n    }\n  },\n  "presentment_details": null,\n  "radar_options": null,\n  "receipt_email": "ava.chen@example.com",\n  "receipt_number": null,\n  "receipt_url": null,\n  "refunded": false,\n  "refunds": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n  },\n  "review": null,\n  "shipping": null,\n  "source_transfer": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "succeeded",\n  "transfer": null,\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a charge',
    description:
      'Retrieves the details of a charge that has previously been created.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/charges/:charge' }],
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
            text: 'Returns a charge if a valid identifier was provided, and raises an error otherwise.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/charges/:charge' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst charge = await zoneless.charges.retrieve('ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncharge = client.v1.charges.retrieve("ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$charge = $zoneless->charges->retrieve('ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "object": "charge",\n  "amount": 2500,\n  "amount_captured": 2500,\n  "amount_refunded": 0,\n  "application": null,\n  "application_fee": null,\n  "application_fee_amount": null,\n  "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n  "billing_details": {\n    "address": {\n      "city": null,\n      "country": null,\n      "line1": null,\n      "line2": null,\n      "postal_code": null,\n      "state": null\n    },\n    "email": "ava.chen@example.com",\n    "name": "Ava Chen",\n    "phone": null,\n    "tax_id": null\n  },\n  "calculated_statement_descriptor": null,\n  "captured": true,\n  "created": 1716234567,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n  "disputed": false,\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "fraud_details": {},\n  "livemode": false,\n  "metadata": {},\n  "on_behalf_of": null,\n  "outcome": {\n    "advice_code": null,\n    "network_advice_code": null,\n    "network_decline_code": null,\n    "network_status": "approved_by_network",\n    "reason": null,\n    "risk_level": "normal",\n    "risk_score": null,\n    "rule": null,\n    "seller_message": "Payment complete.",\n    "type": "authorized"\n  },\n  "paid": true,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "payment_method_details": {\n    "type": "crypto",\n    "crypto": {\n      "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n      "fingerprint": null,\n      "network": "solana",\n      "token_currency": "usdc",\n      "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n    }\n  },\n  "presentment_details": null,\n  "radar_options": null,\n  "receipt_email": "ava.chen@example.com",\n  "receipt_number": null,\n  "receipt_url": null,\n  "refunded": false,\n  "refunds": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n  },\n  "review": null,\n  "shipping": null,\n  "source_transfer": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "succeeded",\n  "transfer": null,\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all charges',
    description:
      "Returns a list of charges you've previously created. The charges are returned in sorted order, with the most recent charges appearing first.",
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/list',
    endpoints: [{ method: 'GET', path: '/v1/charges' }],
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
                  'Only return charges for the customer specified by this customer ID.',
              },
              {
                name: 'payment_intent',
                type: 'string',
                description:
                  'Only return charges that were created by the PaymentIntent specified by this PaymentIntent ID.',
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'Only return charges for this transfer group, limited to 100.',
              },
            ],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return charges that were created during the given date interval.',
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
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> charges, starting after charge <code>starting_after</code>. Each entry in the array is a separate <code>Charge</code> object. If no more charges are available, the resulting array is empty. If you provide a non-existent customer ID, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/charges' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/charges?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst charges = await zoneless.charges.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncharges = client.v1.charges.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$charges = $zoneless->charges->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/charges",\n  "has_more": false,\n  "data": [\n    {\n      "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n      "object": "charge",\n      "amount": 2500,\n      "amount_captured": 2500,\n      "amount_refunded": 0,\n      "application": null,\n      "application_fee": null,\n      "application_fee_amount": null,\n      "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n      "billing_details": {\n        "address": {\n          "city": null,\n          "country": null,\n          "line1": null,\n          "line2": null,\n          "postal_code": null,\n          "state": null\n        },\n        "email": "ava.chen@example.com",\n        "name": "Ava Chen",\n        "phone": null,\n        "tax_id": null\n      },\n      "calculated_statement_descriptor": null,\n      "captured": true,\n      "created": 1716234567,\n      "currency": "usdc",\n      "customer": "cus_z_NffrFeUfNV2Hib",\n      "description": "Order #4821",\n      "disputed": false,\n      "failure_balance_transaction": null,\n      "failure_code": null,\n      "failure_message": null,\n      "fraud_details": {},\n      "livemode": false,\n      "metadata": {},\n      "on_behalf_of": null,\n      "outcome": {\n        "advice_code": null,\n        "network_advice_code": null,\n        "network_decline_code": null,\n        "network_status": "approved_by_network",\n        "reason": null,\n        "risk_level": "normal",\n        "risk_score": null,\n        "rule": null,\n        "seller_message": "Payment complete.",\n        "type": "authorized"\n      },\n      "paid": true,\n      "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n      "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n      "payment_method_details": {\n        "type": "crypto",\n        "crypto": {\n          "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n          "fingerprint": null,\n          "network": "solana",\n          "token_currency": "usdc",\n          "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n        }\n      },\n      "presentment_details": null,\n      "radar_options": null,\n      "receipt_email": "ava.chen@example.com",\n      "receipt_number": null,\n      "receipt_url": null,\n      "refunded": false,\n      "refunds": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n      },\n      "review": null,\n      "shipping": null,\n      "source_transfer": null,\n      "statement_descriptor": null,\n      "statement_descriptor_suffix": null,\n      "status": "succeeded",\n      "transfer": null,\n      "transfer_data": null,\n      "transfer_group": null,\n      "platform_account": "acct_z_Platform123abc"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'capture',
    title: 'Capture a charge',
    description:
      'Captures the payment of an existing, uncaptured charge that was created with <code>capture</code> set to <code>false</code>. Uncaptured payments expire a set number of days after they are created (7 by default), after which capture attempts fail.',
    stripeDocsUrl: 'https://docs.stripe.com/api/charges/capture',
    endpoints: [{ method: 'POST', path: '/v1/charges/:charge/capture' }],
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
                  'The amount to capture, which must be less than or equal to the original amount.',
              },
              {
                name: 'application_fee_amount',
                type: 'integer',
                description:
                  'An application fee amount to add on to this charge, which must be less than or equal to the capture amount.',
              },
              {
                name: 'receipt_email',
                type: 'string',
                description:
                  "The email address to send this charge's receipt to. This overrides the previously specified email address for this charge, if one was set. Receipts are not sent in test mode.",
              },
              {
                name: 'statement_descriptor',
                type: 'string',
                description:
                  'Text that appears as the statement descriptor. Limited to 22 characters. Retained for API compatibility; blockchain transfers do not display bank statement descriptors.',
              },
              {
                name: 'statement_descriptor_suffix',
                type: 'string',
                description:
                  'Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.',
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  'An optional dictionary including the account to automatically transfer to as part of a destination charge.',
                children: [
                  {
                    name: 'amount',
                    type: 'integer',
                    description:
                      'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.',
                  },
                ],
              },
              {
                name: 'transfer_group',
                type: 'string',
                description:
                  'A string that identifies this transaction as part of a group. <code>transfer_group</code> may only be provided if it has not already been set.',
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
            text: 'Returns the charge object, with an updated <code>captured</code> property (set to <code>true</code>). Capturing a charge succeeds unless the charge is already refunded, expired, captured, or an invalid capture amount is specified, in which case this method raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/charges/:charge/capture' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/capture \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst charge = await zoneless.charges.capture('ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncharge = client.v1.charges.capture("ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$charge = $zoneless->charges->capture('ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a",\n  "object": "charge",\n  "amount": 2500,\n  "amount_captured": 2500,\n  "amount_refunded": 0,\n  "application": null,\n  "application_fee": null,\n  "application_fee_amount": null,\n  "balance_transaction": "txn_z_3NqR2xLkdIwHu7ix2bR9nT4c",\n  "billing_details": {\n    "address": {\n      "city": null,\n      "country": null,\n      "line1": null,\n      "line2": null,\n      "postal_code": null,\n      "state": null\n    },\n    "email": "ava.chen@example.com",\n    "name": "Ava Chen",\n    "phone": null,\n    "tax_id": null\n  },\n  "calculated_statement_descriptor": null,\n  "captured": true,\n  "created": 1716234567,\n  "currency": "usdc",\n  "customer": "cus_z_NffrFeUfNV2Hib",\n  "description": "Order #4821",\n  "disputed": false,\n  "failure_balance_transaction": null,\n  "failure_code": null,\n  "failure_message": null,\n  "fraud_details": {},\n  "livemode": false,\n  "metadata": {},\n  "on_behalf_of": null,\n  "outcome": {\n    "advice_code": null,\n    "network_advice_code": null,\n    "network_decline_code": null,\n    "network_status": "approved_by_network",\n    "reason": null,\n    "risk_level": "normal",\n    "risk_score": null,\n    "rule": null,\n    "seller_message": "Payment complete.",\n    "type": "authorized"\n  },\n  "paid": true,\n  "payment_intent": "pi_z_3NqR2xLkdIwHu7ix1aK8vL3d",\n  "payment_method": "pm_z_1NqR2xLkdIwHu7ixWallet9",\n  "payment_method_details": {\n    "type": "crypto",\n    "crypto": {\n      "buyer_address": "8xK2Nv3FpQ7mR9sT1uVwXyZ4aBcDeFgH",\n      "fingerprint": null,\n      "network": "solana",\n      "token_currency": "usdc",\n      "transaction_hash": "5xK9mNpQ2rStUvWxYzAbCdEfGhIjKlMnOpQr"\n    }\n  },\n  "presentment_details": null,\n  "radar_options": null,\n  "receipt_email": "ava.chen@example.com",\n  "receipt_number": null,\n  "receipt_url": null,\n  "refunded": false,\n  "refunds": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "url": "/v1/charges/ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a/refunds"\n  },\n  "review": null,\n  "shipping": null,\n  "source_transfer": null,\n  "statement_descriptor": null,\n  "statement_descriptor_suffix": null,\n  "status": "succeeded",\n  "transfer": null,\n  "transfer_data": null,\n  "transfer_group": null,\n  "platform_account": "acct_z_Platform123abc"\n}',
          },
        ],
      },
    ],
  },
];
