// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const ACCOUNTS_SUBSECTION: DocSubSection = {
  id: 'accounts',
  title: 'Accounts',
  children: [
    { id: 'object', title: 'The Account object' },
    { id: 'create', title: 'Create an account' },
    { id: 'update', title: 'Update an account' },
    { id: 'retrieve', title: 'Retrieve an account' },
    { id: 'list', title: 'List all connected accounts' },
    { id: 'delete', title: 'Delete an account' },
    { id: 'reject', title: 'Reject an account' },
    { id: 'unreject', title: 'Unreject an account' },
    { id: 'retrieve-current', title: 'Retrieve your own account' },
  ],
};

export const ACCOUNTS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Account object',
    description:
      'This is an object representing a Zoneless account. You can retrieve it to see properties on the account like its current requirements or if the account is enabled to receive transfers and USDC payouts to their Solana wallet.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/accounts',
        pageId: 'create',
        title: 'Create an account',
      },
      {
        method: 'POST',
        path: '/v1/accounts/:account',
        pageId: 'update',
        title: 'Update an account',
      },
      {
        method: 'GET',
        path: '/v1/accounts/:account',
        pageId: 'retrieve',
        title: 'Retrieve an account',
      },
      {
        method: 'GET',
        path: '/v1/accounts',
        pageId: 'list',
        title: 'List all connected accounts',
      },
      {
        method: 'DELETE',
        path: '/v1/accounts/:account',
        pageId: 'delete',
        title: 'Delete an account',
      },
      {
        method: 'POST',
        path: '/v1/accounts/:account/reject',
        pageId: 'reject',
        title: 'Reject an account',
      },
      {
        method: 'POST',
        path: '/v1/accounts/:account/unreject',
        pageId: 'unreject',
        title: 'Unreject an account',
      },
      {
        method: 'GET',
        path: '/v1/accounts/me',
        pageId: 'retrieve-current',
        title: 'Retrieve your own account',
      },
    ],
    events: [
      {
        name: 'account.created',
        type: 'event',
        description: 'Occurs whenever a connected account is created.',
      },
      {
        name: 'account.updated',
        type: 'event',
        description:
          'Occurs whenever an account status or property has changed.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Zoneless accounts receive USDC payouts to their Solana wallet. Create an account for each seller or recipient on your platform, then send them payouts.',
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
                  'Unique identifier for the object. Zoneless account IDs are prefixed with <code>acct_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              },
              {
                name: 'business_profile',
                type: 'object',
                description: 'Business information about the account.',
                nullable: true,
                children: [
                  {
                    name: 'mcc',
                    type: 'string',
                    description:
                      'The merchant category code for the account. MCCs classify businesses by type. This field is optional for USDC payout platforms but available for record-keeping or compliance purposes.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'The customer-facing business name.',
                    nullable: true,
                  },
                  {
                    name: 'product_description',
                    type: 'string',
                    description:
                      "Internal-only description of the product sold or service provided by the business. Useful for the platform's own risk assessment and record-keeping.",
                    nullable: true,
                  },
                  {
                    name: 'support_email',
                    type: 'string',
                    description:
                      'A publicly available email address for sending support issues to.',
                    nullable: true,
                  },
                  {
                    name: 'support_phone',
                    type: 'string',
                    description:
                      'A publicly available phone number to call with support issues.',
                    nullable: true,
                  },
                  {
                    name: 'support_url',
                    type: 'string',
                    description:
                      'A publicly available website for handling support issues.',
                    nullable: true,
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: "The business's publicly available website.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'business_type',
                type: 'enum',
                description:
                  'The business type. Most connected accounts are <code>individual</code>.',
                nullable: true,
                enumValues: [
                  {
                    value: 'individual',
                    description: 'A person selling goods or services.',
                  },
                  {
                    value: 'company',
                    description: 'A registered business entity.',
                  },
                  'non_profit',
                  'government_entity',
                ],
              },
              {
                name: 'capabilities',
                type: 'object',
                description:
                  'A hash containing the set of capabilities that was requested for this account and their associated states. Keys are names of capabilities. Values may be <code>active</code>, <code>inactive</code>, or <code>pending</code>.',
                enumNote:
                  "<strong>Difference from Stripe:</strong> Zoneless has two capabilities: <code>transfers</code> and <code>usdc_payouts</code>. Stripe's payment method capabilities (card_payments, etc.) are not applicable since Zoneless uses USDC on Solana.",
                children: [
                  {
                    name: 'transfers',
                    type: 'enum',
                    description:
                      'The status of the transfers capability, or whether your platform can transfer funds to the account.',
                    enumValues: ['active', 'inactive', 'pending'],
                  },
                  {
                    name: 'usdc_payouts',
                    type: 'enum',
                    description:
                      '<strong>Zoneless extension:</strong> The status of the USDC payouts capability, or whether the account can receive USDC payouts to their Solana wallet.',
                    enumValues: ['active', 'inactive', 'pending'],
                  },
                ],
              },
              {
                name: 'charges_enabled',
                type: 'boolean',
                description:
                  'Whether the account can receive charges/payments. Defaults to <code>false</code> until the account completes onboarding.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> In Stripe, this indicates whether the account can process card payments. In Zoneless, this field is retained for API compatibility but is less relevant since Zoneless handles USDC payouts rather than card processing.',
              },
              {
                name: 'controller',
                type: 'object',
                description:
                  'Configuration for who manages the account. For Express accounts, this is automatically configured.',
                children: [
                  {
                    name: 'is_controller',
                    type: 'boolean',
                    description:
                      '<code>true</code> if your platform controls this account.',
                  },
                  {
                    name: 'type',
                    type: 'enum',
                    description: 'The controller type.',
                    enumValues: [
                      {
                        value: 'application',
                        description: 'Your platform controls the account.',
                      },
                      'account',
                    ],
                  },
                  {
                    name: 'fees',
                    type: 'object',
                    description:
                      'A hash of configuration for who pays Zoneless fees for product usage on this account.',
                    children: [
                      {
                        name: 'payer',
                        type: 'enum',
                        description:
                          'A value indicating the responsible payer of fees.',
                        enumValues: [
                          {
                            value: 'account',
                            description:
                              'The account is responsible for paying Zoneless fees.',
                          },
                          {
                            value: 'application',
                            description:
                              'The Connect application is responsible for Zoneless fees.',
                          },
                          {
                            value: 'application_custom',
                            description:
                              'The application is responsible for fees matching Custom account behavior.',
                          },
                          {
                            value: 'application_express',
                            description:
                              'The application is responsible for fees matching Express account behavior.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'losses',
                    type: 'object',
                    description:
                      'A hash of configuration for products that have negative balance liability.',
                    children: [
                      {
                        name: 'payments',
                        type: 'enum',
                        description:
                          'A value indicating who is liable for losses.',
                        enumValues: [
                          'application',
                          {
                            value: 'zoneless',
                            description: '<strong>Zoneless extension:</strong>',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'requirement_collection',
                    type: 'enum',
                    description: 'Who collects onboarding requirements.',
                    enumValues: [
                      {
                        value: 'application',
                        description:
                          'Your platform collects requirements via its own UI.',
                      },
                      {
                        value: 'zoneless',
                        description:
                          '<strong>Zoneless extension:</strong> Requirements are collected via the Zoneless Express dashboard (recommended).',
                      },
                    ],
                  },
                  {
                    name: 'zoneless_dashboard',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Dashboard access configuration.',
                    children: [
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'The dashboard this account has access to.',
                        enumValues: [
                          {
                            value: 'express',
                            description:
                              'The Express Dashboard (recommended for most accounts).',
                          },
                          'full',
                          {
                            value: 'none',
                            description:
                              'No Zoneless dashboard. Platform provides its own UI.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'country',
                type: 'string',
                description: "The account's country.",
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the account was connected. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'default_currency',
                type: 'string',
                description:
                  'The default currency for the account. For Zoneless accounts, this is always <code>usdc</code>.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Always <code>usdc</code> instead of fiat currency codes like <code>usd</code>.',
              },
              {
                name: 'details_submitted',
                type: 'boolean',
                description:
                  'Whether account details have been submitted. Accounts with Zoneless Dashboard access, which includes Express accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to an onboarding flow to finish submitting account details.',
              },
              {
                name: 'email',
                type: 'string',
                description:
                  "An email address associated with the account. It's not used for authentication. This field is available for the platform to use for communication purposes.",
                nullable: true,
              },
              {
                name: 'external_accounts',
                type: 'object',
                description:
                  'External accounts (Solana wallets) currently attached to this account. External accounts are only returned for requests where <code>controller[is_controller]</code> is true.',
                enumNote:
                  '<strong>Difference from Stripe:</strong> Contains Solana wallet addresses instead of bank accounts and debit cards. These wallets receive USDC payouts.',
                children: [
                  {
                    name: 'object',
                    type: 'string',
                    description:
                      "String representing the object's type. Objects of the same type share the same value. Always has the value <code>list</code>.",
                  },
                  {
                    name: 'data',
                    type: 'array of objects',
                    description:
                      'The list contains all external wallets that have been attached to the Zoneless account. These are Solana wallet addresses that can receive USDC payouts.',
                    enumNote:
                      'See the <a href="/external-wallets/object">External Wallet object</a>.',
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
                      '<strong>Zoneless extension:</strong> The total number of external accounts attached to the account.',
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: 'The URL where this list can be accessed.',
                  },
                ],
              },
              {
                name: 'future_requirements',
                type: 'object',
                description:
                  'Details about the upcoming new requirements for the account, including what information needs to be collected, verified, or reviewed, and by when.',
                nullable: true,
                children: [
                  {
                    name: 'alternatives',
                    type: 'array of objects',
                    description:
                      'Fields that are due and can be resolved by providing the corresponding alternative fields instead.',
                    children: [
                      {
                        name: 'alternative_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that can be provided to resolve all fields in <code>original_fields_due</code>.',
                      },
                      {
                        name: 'original_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that are due and can be resolved by providing all fields in <code>alternative_fields_due</code>.',
                      },
                    ],
                  },
                  {
                    name: 'current_deadline',
                    type: 'timestamp',
                    description:
                      'Date on which <code>future_requirements</code> becomes the main <code>requirements</code> hash and <code>future_requirements</code> becomes empty.',
                    nullable: true,
                  },
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      'Fields that need to be resolved to keep the account enabled.',
                  },
                  {
                    name: 'disabled_reason',
                    type: 'string',
                    description:
                      'If the account will be disabled when these requirements take effect, this describes why.',
                    nullable: true,
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation and verification failures for <code>due</code> requirements that must be resolved.',
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description:
                          'The error code (e.g., <code>information_missing</code>, <code>invalid_value_other</code>).',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'A human-readable description of the error.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description: 'The field that needs to be fixed.',
                      },
                    ],
                  },
                  {
                    name: 'eventually_due',
                    type: 'array of strings',
                    description:
                      'Fields you must collect when all thresholds are reached.',
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by <code>requirements.current_deadline</code>.",
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description:
                      'Fields that are being reviewed, or might become required depending on the results of a review.',
                  },
                ],
              },
              {
                name: 'individual',
                type: 'object',
                description:
                  'Information about the person represented by the account. This property is null unless <code>business_type</code> is set to <code>individual</code>. After you create an Account Link to start Zoneless Onboarding, only a subset of this property is returned for accounts where <code>controller.requirement_collection</code> is <code>zoneless</code>, which includes Express accounts.',
                nullable: true,
                enumNote:
                  'See the <a href="/persons/object">Person object</a>.',
              },
              {
                name: 'login_links',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Login links for accessing the Express dashboard. Only returned for Express accounts when <code>controller.is_controller</code> is true.',
                enumNote:
                  "<strong>Difference from Stripe:</strong> This is included in the account response for convenience. In Stripe's API, login links must be created separately.",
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
                    description: 'The list of login link objects.',
                    enumNote:
                      'See the <a href="/login-links/object">Login Link object</a>.',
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
                    description: 'The total number of login links.',
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: 'The URL where this list can be accessed.',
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
                name: 'payouts_enabled',
                type: 'boolean',
                description:
                  'Whether the funds in this account can be paid out.',
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The platform account that owns this account. For connected accounts, this is the platform's account ID. For platform accounts, this is self-referential (equals the account's own <code>id</code>).",
              },
              {
                name: 'requirements',
                type: 'object',
                description:
                  'Details about the requirements for the account, including what information needs to be collected, verified, or reviewed, and by when. After a requirement is collected, verified, or reviewed, it is considered resolved. Most requirements can be addressed programmatically, however, some must be completed through a form or challenge using the Zoneless Interface.',
                nullable: true,
                children: [
                  {
                    name: 'alternatives',
                    type: 'array of objects',
                    description:
                      'Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same <code>original_fields_due</code>, and any of these alternatives can serve as a pathway for attempting to resolve the fields again.',
                    children: [
                      {
                        name: 'alternative_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that can be provided to resolve all fields in <code>original_fields_due</code>.',
                      },
                      {
                        name: 'original_fields_due',
                        type: 'array of strings',
                        description:
                          'Fields that are due and can be resolved by providing all fields in <code>alternative_fields_due</code>.',
                      },
                    ],
                  },
                  {
                    name: 'current_deadline',
                    type: 'timestamp',
                    description:
                      'Date by which the fields in <code>currently_due</code> must be collected to keep the account enabled. These fields may disable the account sooner if the next threshold is reached before they are collected.',
                    nullable: true,
                  },
                  {
                    name: 'currently_due',
                    type: 'array of strings',
                    description:
                      'Fields that need to be resolved to keep the account enabled. If not resolved by <code>current_deadline</code>, these fields will appear in <code>past_due</code> as well, and the account is disabled.',
                  },
                  {
                    name: 'disabled_reason',
                    type: 'string',
                    description:
                      'If the account is disabled, this describes why (e.g., <code>requirements.past_due</code>, <code>rejected.fraud</code>).',
                    nullable: true,
                  },
                  {
                    name: 'errors',
                    type: 'array of objects',
                    description:
                      'Details about validation failures that need to be resolved.',
                    children: [
                      {
                        name: 'code',
                        type: 'string',
                        description:
                          'The error code (e.g., <code>information_missing</code>, <code>invalid_value_other</code>).',
                      },
                      {
                        name: 'reason',
                        type: 'string',
                        description:
                          'A human-readable description of the error.',
                      },
                      {
                        name: 'requirement',
                        type: 'string',
                        description: 'The field that needs to be fixed.',
                      },
                    ],
                  },
                  {
                    name: 'eventually_due',
                    type: 'array of strings',
                    description:
                      'Fields you must collect when all thresholds are reached. As they become required, they appear in <code>currently_due</code> as well, and <code>current_deadline</code> becomes set.',
                  },
                  {
                    name: 'past_due',
                    type: 'array of strings',
                    description:
                      "Fields that haven't been resolved by <code>current_deadline</code>. These fields need to be resolved to enable the account.",
                  },
                  {
                    name: 'pending_verification',
                    type: 'array of strings',
                    description:
                      'Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to <code>eventually_due</code>, <code>currently_due</code>, <code>past_due</code> or <code>alternatives</code>.',
                  },
                ],
              },
            ],
            moreAttributes: [
              {
                name: 'settings',
                type: 'object',
                description:
                  'Options for customizing how the account functions within Zoneless.',
                nullable: true,
                enumNote:
                  '<strong>Difference from Stripe:</strong> Zoneless settings are simpler since they focus on USDC payouts rather than card payments, invoices, and other Stripe-specific features.',
                children: [
                  {
                    name: 'branding',
                    type: 'object',
                    description:
                      "Settings used to apply the account's branding to the dashboard and other Zoneless surfaces.",
                    children: [
                      {
                        name: 'icon',
                        type: 'string',
                        description:
                          'An icon for the account. Must be square and at least 128px x 128px.',
                        nullable: true,
                      },
                      {
                        name: 'logo',
                        type: 'string',
                        description:
                          'A logo for the account that will be used in the dashboard.',
                        nullable: true,
                      },
                      {
                        name: 'primary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the primary branding color for this account.',
                        nullable: true,
                      },
                      {
                        name: 'secondary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the secondary branding color for this account.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'dashboard',
                    type: 'object',
                    description:
                      'Settings used to configure the account within the Zoneless dashboard.',
                    children: [
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The display name for this account. This is used on the Zoneless Dashboard to differentiate between accounts.',
                        nullable: true,
                      },
                      {
                        name: 'timezone',
                        type: 'string',
                        description:
                          'The timezone used in the Zoneless Dashboard for this account. A list of possible time zone values is maintained at the IANA Time Zone Database.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'payouts',
                    type: 'object',
                    description: "Settings specific to the account's payouts.",
                    children: [
                      {
                        name: 'debit_negative_balances',
                        type: 'boolean',
                        description:
                          'A Boolean indicating whether Zoneless should deduct future payouts to recover negative balances. The default value is <code>false</code> when <code>controller.requirement_collection</code> is <code>application</code>, which includes Custom accounts, otherwise <code>true</code>.',
                        enumNote:
                          '<strong>Difference from Stripe:</strong> Unlike bank accounts, Zoneless cannot directly debit a connected Solana wallet. Instead, negative balances are recovered by deducting from future payout amounts.',
                      },
                      {
                        name: 'schedule',
                        type: 'object',
                        description:
                          'Details on when funds from transfers are available, and when they are paid out to an external wallet.',
                        children: [
                          {
                            name: 'delay_days',
                            type: 'string | integer',
                            description:
                              'The number of days funds are held before being paid out.',
                          },
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'How frequently funds will be paid out.',
                            enumValues: [
                              'daily',
                              'weekly',
                              'monthly',
                              {
                                value: 'manual',
                                description:
                                  'Payouts only created via API call.',
                              },
                            ],
                          },
                          {
                            name: 'monthly_anchor',
                            type: 'integer',
                            description:
                              'The day of the month funds will be paid out. Only shown if <code>interval</code> is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.',
                          },
                          {
                            name: 'weekly_anchor',
                            type: 'enum',
                            description:
                              'The day of the week funds will be paid out. Only shown if <code>interval</code> is weekly.',
                            enumValues: [
                              'monday',
                              'tuesday',
                              'wednesday',
                              'thursday',
                              'friday',
                              'saturday',
                              'sunday',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'statement_descriptor',
                        type: 'string',
                        description:
                          'An internal label for payouts from this account. This is stored for reference purposes but does not appear on blockchain transactions.',
                        nullable: true,
                        enumNote:
                          '<strong>Difference from Stripe:</strong> Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility and internal record-keeping.',
                      },
                    ],
                  },
                  {
                    name: 'identity',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Identity verification provider credentials and threshold rules. Only applicable for platform accounts. Secrets are write-only.',
                    nullable: true,
                    children: [
                      {
                        name: 'provider',
                        type: 'enum',
                        description: 'Active identity verification provider.',
                        nullable: true,
                      },
                      {
                        name: 'didit',
                        type: 'object',
                        description:
                          'Didit BYO credentials (api_key / webhook_secret are write-only).',
                        nullable: true,
                        children: [
                          {
                            name: 'api_key',
                            type: 'string',
                            description:
                              'Didit application API key. Write-only: encrypted at rest; redacted (null) on retrieve.',
                            nullable: true,
                          },
                          {
                            name: 'workflow_id',
                            type: 'string',
                            description:
                              'Didit KYC workflow ID used for individual verification sessions.',
                            nullable: true,
                          },
                          {
                            name: 'kyb_workflow_id',
                            type: 'string',
                            description:
                              'Didit KYB workflow ID used for company / non-profit / government accounts. When unset, business accounts fall back to workflow_id.',
                            nullable: true,
                          },
                          {
                            name: 'webhook_secret',
                            type: 'string',
                            description:
                              'Didit webhook destination shared secret. Write-only: encrypted at rest; redacted (null) on retrieve.',
                            nullable: true,
                          },
                          {
                            name: 'api_key_set',
                            type: 'boolean',
                            description:
                              '<strong>Zoneless extension:</strong> True when an API key is stored (secrets are never returned).',
                          },
                          {
                            name: 'webhook_secret_set',
                            type: 'boolean',
                            description:
                              '<strong>Zoneless extension:</strong> True when a webhook secret is stored (secrets are never returned).',
                          },
                        ],
                      },
                      {
                        name: 'rules',
                        type: 'object',
                        description:
                          'Rules that promote IDV requirements onto connected accounts.',
                        nullable: true,
                        children: [
                          {
                            name: 'payout_volume_threshold_cents',
                            type: 'integer',
                            description:
                              'Default lifetime paid payout volume (cents) that promotes <code>individual.verification.document</code> to currently_due when no country override matches. null / omitted = no default threshold.',
                            nullable: true,
                          },
                          {
                            name: 'country_thresholds',
                            type: 'array of objects',
                            description:
                              'Per-country payout volume thresholds. First matching row for <code>account.country</code> wins over the default.',
                            nullable: true,
                            children: [
                              {
                                name: 'countries',
                                type: 'array of strings',
                                description:
                                  'ISO 3166-1 alpha-2 country codes this override applies to.',
                              },
                              {
                                name: 'payout_volume_threshold_cents',
                                type: 'integer',
                                description:
                                  'Lifetime paid payout volume (cents) that promotes document IDV.',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'terms_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Terms of Service page. Only present on platform accounts.",
                    nullable: true,
                  },
                  {
                    name: 'privacy_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Privacy Policy page. Only present on platform accounts.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'tos_acceptance',
                type: 'object',
                description:
                  'Details on the acceptance of the Zoneless Services Agreement by the account representative.',
                nullable: true,
                children: [
                  {
                    name: 'date',
                    type: 'timestamp',
                    description:
                      'The Unix timestamp marking when the account representative accepted their service agreement.',
                    nullable: true,
                  },
                  {
                    name: 'ip',
                    type: 'string',
                    description:
                      'The IP address from which the account representative accepted their service agreement.',
                    nullable: true,
                  },
                  {
                    name: 'service_agreement',
                    type: 'enum',
                    description: "The user's service agreement type.",
                    nullable: true,
                    enumValues: [
                      {
                        value: 'full',
                        description: 'The full Zoneless services agreement.',
                      },
                      {
                        value: 'recipient',
                        description:
                          'A limited agreement for recipient-only accounts.',
                      },
                    ],
                  },
                  {
                    name: 'user_agent',
                    type: 'string',
                    description:
                      'The user agent of the browser from which the account representative accepted their service agreement.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'The Zoneless account type. For most platforms, <code>express</code> is recommended.',
                enumValues: [
                  'standard',
                  {
                    value: 'express',
                    description:
                      'Zoneless-hosted onboarding and dashboard. Recommended for most platforms.',
                  },
                  {
                    value: 'custom',
                    description:
                      'Platform handles onboarding, Zoneless handles payouts. For advanced use cases.',
                  },
                  'none',
                ],
              },
              {
                name: 'managed',
                type: 'object',
                description:
                  '<strong>Zoneless extension:</strong> Managed-hosting metadata, set by the instance operator (operator mode only). When <code>disabled</code> is true, all API access for the platform and its connected accounts is rejected.',
                nullable: true,
                children: [
                  {
                    name: 'disabled',
                    type: 'boolean',
                    description:
                      'True if the instance operator has disabled this platform.',
                  },
                ],
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE ACCOUNT OBJECT',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create an account',
    description:
      'Creates a connected account for one of your users. For most use cases you only need to provide <code>country</code> and <code>email</code>; the onboarding flow collects the rest.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/create',
    endpoints: [{ method: 'POST', path: '/v1/accounts' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Quick start: ',
            text: 'For most use cases, you only need to provide <code>country</code> and <code>email</code>. The onboarding flow collects the rest.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'business_profile',
                type: 'object',
                description: 'Business information about the account.',
                children: [
                  {
                    name: 'mcc',
                    type: 'string',
                    description:
                      'The merchant category code for the account. MCCs classify businesses by type. Optional for USDC payout platforms, but available for record-keeping or compliance purposes.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'The customer-facing business name.',
                    nullable: true,
                  },
                  {
                    name: 'product_description',
                    type: 'string',
                    description:
                      "Internal-only description of the product sold by, or service provided by, the business. Useful for the platform's own risk assessment and record-keeping.",
                    nullable: true,
                  },
                  {
                    name: 'support_email',
                    type: 'string',
                    description:
                      'A publicly available email address for sending support issues to.',
                    nullable: true,
                  },
                  {
                    name: 'support_phone',
                    type: 'string',
                    description:
                      'A publicly available phone number to call with support issues.',
                    nullable: true,
                  },
                  {
                    name: 'support_url',
                    type: 'string',
                    description:
                      'A publicly available website for handling support issues.',
                    nullable: true,
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: "The business's publicly available website.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'business_type',
                type: 'enum',
                description:
                  'The business type. Most connected accounts are <code>individual</code>.',
                enumValues: [
                  'individual',
                  'company',
                  'non_profit',
                  'government_entity',
                ],
              },
              {
                name: 'capabilities',
                type: 'object',
                description:
                  'The capabilities requested for this account. Capabilities become <code>active</code> after the account completes onboarding.',
                children: [
                  {
                    name: 'transfers',
                    type: 'object',
                    description:
                      'The transfers capability allows your platform to send transfers to this account.',
                    children: [
                      {
                        name: 'requested',
                        type: 'boolean',
                        description:
                          'Passing <code>true</code> requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the <code>requirements</code> arrays.',
                      },
                    ],
                  },
                  {
                    name: 'usdc_payouts',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> The USDC payouts capability allows the account to receive USDC payouts to their Solana wallet.',
                    children: [
                      {
                        name: 'requested',
                        type: 'boolean',
                        description:
                          'Passing <code>true</code> requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the <code>requirements</code> arrays.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'controller',
                type: 'object',
                description:
                  'Configuration for account control. For most Express accounts you can omit this; sensible defaults are applied.',
                children: [
                  {
                    name: 'fees',
                    type: 'object',
                    description:
                      'Configuration for who pays fees for this account.',
                    children: [
                      {
                        name: 'payer',
                        type: 'enum',
                        description:
                          'The party responsible for paying fees on this account. Defaults to the payer for the type of the account.',
                        enumValues: [
                          'account',
                          'application',
                          'application_custom',
                          'application_express',
                        ],
                      },
                    ],
                  },
                  {
                    name: 'losses',
                    type: 'object',
                    description: 'Negative balance liability configuration.',
                    children: [
                      {
                        name: 'payments',
                        type: 'enum',
                        description:
                          'Who is liable for negative balances. Defaults to <code>application</code> (your platform).',
                        enumValues: [
                          'application',
                          {
                            value: 'zoneless',
                            description: '<strong>Zoneless extension:</strong>',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'requirement_collection',
                    type: 'enum',
                    description:
                      'Who is responsible for collecting the information this account is required to provide: your platform (<code>application</code>) or Zoneless (<code>zoneless</code>).',
                    enumValues: [
                      'application',
                      {
                        value: 'zoneless',
                        description: '<strong>Zoneless extension:</strong>',
                      },
                    ],
                  },
                  {
                    name: 'zoneless_dashboard',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Dashboard access configuration.',
                    children: [
                      {
                        name: 'type',
                        type: 'enum',
                        description:
                          'Dashboard access level. Defaults to <code>express</code>.',
                        required: true,
                        enumValues: [
                          {
                            value: 'express',
                            description:
                              'The Express Dashboard. Recommended for most accounts.',
                          },
                          'full',
                          {
                            value: 'none',
                            description:
                              'No dashboard. Your platform provides its own UI.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'country',
                type: 'string',
                description:
                  'The country in which the account holder resides, or in which the business is legally established, as an ISO 3166-1 alpha-2 country code.',
              },
              {
                name: 'default_currency',
                type: 'string',
                description:
                  'Currency code representing the default currency for the account. This is typically <code>usdc</code>.',
              },
              {
                name: 'email',
                type: 'string',
                description:
                  'The email address of the account holder. This is only to make the account easier to identify to you. The platform controls all communication with connected accounts.',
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
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'settings',
                type: 'object',
                description:
                  'Options for customizing how the account functions within Zoneless.',
                children: [
                  {
                    name: 'branding',
                    type: 'object',
                    description:
                      "Settings used to apply the account's branding to the dashboard and other Zoneless surfaces.",
                    children: [
                      {
                        name: 'icon',
                        type: 'string',
                        description:
                          'An icon for the account. Must be square and at least 128px x 128px.',
                        nullable: true,
                      },
                      {
                        name: 'logo',
                        type: 'string',
                        description:
                          'A logo for the account that will be used in the dashboard.',
                        nullable: true,
                      },
                      {
                        name: 'primary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the primary branding color for this account, for example <code>#663399</code>.',
                        nullable: true,
                      },
                      {
                        name: 'secondary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the secondary branding color for this account.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'dashboard',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Settings used to configure the account within the dashboard.',
                    children: [
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The display name for this account. Used on the dashboard to differentiate between accounts.',
                        nullable: true,
                      },
                      {
                        name: 'timezone',
                        type: 'string',
                        description:
                          'The timezone used in the dashboard for this account, as an IANA Time Zone Database name.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'identity',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Identity verification (KYC) provider configuration. Only applicable for platform accounts.',
                    nullable: true,
                    children: [
                      {
                        name: 'didit',
                        type: 'object',
                        description:
                          "Credentials for the platform's own Didit account.",
                        nullable: true,
                        children: [
                          {
                            name: 'api_key',
                            type: 'string',
                            description:
                              'Didit application API key. Write-only: it is encrypted at rest and never returned.',
                            nullable: true,
                          },
                          {
                            name: 'kyb_workflow_id',
                            type: 'string',
                            description:
                              'Didit KYB workflow ID used for company, non-profit and government accounts. When unset, business accounts fall back to <code>workflow_id</code>.',
                            nullable: true,
                          },
                          {
                            name: 'webhook_secret',
                            type: 'string',
                            description:
                              'Didit webhook destination shared secret. Write-only: it is encrypted at rest and never returned.',
                            nullable: true,
                          },
                          {
                            name: 'workflow_id',
                            type: 'string',
                            description:
                              'Didit KYC workflow ID used for individual verification sessions.',
                            nullable: true,
                          },
                        ],
                      },
                      {
                        name: 'provider',
                        type: 'string',
                        description: 'Active identity verification provider.',
                        nullable: true,
                      },
                      {
                        name: 'rules',
                        type: 'object',
                        description:
                          'Rules that promote identity verification requirements onto connected accounts.',
                        nullable: true,
                        children: [
                          {
                            name: 'country_thresholds',
                            type: 'array of objects',
                            description:
                              "Per-country payout volume thresholds. The first row matching the account's country wins over the default.",
                            nullable: true,
                            children: [
                              {
                                name: 'countries',
                                type: 'array of strings',
                                description:
                                  'ISO 3166-1 alpha-2 country codes this override applies to.',
                                required: true,
                              },
                              {
                                name: 'payout_volume_threshold_cents',
                                type: 'integer',
                                description:
                                  'Lifetime paid payout volume, in cents, after which identity document verification becomes due.',
                                required: true,
                              },
                            ],
                          },
                          {
                            name: 'payout_volume_threshold_cents',
                            type: 'integer',
                            description:
                              'Default lifetime paid payout volume, in cents, after which identity document verification becomes due when no country override matches. Null or omitted means no default threshold.',
                            nullable: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'payouts',
                    type: 'object',
                    description: "Settings specific to the account's payouts.",
                    children: [
                      {
                        name: 'debit_negative_balances',
                        type: 'boolean',
                        description:
                          'Whether future payouts are reduced to recover negative balances.',
                        enumNote:
                          'A connected Solana wallet cannot be debited directly, so a negative balance is recovered by deducting from future payout amounts.',
                      },
                      {
                        name: 'schedule',
                        type: 'object',
                        description:
                          'Details on when funds from transfers are available, and when they are paid out to an external wallet.',
                        children: [
                          {
                            name: 'delay_days',
                            type: 'integer | string',
                            description:
                              'The number of days funds are held before being paid out. May also be set to <code>minimum</code>, representing the lowest available value for the account country. Default is <code>minimum</code>.',
                          },
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'How frequently available funds are paid out. One of <code>daily</code>, <code>manual</code>, <code>weekly</code>, or <code>monthly</code>. Default is <code>daily</code>.',
                            enumValues: [
                              'daily',
                              'weekly',
                              'monthly',
                              'manual',
                            ],
                          },
                          {
                            name: 'monthly_anchor',
                            type: 'integer',
                            description:
                              'The day of the month when available funds are paid out, specified as a number between 1 and 31. Required and applicable only if <code>interval</code> is <code>monthly</code>.',
                          },
                          {
                            name: 'weekly_anchor',
                            type: 'enum',
                            description:
                              'The day of the week when available funds are paid out. Required and applicable only if <code>interval</code> is <code>weekly</code>.',
                            enumValues: [
                              'monday',
                              'tuesday',
                              'wednesday',
                              'thursday',
                              'friday',
                              'saturday',
                              'sunday',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'statement_descriptor',
                        type: 'string',
                        description:
                          'An internal label for payouts from this account. Stored for reference; it does not appear on blockchain transactions.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'privacy_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Privacy Policy page, shown during connected account onboarding. Only applicable for platform accounts.",
                    nullable: true,
                  },
                  {
                    name: 'terms_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Terms of Service page, shown during connected account onboarding. Only applicable for platform accounts.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'tos_acceptance',
                type: 'object',
                description:
                  "Details on the account's acceptance of the Zoneless Services Agreement. This can only be updated for accounts where <code>controller.requirement_collection</code> is <code>application</code>, which includes Custom accounts. Defaults to a <code>full</code> service agreement when empty.",
                children: [
                  {
                    name: 'date',
                    type: 'integer',
                    description:
                      'The Unix timestamp marking when the account representative accepted their service agreement. Required if <code>ip</code> or <code>user_agent</code> is provided.',
                  },
                  {
                    name: 'ip',
                    type: 'string',
                    description:
                      'The IP address from which the account representative accepted their service agreement. Required if <code>date</code> or <code>user_agent</code> is provided.',
                  },
                  {
                    name: 'service_agreement',
                    type: 'enum',
                    description:
                      "The user's service agreement type. <code>full</code> is the full Zoneless services agreement; <code>recipient</code> is a limited agreement for recipient-only accounts.",
                    enumValues: ['full', 'recipient'],
                  },
                  {
                    name: 'user_agent',
                    type: 'string',
                    description:
                      'The user agent of the browser from which the account representative accepted their service agreement.',
                  },
                ],
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'The type of account to create. Defaults to <code>express</code> if not specified.',
                enumValues: [
                  'standard',
                  {
                    value: 'express',
                    description:
                      'Zoneless-hosted onboarding and dashboard. Recommended for most platforms.',
                  },
                  {
                    value: 'custom',
                    description:
                      'Your platform handles onboarding, and Zoneless handles payouts. For advanced use cases.',
                  },
                  'none',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an <code>Account</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/accounts' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "country": "US",\n    "email": "tom.jones@example.com",\n    "controller": {\n      "losses": {\n        "payments": "application"\n      },\n      "zoneless_dashboard": {\n        "type": "express"\n      }\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.create({\n  country: 'US',\n  email: 'tom.jones@example.com',\n  controller: {\n    losses: {\n      payments: 'application',\n    },\n    zoneless_dashboard: {\n      type: 'express',\n    },\n  },\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.create({\n  "country": "US",\n  "email": "tom.jones@example.com",\n  "controller": {\n    "losses": {"payments": "application"},\n    "zoneless_dashboard": {"type": "express"},\n  },\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->create([\n  'country' => 'US',\n  'email' => 'tom.jones@example.com',\n  'controller' => [\n    'losses' => ['payments' => 'application'],\n    'zoneless_dashboard' => ['type' => 'express'],\n  ],\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update an account',
    description:
      'Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/update',
    endpoints: [{ method: 'POST', path: '/v1/accounts/:account' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'business_profile',
                type: 'object',
                description: 'Business information about the account.',
                children: [
                  {
                    name: 'mcc',
                    type: 'string',
                    description:
                      'The merchant category code for the account. MCCs classify businesses by type. Optional for USDC payout platforms, but available for record-keeping or compliance purposes.',
                    nullable: true,
                  },
                  {
                    name: 'name',
                    type: 'string',
                    description: 'The customer-facing business name.',
                    nullable: true,
                  },
                  {
                    name: 'product_description',
                    type: 'string',
                    description:
                      "Internal-only description of the product sold by, or service provided by, the business. Useful for the platform's own risk assessment and record-keeping.",
                    nullable: true,
                  },
                  {
                    name: 'support_email',
                    type: 'string',
                    description:
                      'A publicly available email address for sending support issues to.',
                    nullable: true,
                  },
                  {
                    name: 'support_phone',
                    type: 'string',
                    description:
                      'A publicly available phone number to call with support issues.',
                    nullable: true,
                  },
                  {
                    name: 'support_url',
                    type: 'string',
                    description:
                      'A publicly available website for handling support issues.',
                    nullable: true,
                  },
                  {
                    name: 'url',
                    type: 'string',
                    description: "The business's publicly available website.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'business_type',
                type: 'enum',
                description:
                  'The business type. Most connected accounts are <code>individual</code>.',
                enumValues: [
                  'individual',
                  'company',
                  'non_profit',
                  'government_entity',
                ],
              },
              {
                name: 'capabilities',
                type: 'object',
                description:
                  'The capabilities requested for this account. Capabilities become <code>active</code> after the account completes onboarding.',
                children: [
                  {
                    name: 'transfers',
                    type: 'object',
                    description:
                      'The transfers capability allows your platform to send transfers to this account.',
                    children: [
                      {
                        name: 'requested',
                        type: 'boolean',
                        description:
                          'Passing <code>true</code> requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the <code>requirements</code> arrays.',
                      },
                    ],
                  },
                  {
                    name: 'usdc_payouts',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> The USDC payouts capability allows the account to receive USDC payouts to their Solana wallet.',
                    children: [
                      {
                        name: 'requested',
                        type: 'boolean',
                        description:
                          'Passing <code>true</code> requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the <code>requirements</code> arrays.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'default_currency',
                type: 'string',
                description:
                  'Currency code representing the default currency for the account. This is typically <code>usdc</code>.',
              },
              {
                name: 'email',
                type: 'string',
                description:
                  'The email address of the account holder. This is only to make the account easier to identify to you. The platform controls all communication with connected accounts.',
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
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'settings',
                type: 'object',
                description:
                  'Options for customizing how the account functions within Zoneless.',
                children: [
                  {
                    name: 'branding',
                    type: 'object',
                    description:
                      "Settings used to apply the account's branding to the dashboard and other Zoneless surfaces.",
                    children: [
                      {
                        name: 'icon',
                        type: 'string',
                        description:
                          'An icon for the account. Must be square and at least 128px x 128px.',
                        nullable: true,
                      },
                      {
                        name: 'logo',
                        type: 'string',
                        description:
                          'A logo for the account that will be used in the dashboard.',
                        nullable: true,
                      },
                      {
                        name: 'primary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the primary branding color for this account, for example <code>#663399</code>.',
                        nullable: true,
                      },
                      {
                        name: 'secondary_color',
                        type: 'string',
                        description:
                          'A CSS hex color value representing the secondary branding color for this account.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'dashboard',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Settings used to configure the account within the dashboard.',
                    children: [
                      {
                        name: 'display_name',
                        type: 'string',
                        description:
                          'The display name for this account. Used on the dashboard to differentiate between accounts.',
                        nullable: true,
                      },
                      {
                        name: 'timezone',
                        type: 'string',
                        description:
                          'The timezone used in the dashboard for this account, as an IANA Time Zone Database name.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'identity',
                    type: 'object',
                    description:
                      '<strong>Zoneless extension:</strong> Identity verification (KYC) provider configuration. Only applicable for platform accounts.',
                    nullable: true,
                    children: [
                      {
                        name: 'didit',
                        type: 'object',
                        description:
                          "Credentials for the platform's own Didit account.",
                        nullable: true,
                        children: [
                          {
                            name: 'api_key',
                            type: 'string',
                            description:
                              'Didit application API key. Write-only: it is encrypted at rest and never returned.',
                            nullable: true,
                          },
                          {
                            name: 'kyb_workflow_id',
                            type: 'string',
                            description:
                              'Didit KYB workflow ID used for company, non-profit and government accounts. When unset, business accounts fall back to <code>workflow_id</code>.',
                            nullable: true,
                          },
                          {
                            name: 'webhook_secret',
                            type: 'string',
                            description:
                              'Didit webhook destination shared secret. Write-only: it is encrypted at rest and never returned.',
                            nullable: true,
                          },
                          {
                            name: 'workflow_id',
                            type: 'string',
                            description:
                              'Didit KYC workflow ID used for individual verification sessions.',
                            nullable: true,
                          },
                        ],
                      },
                      {
                        name: 'provider',
                        type: 'string',
                        description: 'Active identity verification provider.',
                        nullable: true,
                      },
                      {
                        name: 'rules',
                        type: 'object',
                        description:
                          'Rules that promote identity verification requirements onto connected accounts.',
                        nullable: true,
                        children: [
                          {
                            name: 'country_thresholds',
                            type: 'array of objects',
                            description:
                              "Per-country payout volume thresholds. The first row matching the account's country wins over the default.",
                            nullable: true,
                            children: [
                              {
                                name: 'countries',
                                type: 'array of strings',
                                description:
                                  'ISO 3166-1 alpha-2 country codes this override applies to.',
                                required: true,
                              },
                              {
                                name: 'payout_volume_threshold_cents',
                                type: 'integer',
                                description:
                                  'Lifetime paid payout volume, in cents, after which identity document verification becomes due.',
                                required: true,
                              },
                            ],
                          },
                          {
                            name: 'payout_volume_threshold_cents',
                            type: 'integer',
                            description:
                              'Default lifetime paid payout volume, in cents, after which identity document verification becomes due when no country override matches. Null or omitted means no default threshold.',
                            nullable: true,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'payouts',
                    type: 'object',
                    description: "Settings specific to the account's payouts.",
                    children: [
                      {
                        name: 'debit_negative_balances',
                        type: 'boolean',
                        description:
                          'Whether future payouts are reduced to recover negative balances.',
                        enumNote:
                          'A connected Solana wallet cannot be debited directly, so a negative balance is recovered by deducting from future payout amounts.',
                      },
                      {
                        name: 'schedule',
                        type: 'object',
                        description:
                          'Details on when funds from transfers are available, and when they are paid out to an external wallet.',
                        children: [
                          {
                            name: 'delay_days',
                            type: 'integer | string',
                            description:
                              'The number of days funds are held before being paid out. May also be set to <code>minimum</code>, representing the lowest available value for the account country. Default is <code>minimum</code>.',
                          },
                          {
                            name: 'interval',
                            type: 'enum',
                            description:
                              'How frequently available funds are paid out. One of <code>daily</code>, <code>manual</code>, <code>weekly</code>, or <code>monthly</code>. Default is <code>daily</code>.',
                            enumValues: [
                              'daily',
                              'weekly',
                              'monthly',
                              'manual',
                            ],
                          },
                          {
                            name: 'monthly_anchor',
                            type: 'integer',
                            description:
                              'The day of the month when available funds are paid out, specified as a number between 1 and 31. Required and applicable only if <code>interval</code> is <code>monthly</code>.',
                          },
                          {
                            name: 'weekly_anchor',
                            type: 'enum',
                            description:
                              'The day of the week when available funds are paid out. Required and applicable only if <code>interval</code> is <code>weekly</code>.',
                            enumValues: [
                              'monday',
                              'tuesday',
                              'wednesday',
                              'thursday',
                              'friday',
                              'saturday',
                              'sunday',
                            ],
                          },
                        ],
                      },
                      {
                        name: 'statement_descriptor',
                        type: 'string',
                        description:
                          'An internal label for payouts from this account. Stored for reference; it does not appear on blockchain transactions.',
                        nullable: true,
                      },
                    ],
                  },
                  {
                    name: 'privacy_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Privacy Policy page, shown during connected account onboarding. Only applicable for platform accounts.",
                    nullable: true,
                  },
                  {
                    name: 'terms_url',
                    type: 'string',
                    description:
                      "<strong>Zoneless extension:</strong> URL to the platform's Terms of Service page, shown during connected account onboarding. Only applicable for platform accounts.",
                    nullable: true,
                  },
                ],
              },
              {
                name: 'tos_acceptance',
                type: 'object',
                description:
                  "Details on the account's acceptance of the Zoneless Services Agreement. This can only be updated for accounts where <code>controller.requirement_collection</code> is <code>application</code>, which includes Custom accounts. Defaults to a <code>full</code> service agreement when empty.",
                children: [
                  {
                    name: 'date',
                    type: 'integer',
                    description:
                      'The Unix timestamp marking when the account representative accepted their service agreement. Required if <code>ip</code> or <code>user_agent</code> is provided.',
                  },
                  {
                    name: 'ip',
                    type: 'string',
                    description:
                      'The IP address from which the account representative accepted their service agreement. Required if <code>date</code> or <code>user_agent</code> is provided.',
                  },
                  {
                    name: 'service_agreement',
                    type: 'enum',
                    description:
                      "The user's service agreement type. <code>full</code> is the full Zoneless services agreement; <code>recipient</code> is a limited agreement for recipient-only accounts.",
                    enumValues: ['full', 'recipient'],
                  },
                  {
                    name: 'user_agent',
                    type: 'string',
                    description:
                      'The user agent of the browser from which the account representative accepted their service agreement.',
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an <code>Account</code> object if the call succeeds. If the account ID does not exist or another issue occurs, this call raises an error. Some validations do not raise an error and populate the <code>requirements.errors</code> array instead.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/accounts/:account' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.update(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.update(\n  "acct_z_1Nv0FGQ9RKHgCVdK",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->update(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve an account',
    description: 'Retrieves the details of an account.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/retrieve',
    endpoints: [{ method: 'GET', path: '/v1/accounts/:account' }],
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
            text: 'Returns an <code>Account</code> object if the call succeeds. If the account ID does not exist, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/accounts/:account' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.retrieve('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.retrieve("acct_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->retrieve('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List all connected accounts',
    description:
      'Returns a list of accounts connected to your platform. This endpoint requires a platform API key.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/list',
    endpoints: [{ method: 'GET', path: '/v1/accounts' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [],
            moreAttributes: [
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return connected accounts that were created during the given date interval.',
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
              {
                name: 'status',
                type: 'enum',
                description:
                  '<strong>Zoneless extension:</strong> Only return connected accounts with this status.',
                enumValues: ['restricted', 'in_review', 'rejected', 'enabled'],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> accounts, starting after account <code>starting_after</code>. Each entry in the array is a separate <code>Account</code> object. If no more accounts are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/accounts' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/accounts?limit=3" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst accounts = await zoneless.accounts.list({\n  limit: 3,\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccounts = client.v1.accounts.list({"limit": 3})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$accounts = $zoneless->accounts->all(['limit' => 3]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/accounts",\n  "has_more": false,\n  "data": [\n    {\n      "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "object": "account",\n      "business_profile": {\n        "mcc": null,\n        "name": null,\n        "product_description": null,\n        "support_email": null,\n        "support_phone": null,\n        "support_url": null,\n        "url": null\n      },\n      "business_type": "individual",\n      "capabilities": {\n        "transfers": "pending",\n        "usdc_payouts": "pending"\n      },\n      "charges_enabled": false,\n      "controller": {\n        "fees": {\n          "payer": "application_express"\n        },\n        "is_controller": true,\n        "losses": {\n          "payments": "application"\n        },\n        "requirement_collection": "zoneless",\n        "zoneless_dashboard": {\n          "type": "express"\n        },\n        "type": "application"\n      },\n      "country": "US",\n      "created": 1704067200,\n      "default_currency": "usdc",\n      "details_submitted": false,\n      "email": "seller@example.com",\n      "external_accounts": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "total_count": 0,\n        "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n      },\n      "future_requirements": {\n        "alternatives": [],\n        "current_deadline": null,\n        "currently_due": [],\n        "disabled_reason": null,\n        "errors": [],\n        "eventually_due": [],\n        "past_due": [],\n        "pending_verification": []\n      },\n      "individual": {\n        "id": "person_z_1Nv0FGQ9RKHgCVdK",\n        "object": "person",\n        "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n        "address": null,\n        "created": 1704067200,\n        "dob": null,\n        "email": "seller@example.com",\n        "first_name": null,\n        "future_requirements": null,\n        "id_number_provided": false,\n        "last_name": null,\n        "metadata": {},\n        "phone": null,\n        "platform_account": "acct_z_Platform123abc",\n        "relationship": {\n          "representative": true\n        },\n        "requirements": null,\n        "ssn_last_4_provided": false,\n        "verification": {\n          "additional_document": null,\n          "details": null,\n          "details_code": null,\n          "document": {\n            "back": null,\n            "details": null,\n            "details_code": null,\n            "front": null\n          },\n          "status": "unverified"\n        }\n      },\n      "login_links": {\n        "object": "list",\n        "data": [],\n        "has_more": false,\n        "total_count": 0,\n        "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n      },\n      "metadata": {},\n      "payouts_enabled": false,\n      "platform_account": "acct_z_Platform123abc",\n      "requirements": {\n        "alternatives": [],\n        "current_deadline": null,\n        "currently_due": [\n          "business_profile.mcc",\n          "business_profile.url",\n          "external_account",\n          "individual.first_name",\n          "individual.last_name",\n          "tos_acceptance.date",\n          "tos_acceptance.ip"\n        ],\n        "disabled_reason": "requirements.past_due",\n        "errors": [],\n        "eventually_due": [\n          "business_profile.mcc",\n          "business_profile.url",\n          "external_account",\n          "individual.first_name",\n          "individual.last_name",\n          "tos_acceptance.date",\n          "tos_acceptance.ip"\n        ],\n        "past_due": [],\n        "pending_verification": []\n      },\n      "settings": {\n        "branding": {\n          "icon": null,\n          "logo": null,\n          "primary_color": null,\n          "secondary_color": null\n        },\n        "dashboard": {\n          "display_name": null,\n          "timezone": "Etc/UTC"\n        },\n        "payouts": {\n          "debit_negative_balances": true,\n          "schedule": {\n            "delay_days": 2,\n            "interval": "daily"\n          },\n          "statement_descriptor": null\n        }\n      },\n      "tos_acceptance": {\n        "date": null,\n        "ip": null,\n        "service_agreement": null,\n        "user_agent": null\n      },\n      "type": "express"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'delete',
    title: 'Delete an account',
    description: 'Deletes a connected account that you manage.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/delete',
    endpoints: [{ method: 'DELETE', path: '/v1/accounts/:account' }],
    sections: [
      {
        left: [
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an object with a <code>deleted</code> parameter if the call succeeds. If the account ID does not exist, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'DELETE', path: '/v1/accounts/:account' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X DELETE https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst deleted = await zoneless.accounts.del('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ndeleted = client.v1.accounts.delete("acct_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$deleted = $zoneless->accounts->delete('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "deleted": true\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'reject',
    title: 'Reject an account',
    description:
      'Rejects an account that you have flagged as suspicious. Only accounts where your platform is liable for negative account balances, which includes Custom and Express accounts, can be rejected, and only after all balances are zero.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/reject',
    endpoints: [{ method: 'POST', path: '/v1/accounts/:account/reject' }],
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
              {
                name: 'pause_payouts',
                type: 'boolean',
                description:
                  '<strong>Zoneless extension:</strong> When <code>true</code> (the default), payouts are paused as well. Payments are always paused on reject.',
              },
              {
                name: 'reason',
                type: 'enum',
                description:
                  'The reason for rejecting the account. Stored in <code>requirements.disabled_reason</code> as <code>rejected.{reason}</code>.',
                required: true,
                enumValues: [
                  'credit',
                  {
                    value: 'fraud',
                    description: '<strong>Zoneless extension:</strong>',
                  },
                  'fraud_no_intent_to_fulfill',
                  'fraud_other',
                  'fraud_payment_method_casher',
                  'fraud_payment_method_tester',
                  'other',
                  'terms_of_service',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an <code>Account</code> object with <code>payouts_enabled</code> and <code>charges_enabled</code> set to <code>false</code> on success. <code>requirements.disabled_reason</code> is set to <code>rejected.</code> followed by the reason, for example <code>rejected.fraud</code>. If the account ID does not exist, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/accounts/:account/reject' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/reject \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "reason": "fraud"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.reject(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  {\n    reason: 'fraud',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.reject("acct_z_1Nv0FGQ9RKHgCVdK", {"reason": "fraud"})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->reject(\n  'acct_z_1Nv0FGQ9RKHgCVdK',\n  ['reason' => 'fraud']\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'unreject',
    title: 'Unreject an account',
    description:
      'Unrejects an account that your platform rejected before. Payments and payouts are enabled again only if nothing else restricts them: one that you paused apart from the rejection stays paused.',
    stripeDocsUrl: 'https://docs.stripe.com/api/accounts/unreject',
    endpoints: [{ method: 'POST', path: '/v1/accounts/:account/unreject' }],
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
            text: 'Returns an <code>Account</code> object with <code>requirements.disabled_reason</code> no longer set to a rejection. If the account was not rejected by your platform, or the account ID does not exist, this call raises an error.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/accounts/:account/unreject',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/unreject \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.unreject('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.unreject("acct_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->unreject('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve-current',
    title: 'Retrieve your own account',
    description: 'Retrieves the account that the API key belongs to.',
    endpoints: [{ method: 'GET', path: '/v1/accounts/me' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Zoneless extension: ',
            text: 'This endpoint is specific to Zoneless. Use it to find out which account an API key belongs to.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          { type: 'paragraph', text: 'No parameters.' },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the <code>Account</code> object of the API key.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'GET', path: '/v1/accounts/me' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/accounts/me \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.retrieveCurrent();",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.retrieve_current()',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->retrieveCurrent();",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "object": "account",\n  "business_profile": {\n    "mcc": null,\n    "name": null,\n    "product_description": null,\n    "support_email": null,\n    "support_phone": null,\n    "support_url": null,\n    "url": null\n  },\n  "business_type": "individual",\n  "capabilities": {\n    "transfers": "pending",\n    "usdc_payouts": "pending"\n  },\n  "charges_enabled": false,\n  "controller": {\n    "fees": {\n      "payer": "application_express"\n    },\n    "is_controller": true,\n    "losses": {\n      "payments": "application"\n    },\n    "requirement_collection": "zoneless",\n    "zoneless_dashboard": {\n      "type": "express"\n    },\n    "type": "application"\n  },\n  "country": "US",\n  "created": 1704067200,\n  "default_currency": "usdc",\n  "details_submitted": false,\n  "email": "seller@example.com",\n  "external_accounts": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/external_accounts"\n  },\n  "future_requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [],\n    "disabled_reason": null,\n    "errors": [],\n    "eventually_due": [],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "individual": {\n    "id": "person_z_1Nv0FGQ9RKHgCVdK",\n    "object": "person",\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "address": null,\n    "created": 1704067200,\n    "dob": null,\n    "email": "seller@example.com",\n    "first_name": null,\n    "future_requirements": null,\n    "id_number_provided": false,\n    "last_name": null,\n    "metadata": {},\n    "phone": null,\n    "platform_account": "acct_z_Platform123abc",\n    "relationship": {\n      "representative": true\n    },\n    "requirements": null,\n    "ssn_last_4_provided": false,\n    "verification": {\n      "additional_document": null,\n      "details": null,\n      "details_code": null,\n      "document": {\n        "back": null,\n        "details": null,\n        "details_code": null,\n        "front": null\n      },\n      "status": "unverified"\n    }\n  },\n  "login_links": {\n    "object": "list",\n    "data": [],\n    "has_more": false,\n    "total_count": 0,\n    "url": "/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links"\n  },\n  "metadata": {},\n  "payouts_enabled": false,\n  "platform_account": "acct_z_Platform123abc",\n  "requirements": {\n    "alternatives": [],\n    "current_deadline": null,\n    "currently_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "disabled_reason": "requirements.past_due",\n    "errors": [],\n    "eventually_due": [\n      "business_profile.mcc",\n      "business_profile.url",\n      "external_account",\n      "individual.first_name",\n      "individual.last_name",\n      "tos_acceptance.date",\n      "tos_acceptance.ip"\n    ],\n    "past_due": [],\n    "pending_verification": []\n  },\n  "settings": {\n    "branding": {\n      "icon": null,\n      "logo": null,\n      "primary_color": null,\n      "secondary_color": null\n    },\n    "dashboard": {\n      "display_name": null,\n      "timezone": "Etc/UTC"\n    },\n    "payouts": {\n      "debit_negative_balances": true,\n      "schedule": {\n        "delay_days": 2,\n        "interval": "daily"\n      },\n      "statement_descriptor": null\n    }\n  },\n  "tos_acceptance": {\n    "date": null,\n    "ip": null,\n    "service_agreement": null,\n    "user_agent": null\n  },\n  "type": "express"\n}',
          },
        ],
      },
    ],
  },
];
