// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const SUBSCRIPTIONS_SUBSECTION: DocSubSection = {
  id: 'subscriptions',
  title: 'Subscriptions',
  children: [
    { id: 'object', title: 'The Subscription object' },
    { id: 'create', title: 'Create a subscription' },
    { id: 'update', title: 'Update a subscription' },
    { id: 'retrieve', title: 'Retrieve a subscription' },
    { id: 'list', title: 'List all subscriptions' },
    { id: 'cancel', title: 'Cancel a subscription' },
    { id: 'migrate', title: 'Migrate a subscription' },
    { id: 'resume', title: 'Resume a subscription' },
  ],
};

export const SUBSCRIPTIONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Subscription object',
    description:
      'Subscriptions allow you to charge a customer on a recurring basis in USDC.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/subscriptions',
        pageId: 'create',
        title: 'Create a subscription',
      },
      {
        method: 'POST',
        path: '/v1/subscriptions/:subscription_exposed_id',
        pageId: 'update',
        title: 'Update a subscription',
      },
      {
        method: 'GET',
        path: '/v1/subscriptions/:subscription_exposed_id',
        pageId: 'retrieve',
        title: 'Retrieve a subscription',
      },
      {
        method: 'GET',
        path: '/v1/subscriptions',
        pageId: 'list',
        title: 'List all subscriptions',
      },
      {
        method: 'DELETE',
        path: '/v1/subscriptions/:subscription_exposed_id',
        pageId: 'cancel',
        title: 'Cancel a subscription',
      },
      {
        method: 'POST',
        path: '/v1/subscriptions/:subscription/migrate',
        pageId: 'migrate',
        title: 'Migrate a subscription',
      },
      {
        method: 'POST',
        path: '/v1/subscriptions/:subscription/resume',
        pageId: 'resume',
        title: 'Resume a subscription',
      },
    ],
    events: [
      {
        name: 'customer.subscription.created',
        type: 'event',
        description:
          'Occurs whenever a customer is signed up for a new subscription.',
      },
      {
        name: 'customer.subscription.deleted',
        type: 'event',
        description: "Occurs whenever a customer's subscription ends.",
      },
      {
        name: 'customer.subscription.paused',
        type: 'event',
        description:
          "Occurs whenever a subscription's status becomes <code>paused</code> when a trial ends without a payment method.",
      },
      {
        name: 'customer.subscription.pending_update_applied',
        type: 'event',
        description:
          'Occurs whenever a pending update is applied to a subscription after the latest invoice is paid.',
      },
      {
        name: 'customer.subscription.pending_update_expired',
        type: 'event',
        description:
          'Occurs whenever a pending update expires before it can be applied.',
      },
      {
        name: 'customer.subscription.resumed',
        type: 'event',
        description:
          'Occurs whenever a paused subscription is resumed and becomes <code>active</code> again.',
      },
      {
        name: 'customer.subscription.trial_will_end',
        type: 'event',
        description:
          "Occurs three days before a subscription's trial period is scheduled to end, if the subscription has a trial period.",
      },
      {
        name: 'customer.subscription.updated',
        type: 'event',
        description:
          'Occurs whenever a subscription changes (for example, switching from one price to another, or changing the status from trial to active).',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Processing renewals: ',
            text: 'Creating a subscription does not collect future cycle invoices on its own. Call <a href="/billing/run_for_platform">run billing for your platform</a> on a schedule, or enable the in-process billing monitor, to invoice and collect due subscriptions in USDC.',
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
                  'Unique identifier for the object. Zoneless subscription IDs are prefixed with <code>sub_z_</code>.',
              },
              {
                name: 'customer',
                type: 'string',
                description: 'ID of the customer who owns the subscription.',
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  "For <code>collection_method=charge_automatically</code>, a subscription moves into <code>incomplete</code> if the initial USDC wallet payment fails. Once the first invoice is paid, the subscription becomes <code>active</code>. If the first invoice isn't paid within 23 hours, the subscription transitions to <code>incomplete_expired</code>. A subscription in a trial period is <code>trialing</code> and moves to <code>active</code> when the trial ends. A subscription can only enter <code>paused</code> when a trial ends without a payment method. If collection is automatic, the subscription becomes <code>past_due</code> when payment is required but the customer's wallet payment can't be completed; after retries are exhausted it becomes <code>canceled</code> or <code>unpaid</code> depending on your settings.",
                enumValues: [
                  {
                    value: 'incomplete',
                    description: "Initial payment hasn't succeeded yet.",
                  },
                  {
                    value: 'incomplete_expired',
                    description:
                      "Initial invoice wasn't paid within 23 hours. Terminal status.",
                  },
                  {
                    value: 'trialing',
                    description: 'Currently in a trial period.',
                  },
                  {
                    value: 'active',
                    description: 'In good standing and generating invoices.',
                  },
                  {
                    value: 'past_due',
                    description:
                      "Payment is required but hasn't succeeded yet.",
                  },
                  {
                    value: 'canceled',
                    description: 'Canceled and no longer generating invoices.',
                  },
                  {
                    value: 'unpaid',
                    description:
                      'Payment retries exhausted; invoices may remain open.',
                  },
                  {
                    value: 'paused',
                    description:
                      'Trial ended without a payment method; no invoices are generated until resumed.',
                  },
                ],
              },
              {
                name: 'items',
                type: 'object',
                description:
                  'List of subscription items, each with an attached price.',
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
                      'See the <a href="/subscriptionitems/object">Subscription Item object</a>.',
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
                name: 'latest_invoice',
                type: 'string',
                description:
                  'The most recent invoice this subscription has generated over its lifecycle (for example, when it cycles or is updated).',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Three-letter ISO currency code, in lowercase. Always <code>usdc</code> for Zoneless.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Uses <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  "Either <code>charge_automatically</code> or <code>send_invoice</code>. When charging automatically, Zoneless attempts to pay this subscription at the end of the cycle using the customer's default payment method (typically a crypto wallet). When sending an invoice, Zoneless emails your customer an invoice with payment instructions and marks the subscription as active.",
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'cancel_at_period_end',
                type: 'boolean',
                description:
                  'Whether this subscription will (if status=active) or did (if status=canceled) cancel at the end of the current billing period.',
              },
              {
                name: 'billing_cycle_anchor',
                type: 'timestamp',
                description:
                  'The reference point that aligns future billing cycle dates. It sets the day of week for week intervals, the day of month for month and year intervals, and the month of year for year intervals. The timestamp is in UTC format.',
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over <code>default_source</code>.',
                nullable: true,
              },
              {
                name: 'trial_end',
                type: 'timestamp',
                description:
                  'If the subscription has a trial, the end of that trial.',
                nullable: true,
              },
              {
                name: 'trial_start',
                type: 'timestamp',
                description:
                  'If the subscription has a trial, the beginning of that trial.',
                nullable: true,
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "The subscription's description, meant to be displayable to the customer. Maximum length is 500 characters.",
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
                name: 'application',
                type: 'string',
                description:
                  'ID of the Connect Application that created the subscription.',
                nullable: true,
              },
              {
                name: 'application_fee_percent',
                type: 'float',
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total transferred to the application owner's account.",
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description: 'Automatic tax settings for this subscription.',
                children: [
                  {
                    name: 'disabled_reason',
                    type: 'enum',
                    description:
                      'If Zoneless disabled automatic tax, this enum describes why.',
                    nullable: true,
                  },
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Whether Zoneless automatically computes tax on this subscription.',
                  },
                  {
                    name: 'liability',
                    type: 'object',
                    description:
                      "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account.",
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
                ],
              },
              {
                name: 'billing_cycle_anchor_config',
                type: 'object',
                description:
                  'The fixed values used to calculate the billing_cycle_anchor.',
                nullable: true,
                children: [
                  {
                    name: 'day_of_month',
                    type: 'integer',
                    description:
                      'The day of the month of the billing_cycle_anchor.',
                  },
                  {
                    name: 'hour',
                    type: 'integer',
                    description:
                      'The hour of the day of the billing_cycle_anchor.',
                    nullable: true,
                  },
                  {
                    name: 'minute',
                    type: 'integer',
                    description:
                      'The minute of the hour of the billing_cycle_anchor.',
                    nullable: true,
                  },
                  {
                    name: 'month',
                    type: 'integer',
                    description:
                      'The month to start full cycle billing periods.',
                    nullable: true,
                  },
                  {
                    name: 'second',
                    type: 'integer',
                    description:
                      'The second of the minute of the billing_cycle_anchor.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'billing_mode',
                type: 'object',
                description:
                  'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
                children: [
                  {
                    name: 'flexible',
                    type: 'object',
                    description:
                      'Configure behavior for flexible billing mode.',
                    nullable: true,
                    children: [
                      {
                        name: 'proration_discounts',
                        type: 'enum',
                        description:
                          'Controls how invoices and invoice items display proration amounts and discount amounts.',
                        enumValues: [
                          {
                            value: 'included',
                            description:
                              'Amounts are net of discounts, and discount amounts are zero.',
                          },
                          {
                            value: 'itemized',
                            description:
                              'Amounts are gross of discounts, and discount amounts are accurate.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
                    enumValues: [
                      {
                        value: 'classic',
                        description:
                          'Calculations for subscriptions and invoices are based on legacy defaults.',
                      },
                      {
                        value: 'flexible',
                        description:
                          'Supports more flexible calculation and orchestration options for subscriptions and invoices.',
                      },
                    ],
                  },
                  {
                    name: 'updated_at',
                    type: 'timestamp',
                    description:
                      'Details on when the current billing_mode was adopted.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'billing_schedules',
                type: 'array of objects',
                description: 'Billing schedules for this subscription.',
                children: [
                  {
                    name: 'applies_to',
                    type: 'array of objects',
                    description:
                      'Specifies which subscription items the billing schedule applies to.',
                    nullable: true,
                    children: [
                      {
                        name: 'price',
                        type: 'string',
                        description:
                          'The billing schedule applies to the subscription item with the given price ID.',
                        nullable: true,
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'Controls which subscription items the billing schedule applies to.',
                      },
                    ],
                  },
                  {
                    name: 'bill_until',
                    type: 'object',
                    description: 'Specifies the end of the billing period.',
                    children: [
                      {
                        name: 'computed_timestamp',
                        type: 'timestamp',
                        description:
                          'The timestamp the billing schedule will apply until.',
                      },
                      {
                        name: 'duration',
                        type: 'object',
                        description: 'Specifies the billing period duration.',
                        nullable: true,
                        children: [
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'Specifies billing duration. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
                            enumValues: [
                              {
                                value: 'hour',
                                description:
                                  '<strong>Zoneless extension:</strong> Billed every hour.',
                              },
                              { value: 'day', description: 'Billed daily.' },
                              { value: 'week', description: 'Billed weekly.' },
                              {
                                value: 'month',
                                description: 'Billed monthly.',
                              },
                              { value: 'year', description: 'Billed yearly.' },
                            ],
                          },
                          {
                            name: 'interval_count',
                            type: 'integer',
                            description:
                              'The multiplier applied to the interval.',
                            nullable: true,
                          },
                        ],
                      },
                      {
                        name: 'timestamp',
                        type: 'timestamp',
                        description:
                          'If specified, the billing schedule applies until this timestamp.',
                        nullable: true,
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'Describes how the billing schedule determines the end date.',
                        enumValues: ['duration', 'timestamp'],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description: 'Unique identifier for the billing schedule.',
                  },
                ],
              },
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice is sent, and the subscription advanced to a new billing period.',
                nullable: true,
                children: [
                  {
                    name: 'amount_gte',
                    type: 'integer',
                    description:
                      'Monetary threshold that triggers the subscription to create an invoice.',
                    nullable: true,
                  },
                  {
                    name: 'reset_billing_cycle_anchor',
                    type: 'boolean',
                    description:
                      'Indicates if the <code>billing_cycle_anchor</code> should be reset when a threshold is reached.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'cancel_at',
                type: 'timestamp',
                description:
                  'A date in the future at which the subscription will automatically get canceled.',
                nullable: true,
              },
              {
                name: 'canceled_at',
                type: 'timestamp',
                description:
                  'If the subscription has been canceled, the date of that cancellation. If the subscription was canceled with <code>cancel_at_period_end</code>, <code>canceled_at</code> reflects the time of the most recent update request, not the end of the subscription period.',
                nullable: true,
              },
              {
                name: 'cancellation_details',
                type: 'object',
                description:
                  'Details about why this subscription was cancelled.',
                nullable: true,
                children: [
                  {
                    name: 'comment',
                    type: 'string',
                    description:
                      'Additional comments about why the user canceled the subscription, if the subscription was canceled explicitly by the user.',
                    nullable: true,
                  },
                  {
                    name: 'feedback',
                    type: 'enum',
                    description:
                      'The customer submitted reason for why they canceled, if the subscription was canceled explicitly by the user.',
                    nullable: true,
                    enumValues: [
                      {
                        value: 'customer_service',
                        description: 'Customer service was less than expected.',
                      },
                      {
                        value: 'low_quality',
                        description: 'Quality was less than expected.',
                      },
                      {
                        value: 'missing_features',
                        description: 'Some features are missing.',
                      },
                      { value: 'other', description: 'Other reason.' },
                      {
                        value: 'switched_service',
                        description: 'Switching to a different service.',
                      },
                      {
                        value: 'too_complex',
                        description: 'Ease of use was less than expected.',
                      },
                      {
                        value: 'too_expensive',
                        description: "It's too expensive.",
                      },
                      {
                        value: 'unused',
                        description: "Doesn't use the service enough.",
                      },
                    ],
                  },
                  {
                    name: 'reason',
                    type: 'enum',
                    description: 'Why this subscription was canceled.',
                    nullable: true,
                    enumValues: [
                      {
                        value: 'canceled_by_retention_policy',
                        description:
                          'Canceled because a retention policy automatically expires subscriptions with <code>livemode: false</code>.',
                      },
                      {
                        value: 'cancellation_requested',
                        description:
                          'Canceled explicitly through the API or Dashboard.',
                      },
                      {
                        value: 'payment_disputed',
                        description:
                          'Canceled automatically after a dispute was opened.',
                      },
                      {
                        value: 'payment_failed',
                        description:
                          'Canceled automatically after payment failure.',
                      },
                    ],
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
                name: 'customer_account',
                type: 'string',
                description:
                  'ID of the account representing the customer who owns the subscription.',
                nullable: true,
              },
              {
                name: 'days_until_due',
                type: 'integer',
                description:
                  'Number of days a customer has to pay invoices generated by this subscription. This value is <code>null</code> for subscriptions where <code>collection_method=charge_automatically</code>.',
                nullable: true,
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If <code>default_payment_method</code> is also set, it takes precedence.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of objects',
                description:
                  "The tax rates that apply to any subscription item that doesn't have <code>tax_rates</code> set.",
                nullable: true,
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
                  'The discounts applied to the subscription. Subscription item discounts are applied before subscription discounts.',
              },
              {
                name: 'ended_at',
                type: 'timestamp',
                description:
                  'If the subscription has ended, the date the subscription ended.',
                nullable: true,
              },
              {
                name: 'invoice_settings',
                type: 'object',
                description:
                  'All invoices are billed using the specified settings.',
                children: [
                  {
                    name: 'account_tax_ids',
                    type: 'array of strings',
                    description:
                      'The account tax IDs associated with the subscription. Set on invoices generated by the subscription.',
                    nullable: true,
                  },
                  {
                    name: 'custom_fields',
                    type: 'array of objects',
                    description:
                      'A list of up to 4 custom fields to be displayed on the invoice.',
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
                      'An arbitrary string attached to the object. Often useful for displaying to users.',
                    nullable: true,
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
                name: 'livemode',
                type: 'boolean',
                description:
                  'If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.',
              },
              {
                name: 'managed_payments',
                type: 'object',
                description:
                  'Settings for Managed Payments for this subscription and resulting invoices and payment intents.',
                nullable: true,
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Whether Managed Payments is enabled for this subscription.',
                  },
                ],
              },
              {
                name: 'next_pending_invoice_item_invoice',
                type: 'timestamp',
                description:
                  'Specifies the approximate timestamp on which any pending invoice items are billed according to the schedule provided at <code>pending_invoice_item_interval</code>.',
                nullable: true,
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  'The account (if any) the charge was made on behalf of for charges associated with this subscription.',
                nullable: true,
                tooltip: {
                  label: 'Expandable',
                  content:
                    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                },
              },
              {
                name: 'pause_collection',
                type: 'object',
                description:
                  "If specified, payment collection for this subscription is paused. The subscription status is unchanged and isn't updated to <code>paused</code>.",
                nullable: true,
                children: [
                  {
                    name: 'behavior',
                    type: 'enum',
                    description:
                      'The payment collection behavior for this subscription while paused.',
                    enumValues: [
                      {
                        value: 'keep_as_draft',
                        description:
                          'Keep all invoices as draft while collection is paused.',
                      },
                      {
                        value: 'mark_uncollectible',
                        description:
                          'Mark all invoices as uncollectible while collection is paused.',
                      },
                      {
                        value: 'void',
                        description:
                          'Void all invoices while collection is paused.',
                      },
                    ],
                  },
                  {
                    name: 'resumes_at',
                    type: 'timestamp',
                    description:
                      'The time after which the subscription resumes collecting payments.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Payment settings passed on to invoices created by the subscription.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Stripe also exposes <code>payment_method_options</code> for dozens of region-specific fiat rails (ACH, iDEAL, Konbini, and so on). Zoneless only supports <code>crypto</code> since every payment settles in USDC.',
                children: [
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration passed to invoices created by the subscription.',
                    nullable: true,
                  },
                  {
                    name: 'payment_method_types',
                    type: 'array of strings',
                    description:
                      'The list of payment method types to provide to every invoice created by the subscription.',
                    nullable: true,
                    enumNote:
                      '<strong>Difference from Stripe:</strong> Zoneless only supports <code>crypto</code>. Card and other fiat payment method types are not available.',
                  },
                  {
                    name: 'save_default_payment_method',
                    type: 'enum',
                    description:
                      'Configure whether Zoneless updates <code>subscription.default_payment_method</code> when payment succeeds. Defaults to <code>off</code>.',
                    nullable: true,
                    enumValues: [
                      {
                        value: 'off',
                        description:
                          'Zoneless never sets <code>subscription.default_payment_method</code>.',
                      },
                      {
                        value: 'on_subscription',
                        description:
                          'Zoneless sets <code>subscription.default_payment_method</code> when a subscription payment succeeds.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'pending_invoice_item_interval',
                type: 'object',
                description:
                  'Specifies an interval for how often to bill for any pending invoice items.',
                nullable: true,
                children: [
                  {
                    name: 'interval',
                    type: 'enum',
                    description:
                      'Specifies invoicing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
                    enumValues: [
                      {
                        value: 'hour',
                        description:
                          '<strong>Zoneless extension:</strong> Billed every hour.',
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
                      'The number of intervals between invoices. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).',
                  },
                ],
              },
              {
                name: 'pending_setup_intent',
                type: 'string',
                description:
                  "You can use this SetupIntent to collect user authentication when creating a subscription without immediate payment, or when updating a subscription's payment method.",
                nullable: true,
              },
              {
                name: 'pending_update',
                type: 'object',
                description:
                  'If specified, pending updates that will be applied to the subscription once the latest_invoice has been paid.',
                nullable: true,
                children: [
                  {
                    name: 'billing_cycle_anchor',
                    type: 'timestamp',
                    description:
                      'If the update is applied, determines the date of the first full invoice, and for plans with month or year intervals, the day of the month for subsequent invoices.',
                    nullable: true,
                  },
                  {
                    name: 'discount',
                    type: 'object',
                    description:
                      'The pending subscription-level discount that will be applied when the pending update is applied.',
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
                    name: 'discounts',
                    type: 'array of strings',
                    description:
                      'The discounts that will be applied to the subscription when the pending update is applied.',
                    nullable: true,
                  },
                  {
                    name: 'expires_at',
                    type: 'timestamp',
                    description:
                      'The point after which the changes reflected by this update are discarded and no longer applied.',
                  },
                  {
                    name: 'metadata',
                    type: 'object',
                    description:
                      'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                    nullable: true,
                  },
                  {
                    name: 'subscription_items',
                    type: 'array of objects',
                    description:
                      'List of subscription items that will be set if the update is applied.',
                    nullable: true,
                    enumNote:
                      'See the <a href="/subscriptionitems/object">Subscription Item object</a>.',
                  },
                  {
                    name: 'trial_end',
                    type: 'timestamp',
                    description:
                      'Unix timestamp representing the end of the trial period the customer gets before being charged for the first time, if the update is applied.',
                    nullable: true,
                  },
                  {
                    name: 'trial_from_plan',
                    type: 'boolean',
                    description:
                      "Indicates if a plan's trial period should be applied to the subscription.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'presentment_details',
                type: 'object',
                description:
                  'A hash containing information about the currency presented to the customer.',
                nullable: true,
                children: [
                  {
                    name: 'presentment_currency',
                    type: 'string',
                    description: 'Currency used for customer payments.',
                  },
                ],
              },
              {
                name: 'schedule',
                type: 'string',
                description: 'The schedule attached to the subscription.',
                nullable: true,
              },
              {
                name: 'start_date',
                type: 'timestamp',
                description:
                  'Date when the subscription was first created. The date might differ from the created date due to backdating.',
              },
              {
                name: 'test_clock',
                type: 'string',
                description:
                  'ID of the test clock this subscription belongs to.',
                nullable: true,
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  "The account (if any) the subscription's payments are attributed to for tax reporting, and where funds from each payment are transferred to for each of the subscription's invoices.",
                nullable: true,
                children: [
                  {
                    name: 'amount_percent',
                    type: 'float',
                    description:
                      'A non-negative decimal between 0 and 100, with at most two decimal places. By default, the entire amount is transferred to the destination.',
                    nullable: true,
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The account where funds from the payment are transferred to upon payment success.',
                    tooltip: {
                      label: 'Expandable',
                      content:
                        'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
                    },
                  },
                ],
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
                      "Defines how the subscription should behave when the user's trial ends.",
                    children: [
                      {
                        name: 'missing_payment_method',
                        type: 'enum',
                        description:
                          "Indicates how the subscription should change when the trial ends if the user didn't provide a payment method.",
                        enumValues: [
                          {
                            value: 'cancel',
                            description:
                              "Cancel the subscription if a payment method isn't attached when the trial ends.",
                          },
                          {
                            value: 'create_invoice',
                            description:
                              "Create an invoice when the trial ends, even if the user didn't set up a payment method.",
                          },
                          {
                            value: 'pause',
                            description:
                              "Pause the subscription if a payment method isn't attached when the trial ends.",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this resource.',
              },
              {
                name: 'subscription_delegation_pda',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Solana subscriptions program delegation PDA for this subscription. Set when the customer completes hosted checkout subscribe.',
                nullable: true,
              },
              {
                name: 'billing_lock_until',
                type: 'timestamp',
                description:
                  '<strong>Zoneless extension:</strong> Unix timestamp until which this subscription is claimed by a billing runner. Used to prevent duplicate cycle invoices across multiple API instances.',
                nullable: true,
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE SUBSCRIPTION OBJECT',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a subscription',
    description:
      'Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. With <code>collection_method=charge_automatically</code>, the first invoice is finalized as part of the request, and <code>payment_behavior</code> controls what happens if that initial payment fails.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/create',
    endpoints: [{ method: 'POST', path: '/v1/subscriptions' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'items',
                type: 'array of objects',
                description:
                  'A list of up to 20 subscription items, each with an attached price.',
                required: true,
                children: [
                  {
                    name: 'billing_thresholds',
                    type: 'object',
                    description:
                      'Define thresholds at which an invoice is sent for this item.',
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
                      'The coupons, promotion codes, or existing discounts to apply to this item. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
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
                      'Data used to generate a new Price object inline for this item.',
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
                    name: 'quantity',
                    type: 'integer',
                    description: 'Quantity for this item.',
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings',
                    description:
                      "A list of tax rate IDs that apply to this item. Overrides the subscription's <code>default_tax_rates</code>.",
                  },
                ],
              },
              {
                name: 'customer',
                type: 'string',
                description: 'The ID of the customer to subscribe.',
                required: true,
                requiredText: 'Required unless customer_account is provided',
              },
              {
                name: 'customer_account',
                type: 'string',
                description:
                  'The ID of the account representing the customer to subscribe.',
                required: true,
                requiredText: 'Required unless customer is provided',
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'Either <code>charge_automatically</code>, or <code>send_invoice</code>. When charging automatically, the subscription is paid at the end of the cycle using the default payment method attached to the customer. When sending an invoice, the customer is emailed an invoice with payment instructions and the subscription is marked as active. Defaults to <code>charge_automatically</code>.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over <code>default_source</code>.',
                nullable: true,
              },
              {
                name: 'description',
                type: 'string',
                description:
                  "The subscription's description, meant to be displayable to the customer. Maximum length is 500 characters.",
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
                name: 'payment_behavior',
                type: 'enum',
                description:
                  'Only applies when <code>collection_method</code> is <code>charge_automatically</code>. Controls how to handle the initial payment. <code>allow_incomplete</code> creates the subscription in <code>incomplete</code> status if the first payment fails. <code>default_incomplete</code> creates it in <code>incomplete</code> status if the first payment requires action or fails. <code>error_if_incomplete</code> returns an HTTP 402 error if the first payment fails.',
                enumValues: [
                  'allow_incomplete',
                  'default_incomplete',
                  'error_if_incomplete',
                ],
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when <code>billing_cycle_anchor</code> is set or when the subscription start date is backdated. Defaults to <code>create_prorations</code>.',
                enumValues: ['create_prorations', 'none'],
              },
              {
                name: 'trial_end',
                type: 'integer | string',
                description:
                  'Unix timestamp representing the end of the trial period the customer gets before being charged for the first time. Can also be the string <code>now</code> to end the trial immediately. Mutually exclusive with <code>trial_from_plan=true</code>.',
              },
              {
                name: 'trial_period_days',
                type: 'integer',
                description:
                  'Integer representing the number of trial period days before the customer is charged for the first time. Mutually exclusive with <code>trial_end</code>.',
              },
            ],
            moreAttributes: [
              {
                name: 'add_invoice_items',
                type: 'array of objects',
                description:
                  'A list of up to 20 prices and quantities that will generate invoice items appended to the next invoice for this subscription.',
                children: [
                  {
                    name: 'discountable',
                    type: 'boolean',
                    description:
                      'Controls whether discounts apply to this invoice item.',
                  },
                  {
                    name: 'discounts',
                    type: 'array of objects',
                    description:
                      'The coupons, promotion codes, or existing discounts to apply. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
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
                      'The period associated with this invoice item.',
                    children: [
                      {
                        name: 'end',
                        type: 'object',
                        description: 'End of the invoice item period.',
                        required: true,
                        children: [
                          {
                            name: 'timestamp',
                            type: 'integer',
                            description:
                              'A Unix timestamp for the end of the invoice item period. Required when <code>type</code> is <code>timestamp</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'How the end of the invoice item period is calculated.',
                            required: true,
                            enumValues: ['min_item_period_end', 'timestamp'],
                          },
                        ],
                      },
                      {
                        name: 'start',
                        type: 'object',
                        description: 'Start of the invoice item period.',
                        required: true,
                        children: [
                          {
                            name: 'timestamp',
                            type: 'integer',
                            description:
                              'A Unix timestamp for the start of the invoice item period. Required when <code>type</code> is <code>timestamp</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'How the start of the invoice item period is calculated.',
                            required: true,
                            enumValues: [
                              'max_item_period_start',
                              'now',
                              'timestamp',
                            ],
                          },
                        ],
                      },
                    ],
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
                      'Data used to generate a one-off Price object inline. Unlike subscription item <code>price_data</code>, <code>recurring</code> is not used.',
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
                          'The ID of the product this price is associated with.',
                        required: true,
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
                          'A non-zero integer in the smallest currency unit (cents for USDC) representing how much to charge. May be negative to credit the customer.',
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
                    description: 'Quantity for this item.',
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings',
                    description:
                      'The tax rates that apply to this invoice item.',
                  },
                ],
              },
              {
                name: 'application_fee_percent',
                type: 'float',
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account.",
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description: 'Automatic tax settings for this subscription.',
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
                name: 'backdate_start_date',
                type: 'integer',
                description:
                  "A past timestamp to backdate the subscription's start date to. If set, the first invoice reflects a prorated amount between the backdate and now. Can be combined with a trial period.",
              },
              {
                name: 'billing_cycle_anchor',
                type: 'integer',
                description:
                  "A future timestamp to anchor the subscription's billing cycle. Mutually exclusive with <code>billing_cycle_anchor_config</code>.",
              },
              {
                name: 'billing_cycle_anchor_config',
                type: 'object',
                description:
                  'Mutually exclusive with <code>billing_cycle_anchor</code>. Only valid with monthly and yearly price intervals. When provided, the billing cycle anchor is set to the next occurrence of the day of month at the hour, minute, and second UTC.',
                children: [
                  {
                    name: 'day_of_month',
                    type: 'integer',
                    description:
                      'The day of the month of the <code>billing_cycle_anchor</code> (1–31).',
                    required: true,
                  },
                  {
                    name: 'hour',
                    type: 'integer',
                    description:
                      'The hour of the day of the <code>billing_cycle_anchor</code> (0–23).',
                  },
                  {
                    name: 'minute',
                    type: 'integer',
                    description:
                      'The minute of the hour of the <code>billing_cycle_anchor</code> (0–59).',
                  },
                  {
                    name: 'month',
                    type: 'integer',
                    description:
                      'The month to start full cycle billing periods (1–12).',
                  },
                  {
                    name: 'second',
                    type: 'integer',
                    description:
                      'The second of the minute of the <code>billing_cycle_anchor</code> (0–59).',
                  },
                ],
              },
              {
                name: 'billing_mode',
                type: 'object',
                description:
                  'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
                children: [
                  {
                    name: 'flexible',
                    type: 'object',
                    description:
                      'Configure behavior for flexible billing mode.',
                    children: [
                      {
                        name: 'proration_discounts',
                        type: 'enum',
                        description:
                          'Controls how invoices and invoice items display proration amounts and discount amounts. With <code>included</code>, amounts are net of discounts and discount amounts are zero. With <code>itemized</code>, amounts are gross of discounts and discount amounts are accurate.',
                        enumValues: ['included', 'itemized'],
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description:
                      'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
                    required: true,
                    enumValues: ['classic', 'flexible'],
                  },
                ],
              },
              {
                name: 'billing_schedules',
                type: 'array of objects',
                description:
                  'Sets the billing schedules for the subscription. Each schedule requires <code>bill_until</code>.',
                children: [
                  {
                    name: 'applies_to',
                    type: 'array of objects',
                    description:
                      'Which subscription items this schedule applies to. When omitted, applies to all items.',
                    children: [
                      {
                        name: 'price',
                        type: 'string',
                        description:
                          'The price ID of the subscription item this schedule applies to.',
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'Controls which subscription items the billing schedule applies to.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'bill_until',
                    type: 'object',
                    description: 'Specifies when this billing schedule ends.',
                    required: true,
                    children: [
                      {
                        name: 'duration',
                        type: 'object',
                        description:
                          'Required when <code>type</code> is <code>duration</code>.',
                        children: [
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'Specifies billing duration. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                              'The multiplier applied to the interval.',
                          },
                        ],
                      },
                      {
                        name: 'timestamp',
                        type: 'integer',
                        description:
                          'Required when <code>type</code> is <code>timestamp</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'How the end date is determined: after a relative <code>duration</code>, or at an absolute <code>timestamp</code>.',
                        required: true,
                        enumValues: ['duration', 'timestamp'],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description:
                      'Unique identifier for the billing schedule. Up to 200 characters.',
                  },
                ],
              },
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice is sent, and the subscription advanced to a new billing period.',
                children: [
                  {
                    name: 'amount_gte',
                    type: 'integer',
                    description:
                      'Monetary threshold that triggers the subscription to create an invoice.',
                  },
                  {
                    name: 'reset_billing_cycle_anchor',
                    type: 'boolean',
                    description:
                      'Indicates if the <code>billing_cycle_anchor</code> should be reset when a threshold is reached.',
                  },
                ],
              },
              {
                name: 'cancel_at',
                type: 'object',
                description:
                  'A timestamp at which the subscription should cancel, or one of the special values <code>max_billed_until</code>, <code>max_period_end</code> or <code>min_period_end</code>.',
                nullable: true,
              },
              {
                name: 'cancel_at_period_end',
                type: 'boolean',
                description:
                  'Whether this subscription should cancel at the end of the current period.',
              },
              {
                name: 'currency',
                type: 'string',
                description:
                  'Currency code, in lowercase. Use <code>usdc</code>.',
              },
              {
                name: 'days_until_due',
                type: 'integer',
                description:
                  'Number of days a customer has to pay invoices generated by this subscription. Only valid for subscriptions where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of strings',
                description:
                  'The tax rates that will apply to any subscription item that does not have <code>tax_rates</code> set.',
              },
              {
                name: 'discounts',
                type: 'array of objects',
                description:
                  'The coupons, promotion codes, or existing discounts to apply to this subscription. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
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
                name: 'invoice_settings',
                type: 'object',
                description:
                  'All invoices will be billed using the specified settings.',
                children: [
                  {
                    name: 'account_tax_ids',
                    type: 'array of strings',
                    description:
                      'The account tax IDs associated with the subscription. Set on invoices generated by the subscription.',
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
                        description: 'The name of the custom field.',
                        required: true,
                      },
                      {
                        name: 'value',
                        type: 'string',
                        description: 'The value of the custom field.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to invoices created by this subscription.',
                  },
                  {
                    name: 'footer',
                    type: 'string',
                    description: 'Footer to be displayed on the invoice.',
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
                ],
              },
              {
                name: 'off_session',
                type: 'boolean',
                description:
                  'Indicates if a customer is on or off-session while an invoice payment is attempted.',
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  "The account on behalf of which to charge, for each of the subscription's invoices.",
                nullable: true,
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Payment settings to pass to invoices created by the subscription.',
                children: [
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration passed to invoices created by the subscription.',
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
                      'The list of payment method types to provide to every invoice created by the subscription.',
                  },
                  {
                    name: 'save_default_payment_method',
                    type: 'enum',
                    description:
                      'Configure whether <code>subscription.default_payment_method</code> is updated when payment succeeds. Defaults to <code>off</code>.',
                    enumValues: [
                      {
                        value: 'off',
                        description:
                          '<code>subscription.default_payment_method</code> is never set.',
                      },
                      {
                        value: 'on_subscription',
                        description:
                          '<code>subscription.default_payment_method</code> is set when a subscription payment succeeds.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'pending_invoice_item_interval',
                type: 'object',
                description:
                  'Specifies an interval for how often to bill for any pending invoice items.',
                nullable: true,
                children: [
                  {
                    name: 'interval',
                    type: 'enum',
                    description:
                      'Specifies invoicing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                    description: 'The number of intervals between invoices.',
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  "If specified, the funds from the subscription's invoices will be transferred to the destination account.",
                children: [
                  {
                    name: 'amount_percent',
                    type: 'float',
                    description:
                      'A non-negative decimal between 0 and 100, with at most two decimal places. By default, the entire amount is transferred to the destination.',
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The account where funds from the payment are transferred upon payment success.',
                    required: true,
                  },
                ],
              },
              {
                name: 'trial_from_plan',
                type: 'boolean',
                description:
                  "Indicates if a plan's <code>trial_period_days</code> should be applied to the subscription. Setting <code>trial_end</code> per subscription is preferred, and this defaults to <code>false</code>. Setting this flag to <code>true</code> together with <code>trial_end</code> is not allowed.",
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
                      "Defines how the subscription should behave when the user's trial ends.",
                    required: true,
                    children: [
                      {
                        name: 'missing_payment_method',
                        type: 'enum',
                        description:
                          "Indicates how the subscription should change when the trial ends if the user didn't provide a payment method.",
                        enumValues: [
                          {
                            value: 'cancel',
                            description:
                              "Cancel the subscription if a payment method isn't attached when the trial ends.",
                          },
                          {
                            value: 'create_invoice',
                            description:
                              "Create an invoice when the trial ends, even if the user didn't set up a payment method.",
                          },
                          {
                            value: 'pause',
                            description:
                              "Pause the subscription if a payment method isn't attached when the trial ends.",
                          },
                        ],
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
            text: 'Returns the newly created <code>Subscription</code> object, which may be in an <code>incomplete</code> status if the initial payment fails and <code>payment_behavior</code> allows incomplete subscriptions.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/subscriptions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscriptions \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "customer": "cus_z_MayaChen91kL2",\n    "items": [\n      {\n        "price": "price_z_yXmLn04Bpw9Wbjx2"\n      }\n    ]\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.create({\n  customer: 'cus_z_MayaChen91kL2',\n  items: [\n    {\n      price: 'price_z_yXmLn04Bpw9Wbjx2',\n    },\n  ],\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.create({\n  "customer": "cus_z_MayaChen91kL2",\n  "items": [{"price": "price_z_yXmLn04Bpw9Wbjx2"}],\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->create([\n  'customer' => 'cus_z_MayaChen91kL2',\n  'items' => [['price' => 'price_z_yXmLn04Bpw9Wbjx2']],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a subscription',
    description:
      'Updates an existing subscription to match the specified parameters. When changing prices or quantities, prorations are created by default; use <code>proration_behavior</code> to control or disable this.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/update',
    endpoints: [
      { method: 'POST', path: '/v1/subscriptions/:subscription_exposed_id' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'items',
                type: 'array of objects',
                description:
                  'A list of up to 20 subscription items, each with an attached price. Include an <code>id</code> to update an existing item, or omit it to create a new one. Set <code>deleted</code> to remove an item.',
                children: [
                  {
                    name: 'billing_thresholds',
                    type: 'object',
                    description:
                      'Define thresholds at which an invoice is sent for this item. Pass an empty string to remove previously-defined thresholds.',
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
                    name: 'clear_usage',
                    type: 'boolean',
                    description:
                      "Delete all usage for a given subscription item. Allowed only when <code>deleted</code> is set to <code>true</code> and the price's <code>usage_type</code> is <code>metered</code>.",
                  },
                  {
                    name: 'deleted',
                    type: 'boolean',
                    description:
                      'Delete the specified subscription item from the subscription.',
                  },
                  {
                    name: 'discounts',
                    type: 'array of objects | string',
                    description:
                      'The coupons, promotion codes, or existing discounts to apply to this item. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry. Pass an empty string to remove previously-defined discounts.',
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
                    name: 'id',
                    type: 'string',
                    description: 'Subscription item to update.',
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
                  },
                  {
                    name: 'price_data',
                    type: 'object',
                    description:
                      'Data used to generate a new Price object inline for this item.',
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
                    name: 'quantity',
                    type: 'integer',
                    description: 'Quantity for this item.',
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings | string',
                    description:
                      "A list of tax rate IDs that apply to this item. Overrides the subscription's <code>default_tax_rates</code>. Pass an empty string to remove previously-defined tax rates.",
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
                name: 'description',
                type: 'string',
                description:
                  "The subscription's description, meant to be displayable to the customer. Maximum length is 500 characters.",
                nullable: true,
              },
              {
                name: 'cancel_at_period_end',
                type: 'boolean',
                description:
                  'Whether this subscription should cancel at the end of the current period.',
              },
              {
                name: 'default_payment_method',
                type: 'string',
                description:
                  'ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over <code>default_source</code>.',
                nullable: true,
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'Either <code>charge_automatically</code>, or <code>send_invoice</code>. When charging automatically, the subscription is paid at the end of the cycle using the default payment method attached to the customer. When sending an invoice, the customer is emailed an invoice with payment instructions and the subscription is marked as active. Defaults to <code>charge_automatically</code>.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'billing_cycle_anchor',
                type: 'enum',
                description:
                  "Either <code>now</code> or <code>unchanged</code>. Setting the value to <code>now</code> resets the subscription's billing cycle anchor to the current time (in UTC).",
                enumValues: ['now', 'unchanged'],
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when the billing cycle changes or when items are updated.',
                enumValues: ['always_invoice', 'create_prorations', 'none'],
              },
              {
                name: 'proration_date',
                type: 'integer',
                description:
                  'If set, the proration is calculated as though the subscription was updated at the given time.',
              },
              {
                name: 'payment_behavior',
                type: 'enum',
                description:
                  'Use <code>allow_incomplete</code> to create pending updates when the latest invoice payment fails, or <code>pending_if_incomplete</code> to keep the update pending until payment succeeds.',
                enumValues: [
                  'allow_incomplete',
                  'default_incomplete',
                  'error_if_incomplete',
                  'pending_if_incomplete',
                ],
              },
              {
                name: 'pause_collection',
                type: 'object',
                description:
                  'If specified, payment collection for this subscription is paused. Pass an empty string to resume payment collection.',
                children: [
                  {
                    name: 'behavior',
                    type: 'enum',
                    description:
                      'The payment collection behavior for this subscription while paused.',
                    required: true,
                    enumValues: ['keep_as_draft', 'mark_uncollectible', 'void'],
                  },
                  {
                    name: 'resumes_at',
                    type: 'integer',
                    description:
                      'The time after which the subscription resumes collecting payments.',
                  },
                ],
              },
              {
                name: 'cancellation_details',
                type: 'object',
                description:
                  'Details about why this subscription was cancelled.',
                children: [
                  {
                    name: 'comment',
                    type: 'string',
                    description:
                      'Additional comments about why the user canceled the subscription.',
                  },
                  {
                    name: 'feedback',
                    type: 'enum',
                    description:
                      'The customer submitted reason for why they canceled.',
                    enumValues: [
                      'customer_service',
                      'low_quality',
                      'missing_features',
                      'other',
                      'switched_service',
                      'too_complex',
                      'too_expensive',
                      'unused',
                    ],
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'add_invoice_items',
                type: 'array of objects',
                description:
                  'A list of up to 20 prices and quantities that will generate invoice items appended to the next invoice for this subscription.',
                children: [
                  {
                    name: 'discountable',
                    type: 'boolean',
                    description:
                      'Controls whether discounts apply to this invoice item.',
                  },
                  {
                    name: 'discounts',
                    type: 'array of objects',
                    description:
                      'The coupons, promotion codes, or existing discounts to apply. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry.',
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
                      'The period associated with this invoice item.',
                    children: [
                      {
                        name: 'end',
                        type: 'object',
                        description: 'End of the invoice item period.',
                        required: true,
                        children: [
                          {
                            name: 'timestamp',
                            type: 'integer',
                            description:
                              'A Unix timestamp for the end of the invoice item period. Required when <code>type</code> is <code>timestamp</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'How the end of the invoice item period is calculated.',
                            required: true,
                            enumValues: ['min_item_period_end', 'timestamp'],
                          },
                        ],
                      },
                      {
                        name: 'start',
                        type: 'object',
                        description: 'Start of the invoice item period.',
                        required: true,
                        children: [
                          {
                            name: 'timestamp',
                            type: 'integer',
                            description:
                              'A Unix timestamp for the start of the invoice item period. Required when <code>type</code> is <code>timestamp</code>.',
                          },
                          {
                            name: 'type',
                            type: 'enum',
                            description:
                              'How the start of the invoice item period is calculated.',
                            required: true,
                            enumValues: [
                              'max_item_period_start',
                              'now',
                              'timestamp',
                            ],
                          },
                        ],
                      },
                    ],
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
                      'Data used to generate a one-off Price object inline. Unlike subscription item <code>price_data</code>, <code>recurring</code> is not used.',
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
                          'The ID of the product this price is associated with.',
                        required: true,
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
                          'A non-zero integer in the smallest currency unit (cents for USDC) representing how much to charge. May be negative to credit the customer.',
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
                    description: 'Quantity for this item.',
                  },
                  {
                    name: 'tax_rates',
                    type: 'array of strings',
                    description:
                      'The tax rates that apply to this invoice item.',
                  },
                ],
              },
              {
                name: 'application_fee_percent',
                type: 'float',
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account.",
                nullable: true,
              },
              {
                name: 'automatic_tax',
                type: 'object',
                description: 'Automatic tax settings for this subscription.',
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
                name: 'billing_schedules',
                type: 'array of objects',
                description: 'Sets the billing schedules for the subscription.',
                children: [
                  {
                    name: 'applies_to',
                    type: 'array of objects',
                    description:
                      'Which subscription items this schedule applies to. When omitted, applies to all items.',
                    children: [
                      {
                        name: 'price',
                        type: 'string',
                        description:
                          'The price ID of the subscription item this schedule applies to.',
                      },
                      {
                        name: 'type',
                        type: 'string',
                        description:
                          'Controls which subscription items the billing schedule applies to.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'bill_until',
                    type: 'object',
                    description: 'Specifies when this billing schedule ends.',
                    children: [
                      {
                        name: 'duration',
                        type: 'object',
                        description:
                          'Required when <code>type</code> is <code>duration</code>.',
                        children: [
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'Specifies billing duration. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                              'The multiplier applied to the interval.',
                          },
                        ],
                      },
                      {
                        name: 'timestamp',
                        type: 'integer',
                        description:
                          'Required when <code>type</code> is <code>timestamp</code>.',
                      },
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'How the end date is determined: after a relative <code>duration</code>, or at an absolute <code>timestamp</code>.',
                        required: true,
                        enumValues: ['duration', 'timestamp'],
                      },
                    ],
                  },
                  {
                    name: 'key',
                    type: 'string',
                    description:
                      'Unique identifier for the billing schedule. Up to 200 characters.',
                  },
                ],
              },
              {
                name: 'billing_thresholds',
                type: 'object',
                description:
                  'Define thresholds at which an invoice is sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
                children: [
                  {
                    name: 'amount_gte',
                    type: 'integer',
                    description:
                      'Monetary threshold that triggers the subscription to create an invoice.',
                  },
                  {
                    name: 'reset_billing_cycle_anchor',
                    type: 'boolean',
                    description:
                      'Indicates if the <code>billing_cycle_anchor</code> should be reset when a threshold is reached.',
                  },
                ],
              },
              {
                name: 'cancel_at',
                type: 'object',
                description:
                  'A timestamp at which the subscription should cancel, or one of the special values <code>max_billed_until</code>, <code>max_period_end</code> or <code>min_period_end</code>.',
                nullable: true,
              },
              {
                name: 'days_until_due',
                type: 'integer',
                description:
                  'Number of days a customer has to pay invoices generated by this subscription. Only valid for subscriptions where <code>collection_method=send_invoice</code>.',
              },
              {
                name: 'default_source',
                type: 'string',
                description:
                  'ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state.',
                nullable: true,
              },
              {
                name: 'default_tax_rates',
                type: 'array of strings | string',
                description:
                  'The tax rates that will apply to any subscription item that does not have <code>tax_rates</code> set. Pass an empty string to remove previously-defined tax rates.',
              },
              {
                name: 'discounts',
                type: 'array of objects | string',
                description:
                  "The coupons, promotion codes, or existing discounts to apply to this subscription. Pass exactly one of <code>coupon</code>, <code>discount</code>, or <code>promotion_code</code> per entry. Pass an empty string to clear the subscription's discounts. An empty array leaves discounts unchanged; a populated array overwrites them.",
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
                name: 'invoice_settings',
                type: 'object',
                description:
                  'All invoices will be billed using the specified settings.',
                children: [
                  {
                    name: 'account_tax_ids',
                    type: 'array of strings',
                    description:
                      'The account tax IDs associated with the subscription. Set on invoices generated by the subscription.',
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
                        description: 'The name of the custom field.',
                        required: true,
                      },
                      {
                        name: 'value',
                        type: 'string',
                        description: 'The value of the custom field.',
                        required: true,
                      },
                    ],
                  },
                  {
                    name: 'description',
                    type: 'string',
                    description:
                      'An arbitrary string attached to invoices created by this subscription.',
                  },
                  {
                    name: 'footer',
                    type: 'string',
                    description: 'Footer to be displayed on the invoice.',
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
                ],
              },
              {
                name: 'off_session',
                type: 'boolean',
                description:
                  'Indicates if a customer is on or off-session while an invoice payment is attempted.',
              },
              {
                name: 'on_behalf_of',
                type: 'string',
                description:
                  "The account on behalf of which to charge, for each of the subscription's invoices.",
                nullable: true,
              },
              {
                name: 'payment_settings',
                type: 'object',
                description:
                  'Payment settings to pass to invoices created by the subscription.',
                children: [
                  {
                    name: 'payment_method_options',
                    type: 'object',
                    description:
                      'Payment-method-specific configuration passed to invoices created by the subscription.',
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
                      'The list of payment method types to provide to every invoice created by the subscription.',
                  },
                  {
                    name: 'save_default_payment_method',
                    type: 'enum',
                    description:
                      'Configure whether <code>subscription.default_payment_method</code> is updated when payment succeeds. Defaults to <code>off</code>.',
                    enumValues: [
                      {
                        value: 'off',
                        description:
                          '<code>subscription.default_payment_method</code> is never set.',
                      },
                      {
                        value: 'on_subscription',
                        description:
                          '<code>subscription.default_payment_method</code> is set when a subscription payment succeeds.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'pending_invoice_item_interval',
                type: 'object',
                description:
                  'Specifies an interval for how often to bill for any pending invoice items.',
                nullable: true,
                children: [
                  {
                    name: 'interval',
                    type: 'enum',
                    description:
                      'Specifies invoicing frequency. One of <code>hour</code>, <code>day</code>, <code>week</code>, <code>month</code>, or <code>year</code>.',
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
                    description: 'The number of intervals between invoices.',
                  },
                ],
              },
              {
                name: 'transfer_data',
                type: 'object',
                description:
                  "If specified, the funds from the subscription's invoices will be transferred to the destination account. Pass an empty string to unset.",
                children: [
                  {
                    name: 'amount_percent',
                    type: 'float',
                    description:
                      'A non-negative decimal between 0 and 100, with at most two decimal places. By default, the entire amount is transferred to the destination.',
                  },
                  {
                    name: 'destination',
                    type: 'string',
                    description:
                      'The account where funds from the payment are transferred upon payment success.',
                    required: true,
                  },
                ],
              },
              {
                name: 'trial_end',
                type: 'integer | string',
                description:
                  'Unix timestamp representing the end of the trial period the customer gets before being charged for the first time. Can also be the string <code>now</code> to end the trial immediately. Mutually exclusive with <code>trial_from_plan=true</code>.',
              },
              {
                name: 'trial_from_plan',
                type: 'boolean',
                description:
                  "Indicates if a plan's <code>trial_period_days</code> should be applied to the subscription. Setting <code>trial_end</code> per subscription is preferred, and this defaults to <code>false</code>. Setting this flag to <code>true</code> together with <code>trial_end</code> is not allowed.",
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
                      "Defines how the subscription should behave when the user's trial ends.",
                    required: true,
                    children: [
                      {
                        name: 'missing_payment_method',
                        type: 'enum',
                        description:
                          "Indicates how the subscription should change when the trial ends if the user didn't provide a payment method.",
                        enumValues: [
                          {
                            value: 'cancel',
                            description:
                              "Cancel the subscription if a payment method isn't attached when the trial ends.",
                          },
                          {
                            value: 'create_invoice',
                            description:
                              "Create an invoice when the trial ends, even if the user didn't set up a payment method.",
                          },
                          {
                            value: 'pause',
                            description:
                              "Pause the subscription if a payment method isn't attached when the trial ends.",
                          },
                        ],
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
            text: 'Returns the updated <code>Subscription</code> object if the update succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/subscriptions/:subscription_exposed_id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscriptions/sub_z_1QvK9mR2eZvKYlo2CxH4pN8w \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "8421"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.update(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  {\n    metadata: {\n      order_id: '8421',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.update(\n  "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  {"metadata": {"order_id": "8421"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->update(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  ['metadata' => ['order_id' => '8421']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a subscription',
    description: 'Retrieves the subscription with the given ID.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/subscriptions/:subscription_exposed_id' },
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
            text: 'Returns a <code>Subscription</code> object if a valid identifier was provided.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/subscriptions/:subscription_exposed_id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscriptions/sub_z_1QvK9mR2eZvKYlo2CxH4pN8w \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.retrieve(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.retrieve("sub_z_1QvK9mR2eZvKYlo2CxH4pN8w")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->retrieve(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all subscriptions',
    description:
      'By default, returns a list of subscriptions that have not been canceled. To list canceled subscriptions, specify <code>status=canceled</code>.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/list',
    endpoints: [{ method: 'GET', path: '/v1/subscriptions' }],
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
                  'The ID of the customer whose subscriptions will be retrieved.',
              },
              {
                name: 'price',
                type: 'string',
                description:
                  'Filter for subscriptions that contain this recurring price ID.',
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  'The status of the subscriptions to retrieve. By default, returns non-canceled subscriptions. Pass <code>canceled</code> to list canceled subscriptions, or <code>all</code> to list every subscription.',
                enumValues: [
                  'active',
                  'all',
                  'canceled',
                  'ended',
                  'incomplete',
                  'incomplete_expired',
                  'past_due',
                  'paused',
                  'trialing',
                  'unpaid',
                ],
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
                name: 'automatic_tax',
                type: 'object',
                description: 'Filter subscriptions by automatic tax settings.',
                children: [
                  {
                    name: 'enabled',
                    type: 'boolean',
                    description:
                      'Only return subscriptions with this automatic tax enabled value.',
                    required: true,
                  },
                ],
              },
              {
                name: 'collection_method',
                type: 'enum',
                description:
                  'The collection method of the subscriptions to retrieve.',
                enumValues: ['charge_automatically', 'send_invoice'],
              },
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return subscriptions that were created during the given date interval.',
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
                name: 'current_period_end',
                type: 'integer | object',
                description:
                  "A filter on the list based on the subscription's <code>current_period_end</code> field.",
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
                name: 'current_period_start',
                type: 'integer | object',
                description:
                  "A filter on the list based on the subscription's <code>current_period_start</code> field.",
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
                  'The ID of the account representing the customer whose subscriptions will be retrieved.',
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
              {
                name: 'test_clock',
                type: 'string',
                description:
                  'Filter for subscriptions associated with the specified test clock.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a list of <code>Subscription</code> objects.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/subscriptions' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/subscriptions?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscriptions = await zoneless.subscriptions.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscriptions = client.v1.subscriptions.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscriptions = $zoneless->subscriptions->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/subscriptions",\n  "has_more": false,\n  "data": [\n    {\n      "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n      "object": "subscription",\n      "application": null,\n      "application_fee_percent": null,\n      "automatic_tax": {\n        "enabled": false,\n        "disabled_reason": null,\n        "liability": null\n      },\n      "billing_cycle_anchor": 1784745600,\n      "billing_cycle_anchor_config": null,\n      "billing_mode": {\n        "type": "flexible",\n        "flexible": {\n          "proration_discounts": "included"\n        },\n        "updated_at": 1784745600\n      },\n      "billing_schedules": [],\n      "billing_thresholds": null,\n      "cancel_at": null,\n      "cancel_at_period_end": false,\n      "canceled_at": null,\n      "cancellation_details": {\n        "comment": null,\n        "feedback": null,\n        "reason": null\n      },\n      "collection_method": "charge_automatically",\n      "created": 1784745600,\n      "currency": "usdc",\n      "customer": "cus_z_MayaChen91kL2",\n      "customer_account": null,\n      "days_until_due": null,\n      "default_payment_method": "pm_z_cryptoWallet7Hx",\n      "default_source": null,\n      "default_tax_rates": [],\n      "description": "Pro membership",\n      "discounts": [],\n      "ended_at": null,\n      "invoice_settings": {\n        "account_tax_ids": null,\n        "custom_fields": null,\n        "description": null,\n        "footer": null,\n        "issuer": {\n          "type": "self",\n          "account": null\n        }\n      },\n      "items": {\n        "object": "list",\n        "data": [\n          {\n            "id": "si_z_9Km2pQxR4vL8nHw",\n            "object": "subscription_item",\n            "billed_until": null,\n            "billing_thresholds": null,\n            "created": 1784745601,\n            "current_period_end": 1787424000,\n            "current_period_start": 1784745600,\n            "discounts": [],\n            "metadata": {},\n            "price": {\n              "id": "price_z_yXmLn04Bpw9Wbjx2",\n              "object": "price",\n              "active": true,\n              "billing_scheme": "per_unit",\n              "created": 1778605292,\n              "currency": "usdc",\n              "custom_unit_amount": null,\n              "livemode": false,\n              "lookup_key": null,\n              "metadata": {},\n              "nickname": "Pro Plan Price",\n              "product": "prod_z_oJaYlHpf6YmRzCMm",\n              "recurring": {\n                "interval": "month",\n                "interval_count": 1,\n                "meter": null,\n                "trial_period_days": null,\n                "usage_type": "licensed"\n              },\n              "tax_behavior": "unspecified",\n              "tiers_mode": null,\n              "transform_quantity": null,\n              "type": "recurring",\n              "unit_amount": 1000,\n              "unit_amount_decimal": "1000",\n              "platform_account": "acct_z_Platform123abc",\n              "subscription_plan_pda": null\n            },\n            "quantity": 1,\n            "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n            "tax_rates": [],\n            "platform_account": "acct_z_Platform123abc"\n          }\n        ],\n        "has_more": false,\n        "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n      },\n      "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n      "livemode": false,\n      "managed_payments": null,\n      "metadata": {},\n      "next_pending_invoice_item_invoice": null,\n      "on_behalf_of": null,\n      "pause_collection": null,\n      "payment_settings": {\n        "payment_method_options": {\n          "crypto": {\n            "setup_future_usage": "none"\n          }\n        },\n        "payment_method_types": [\n          "crypto"\n        ],\n        "save_default_payment_method": "off"\n      },\n      "pending_invoice_item_interval": null,\n      "pending_setup_intent": null,\n      "pending_update": null,\n      "presentment_details": null,\n      "schedule": null,\n      "start_date": 1784745600,\n      "status": "active",\n      "test_clock": null,\n      "transfer_data": null,\n      "trial_end": null,\n      "trial_settings": {\n        "end_behavior": {\n          "missing_payment_method": "create_invoice"\n        }\n      },\n      "trial_start": null,\n      "platform_account": "acct_z_Platform123abc",\n      "subscription_delegation_pda": "7xK9Nv3F...abc123",\n      "billing_lock_until": null\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a subscription',
    description:
      "Cancels a customer's subscription immediately. The customer will not be charged again for the subscription. After cancellation, any outstanding invoices remain open and must be paid separately.",
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/cancel',
    endpoints: [
      { method: 'DELETE', path: '/v1/subscriptions/:subscription_exposed_id' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'cancellation_details',
                type: 'object',
                description:
                  'Details about why this subscription was cancelled.',
                children: [
                  {
                    name: 'comment',
                    type: 'string',
                    description:
                      'Additional comments about why the user canceled the subscription.',
                  },
                  {
                    name: 'feedback',
                    type: 'enum',
                    description:
                      'The customer submitted reason for why they canceled.',
                    enumValues: [
                      'customer_service',
                      'low_quality',
                      'missing_features',
                      'other',
                      'switched_service',
                      'too_complex',
                      'too_expensive',
                      'unused',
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
                name: 'invoice_now',
                type: 'boolean',
                description:
                  'Generate a final invoice that invoices for any un-invoiced metered usage and new/pending proration invoice items. Defaults to <code>false</code>.',
              },
              {
                name: 'prorate',
                type: 'boolean',
                description:
                  'Generate a prorated invoice for the remaining portion of the subscription period. Defaults to <code>false</code>.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the canceled <code>Subscription</code> object with <code>status</code> set to <code>canceled</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'DELETE',
              path: '/v1/subscriptions/:subscription_exposed_id',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/subscriptions/sub_z_1QvK9mR2eZvKYlo2CxH4pN8w \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.cancel(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.cancel("sub_z_1QvK9mR2eZvKYlo2CxH4pN8w")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->cancel(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'migrate',
    title: 'Migrate a subscription',
    description:
      "Upgrades a subscription's billing mode from classic to flexible.",
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/migrate',
    endpoints: [
      { method: 'POST', path: '/v1/subscriptions/:subscription/migrate' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'billing_mode',
                type: 'object',
                description:
                  "Controls how prorations and invoices for subscriptions are calculated and orchestrated. Use this endpoint to upgrade a subscription's billing mode to <code>flexible</code>.",
                required: true,
                children: [
                  {
                    name: 'flexible',
                    type: 'object',
                    description:
                      'Configure behavior for flexible billing mode.',
                    children: [
                      {
                        name: 'proration_discounts',
                        type: 'enum',
                        description:
                          'Controls how invoices and invoice items display proration amounts and discount amounts. With <code>included</code>, amounts are net of discounts and discount amounts are zero. With <code>itemized</code>, amounts are gross of discounts and discount amounts are accurate.',
                        enumValues: ['included', 'itemized'],
                      },
                    ],
                  },
                  {
                    name: 'type',
                    type: 'string',
                    description:
                      'Must be <code>flexible</code> when migrating.',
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
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the updated <code>Subscription</code> object with <code>billing_mode.type</code> set to <code>flexible</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/subscriptions/:subscription/migrate',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscriptions/sub_z_1QvK9mR2eZvKYlo2CxH4pN8w/migrate \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "billing_mode": {\n      "type": "flexible"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.migrate(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  {\n    billing_mode: {\n      type: 'flexible',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.migrate(\n  "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  {"billing_mode": {"type": "flexible"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->migrate(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  ['billing_mode' => ['type' => 'flexible']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'resume',
    title: 'Resume a subscription',
    description:
      'Resumes a paused subscription. Only subscriptions with <code>collection_method=charge_automatically</code> can be resumed, and the subscription must be in the <code>paused</code> status.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/resume',
    endpoints: [
      { method: 'POST', path: '/v1/subscriptions/:subscription/resume' },
    ],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'billing_cycle_anchor',
                type: 'enum',
                description:
                  "Either <code>now</code> or <code>unchanged</code>. Setting the value to <code>now</code> resets the subscription's billing cycle anchor to the current time (in UTC). The default is <code>now</code>.",
                enumValues: ['now', 'unchanged'],
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'proration_behavior',
                type: 'enum',
                description:
                  'Determines how to handle prorations when resuming the subscription.',
                enumValues: ['always_invoice', 'create_prorations', 'none'],
              },
              {
                name: 'proration_date',
                type: 'integer',
                description:
                  'If set, the proration is calculated as though the subscription was resumed at the given time.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the resumed <code>Subscription</code> object, typically with <code>status</code> set to <code>active</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/subscriptions/:subscription/resume',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/subscriptions/sub_z_1QvK9mR2eZvKYlo2CxH4pN8w/resume \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "billing_cycle_anchor": "now"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst subscription = await zoneless.subscriptions.resume(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  {\n    billing_cycle_anchor: 'now',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsubscription = client.v1.subscriptions.resume(\n  "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  {"billing_cycle_anchor": "now"},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$subscription = $zoneless->subscriptions->resume(\n  'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',\n  ['billing_cycle_anchor' => 'now']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n  "object": "subscription",\n  "application": null,\n  "application_fee_percent": null,\n  "automatic_tax": {\n    "enabled": false,\n    "disabled_reason": null,\n    "liability": null\n  },\n  "billing_cycle_anchor": 1784745600,\n  "billing_cycle_anchor_config": null,\n  "billing_mode": {\n    "type": "flexible",\n    "flexible": {\n      "proration_discounts": "included"\n    },\n    "updated_at": 1784745600\n  },\n  "billing_schedules": [],\n  "billing_thresholds": null,\n  "cancel_at": null,\n  "cancel_at_period_end": false,\n  "canceled_at": null,\n  "cancellation_details": {\n    "comment": null,\n    "feedback": null,\n    "reason": null\n  },\n  "collection_method": "charge_automatically",\n  "created": 1784745600,\n  "currency": "usdc",\n  "customer": "cus_z_MayaChen91kL2",\n  "customer_account": null,\n  "days_until_due": null,\n  "default_payment_method": "pm_z_cryptoWallet7Hx",\n  "default_source": null,\n  "default_tax_rates": [],\n  "description": "Pro membership",\n  "discounts": [],\n  "ended_at": null,\n  "invoice_settings": {\n    "account_tax_ids": null,\n    "custom_fields": null,\n    "description": null,\n    "footer": null,\n    "issuer": {\n      "type": "self",\n      "account": null\n    }\n  },\n  "items": {\n    "object": "list",\n    "data": [\n      {\n        "id": "si_z_9Km2pQxR4vL8nHw",\n        "object": "subscription_item",\n        "billed_until": null,\n        "billing_thresholds": null,\n        "created": 1784745601,\n        "current_period_end": 1787424000,\n        "current_period_start": 1784745600,\n        "discounts": [],\n        "metadata": {},\n        "price": {\n          "id": "price_z_yXmLn04Bpw9Wbjx2",\n          "object": "price",\n          "active": true,\n          "billing_scheme": "per_unit",\n          "created": 1778605292,\n          "currency": "usdc",\n          "custom_unit_amount": null,\n          "livemode": false,\n          "lookup_key": null,\n          "metadata": {},\n          "nickname": "Pro Plan Price",\n          "product": "prod_z_oJaYlHpf6YmRzCMm",\n          "recurring": {\n            "interval": "month",\n            "interval_count": 1,\n            "meter": null,\n            "trial_period_days": null,\n            "usage_type": "licensed"\n          },\n          "tax_behavior": "unspecified",\n          "tiers_mode": null,\n          "transform_quantity": null,\n          "type": "recurring",\n          "unit_amount": 1000,\n          "unit_amount_decimal": "1000",\n          "platform_account": "acct_z_Platform123abc",\n          "subscription_plan_pda": null\n        },\n        "quantity": 1,\n        "subscription": "sub_z_1QvK9mR2eZvKYlo2CxH4pN8w",\n        "tax_rates": [],\n        "platform_account": "acct_z_Platform123abc"\n      }\n    ],\n    "has_more": false,\n    "url": "/v1/subscription_items?subscription=sub_z_1QvK9mR2eZvKYlo2CxH4pN8w"\n  },\n  "latest_invoice": "in_z_1QvK9nT3eZvKYlo2C8mR2qPx",\n  "livemode": false,\n  "managed_payments": null,\n  "metadata": {},\n  "next_pending_invoice_item_invoice": null,\n  "on_behalf_of": null,\n  "pause_collection": null,\n  "payment_settings": {\n    "payment_method_options": {\n      "crypto": {\n        "setup_future_usage": "none"\n      }\n    },\n    "payment_method_types": [\n      "crypto"\n    ],\n    "save_default_payment_method": "off"\n  },\n  "pending_invoice_item_interval": null,\n  "pending_setup_intent": null,\n  "pending_update": null,\n  "presentment_details": null,\n  "schedule": null,\n  "start_date": 1784745600,\n  "status": "active",\n  "test_clock": null,\n  "transfer_data": null,\n  "trial_end": null,\n  "trial_settings": {\n    "end_behavior": {\n      "missing_payment_method": "create_invoice"\n    }\n  },\n  "trial_start": null,\n  "platform_account": "acct_z_Platform123abc",\n  "subscription_delegation_pda": "7xK9Nv3F...abc123",\n  "billing_lock_until": null\n}',
          },
        ],
      },
    ],
  },
];
