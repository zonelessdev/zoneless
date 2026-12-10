import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

const REQUESTED_DESCRIPTION =
  'Passing `true` requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable enums matching the Account types
// ─────────────────────────────────────────────────────────────────────────────

const AccountTypeEnum = z.enum(['standard', 'express', 'custom', 'none']);
const BusinessTypeEnum = z.enum([
  'individual',
  'company',
  'non_profit',
  'government_entity',
]);

// ─────────────────────────────────────────────────────────────────────────────
// Nested object schemas for create/update
// ─────────────────────────────────────────────────────────────────────────────

const BusinessProfileSchema = z
  .object({
    mcc: z
      .string()
      .max(4)
      .nullable()
      .describe(
        'The merchant category code for the account. MCCs classify businesses by type. Optional for USDC payout platforms, but available for record-keeping or compliance purposes.'
      ),
    name: z
      .string()
      .max(255)
      .nullable()
      .describe('The customer-facing business name.'),
    product_description: z
      .string()
      .max(40000)
      .nullable()
      .describe(
        "Internal-only description of the product sold by, or service provided by, the business. Useful for the platform's own risk assessment and record-keeping."
      ),
    support_email: z
      .string()
      .email()
      .nullable()
      .describe(
        'A publicly available email address for sending support issues to.'
      ),
    support_phone: z
      .string()
      .max(20)
      .nullable()
      .describe(
        'A publicly available phone number to call with support issues.'
      ),
    support_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .nullable()
      .describe('A publicly available website for handling support issues.'),
    url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .nullable()
      .describe("The business's publicly available website."),
  })
  .partial();

const CapabilitiesSchema = z
  .object({
    transfers: z
      .object({
        requested: z.boolean().describe(REQUESTED_DESCRIPTION),
      })
      .partial()
      .describe(
        'The transfers capability allows your platform to send transfers to this account.'
      ),
    usdc_payouts: z
      .object({
        requested: z.boolean().describe(REQUESTED_DESCRIPTION),
      })
      .partial()
      .meta({
        description:
          'The USDC payouts capability allows the account to receive USDC payouts to their Solana wallet.',
        'x-zoneless-extension': true,
      }),
  })
  .partial();

const TosAcceptanceSchema = z
  .object({
    date: z
      .number()
      .int()
      .positive()
      .describe(
        'The Unix timestamp marking when the account representative accepted their service agreement. Required if `ip` or `user_agent` is provided.'
      ),
    ip: z
      .string()
      .describe(
        'The IP address from which the account representative accepted their service agreement. Required if `date` or `user_agent` is provided.'
      ),
    service_agreement: z
      .enum(['full', 'recipient'])
      .describe(
        "The user's service agreement type. `full` is the full Zoneless services agreement; `recipient` is a limited agreement for recipient-only accounts."
      ),
    user_agent: z
      .string()
      .describe(
        'The user agent of the browser from which the account representative accepted their service agreement.'
      ),
  })
  .partial();

const PayoutScheduleSchema = z
  .object({
    delay_days: z
      .union([z.number().int().min(0), z.literal('minimum')])
      .describe(
        'The number of days funds are held before being paid out. May also be set to `minimum`, representing the lowest available value for the account country. Default is `minimum`.'
      ),
    interval: z
      .enum(['daily', 'weekly', 'monthly', 'manual'])
      .describe(
        'How frequently available funds are paid out. One of `daily`, `manual`, `weekly`, or `monthly`. Default is `daily`.'
      ),
    monthly_anchor: z
      .number()
      .int()
      .min(1)
      .max(31)
      .describe(
        'The day of the month when available funds are paid out, specified as a number between 1 and 31. Required and applicable only if `interval` is `monthly`.'
      ),
    weekly_anchor: z
      .enum([
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
        'sunday',
      ])
      .describe(
        'The day of the week when available funds are paid out. Required and applicable only if `interval` is `weekly`.'
      ),
  })
  .partial();

const PayoutSettingsSchema = z
  .object({
    debit_negative_balances: z
      .boolean()
      .describe(
        'Whether future payouts are reduced to recover negative balances.\n\nA connected Solana wallet cannot be debited directly, so a negative balance is recovered by deducting from future payout amounts.'
      ),
    schedule: PayoutScheduleSchema.describe(
      'Details on when funds from transfers are available, and when they are paid out to an external wallet.'
    ),
    statement_descriptor: z
      .string()
      .max(22)
      .nullable()
      .describe(
        'An internal label for payouts from this account. Stored for reference; it does not appear on blockchain transactions.'
      ),
  })
  .partial();

const BrandingSettingsSchema = z
  .object({
    icon: z
      .string()
      .nullable()
      .describe(
        'An icon for the account. Must be square and at least 128px x 128px.'
      ),
    logo: z
      .string()
      .nullable()
      .describe('A logo for the account that will be used in the dashboard.'),
    primary_color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .describe(
        'A CSS hex color value representing the primary branding color for this account, for example `#663399`.'
      ),
    secondary_color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .describe(
        'A CSS hex color value representing the secondary branding color for this account.'
      ),
  })
  .partial();

const DashboardSettingsSchema = z
  .object({
    display_name: z
      .string()
      .max(255)
      .nullable()
      .describe(
        'The display name for this account. Used on the dashboard to differentiate between accounts.'
      ),
    timezone: z
      .string()
      .max(100)
      .nullable()
      .describe(
        'The timezone used in the dashboard for this account, as an IANA Time Zone Database name.'
      ),
  })
  .partial();

const IdentityDiditSettingsSchema = z
  .object({
    api_key: z
      .string()
      .min(1)
      .max(512)
      .nullable()
      .describe(
        'Didit application API key. Write-only: it is encrypted at rest and never returned.'
      ),
    workflow_id: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .describe(
        'Didit KYC workflow ID used for individual verification sessions.'
      ),
    kyb_workflow_id: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .describe(
        'Didit KYB workflow ID used for company, non-profit and government accounts. When unset, business accounts fall back to `workflow_id`.'
      ),
    webhook_secret: z
      .string()
      .min(1)
      .max(512)
      .nullable()
      .describe(
        'Didit webhook destination shared secret. Write-only: it is encrypted at rest and never returned.'
      ),
  })
  .partial();

const IdentityCountryThresholdSchema = z.object({
  countries: z
    .array(
      z
        .string()
        .length(2, 'Country must be a 2-character ISO 3166-1 alpha-2 code')
        .transform((c) => c.toUpperCase())
    )
    .min(1, 'At least one country is required')
    .describe('ISO 3166-1 alpha-2 country codes this override applies to.'),
  payout_volume_threshold_cents: z
    .number()
    .int()
    .nonnegative()
    .describe(
      'Lifetime paid payout volume, in cents, after which identity document verification becomes due.'
    ),
});

const IdentityRulesSettingsSchema = z
  .object({
    payout_volume_threshold_cents: z
      .number()
      .int()
      .nonnegative()
      .nullable()
      .describe(
        'Default lifetime paid payout volume, in cents, after which identity document verification becomes due when no country override matches. Null or omitted means no default threshold.'
      ),
    country_thresholds: z
      .array(IdentityCountryThresholdSchema)
      .nullable()
      .describe(
        "Per-country payout volume thresholds. The first row matching the account's country wins over the default."
      ),
  })
  .partial()
  .superRefine((rules, ctx) => {
    const rows = rules.country_thresholds;
    if (!rows?.length) return;

    const seen = new Set<string>();
    for (let i = 0; i < rows.length; i++) {
      for (const code of rows[i].countries) {
        if (seen.has(code)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Country ${code} appears in more than one threshold override`,
            path: ['country_thresholds', i, 'countries'],
          });
        }
        seen.add(code);
      }
    }
  });

const IdentitySettingsSchema = z
  .object({
    provider: z
      .enum(['didit'])
      .nullable()
      .describe('Active identity verification provider.'),
    didit: IdentityDiditSettingsSchema.nullable().describe(
      "Credentials for the platform's own Didit account."
    ),
    rules: IdentityRulesSettingsSchema.nullable().describe(
      'Rules that promote identity verification requirements onto connected accounts.'
    ),
  })
  .partial();

const SettingsSchema = z
  .object({
    branding: BrandingSettingsSchema.describe(
      "Settings used to apply the account's branding to the dashboard and other Zoneless surfaces."
    ),
    dashboard: DashboardSettingsSchema.meta({
      description:
        'Settings used to configure the account within the dashboard.',
      'x-zoneless-extension': true,
    }),
    payouts: PayoutSettingsSchema.describe(
      "Settings specific to the account's payouts."
    ),
    identity: IdentitySettingsSchema.nullable().meta({
      description:
        'Identity verification (KYC) provider configuration. Only applicable for platform accounts.',
      'x-zoneless-extension': true,
    }),
    terms_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .nullable()
      .meta({
        description:
          "URL to the platform's Terms of Service page, shown during connected account onboarding. Only applicable for platform accounts.",
        'x-zoneless-extension': true,
      }),
    privacy_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .nullable()
      .meta({
        description:
          "URL to the platform's Privacy Policy page, shown during connected account onboarding. Only applicable for platform accounts.",
        'x-zoneless-extension': true,
      }),
  })
  .partial();

const ControllerSchema = z
  .object({
    fees: z
      .object({
        payer: z
          .enum([
            'account',
            'application',
            'application_custom',
            'application_express',
          ])
          .optional()
          .describe(
            'The party responsible for paying fees on this account. Defaults to the payer for the type of the account.'
          ),
      })
      .describe('Configuration for who pays fees for this account.'),
    losses: z
      .object({
        payments: z
          .enum(['application', 'zoneless'])
          .optional()
          .meta({
            description:
              'Who is liable for negative balances. Defaults to `application` (your platform).',
            'x-zoneless-extension-values': ['zoneless'],
          }),
      })
      .describe('Negative balance liability configuration.'),
    requirement_collection: z.enum(['application', 'zoneless']).meta({
      description:
        'Who is responsible for collecting the information this account is required to provide: your platform (`application`) or Zoneless (`zoneless`).',
      'x-zoneless-extension-values': ['zoneless'],
    }),
    zoneless_dashboard: z
      .object({
        type: z.enum(['express', 'full', 'none']).meta({
          description: 'Dashboard access level. Defaults to `express`.',
          'x-enumDescriptions': {
            express: 'The Express Dashboard. Recommended for most accounts.',
            none: 'No dashboard. Your platform provides its own UI.',
          },
        }),
      })
      .meta({
        description: 'Dashboard access configuration.',
        'x-zoneless-extension': true,
      }),
  })
  .partial();

// ─────────────────────────────────────────────────────────────────────────────
/** Parameters accepted when both creating and updating an account. */
const AccountWritableFields = {
  email: z
    .string()
    .email('Email must be a valid email')
    .nullable()
    .describe(
      'The email address of the account holder. This is only to make the account easier to identify to you. The platform controls all communication with connected accounts.'
    ),
  business_type: BusinessTypeEnum.describe(
    'The business type. Most connected accounts are `individual`.'
  ),
  default_currency: z
    .string()
    .min(1, 'Currency must be provided')
    .describe(
      'Currency code representing the default currency for the account. This is typically `usdc`.'
    ),
  business_profile: BusinessProfileSchema.describe(
    'Business information about the account.'
  ),
  capabilities: CapabilitiesSchema.describe(
    'The capabilities requested for this account. Capabilities become `active` after the account completes onboarding.'
  ),
  tos_acceptance: TosAcceptanceSchema.describe(
    "Details on the account's acceptance of the Zoneless Services Agreement. This can only be updated for accounts where `controller.requirement_collection` is `application`, which includes Custom accounts. Defaults to a `full` service agreement when empty."
  ),
  settings: SettingsSchema.describe(
    'Options for customizing how the account functions within Zoneless.'
  ),
  metadata: MetadataSchema,
};

// Create Account Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating an account.
 * All fields are optional - defaults will be applied for missing fields.
 * @see https://docs.stripe.com/api/accounts/create
 */
export const CreateAccountSchema = z
  .object({
    ...AccountWritableFields,
    type: AccountTypeEnum.meta({
      description:
        'The type of account to create. Defaults to `express` if not specified.',
      'x-enumDescriptions': {
        express:
          'Zoneless-hosted onboarding and dashboard. Recommended for most platforms.',
        custom:
          'Your platform handles onboarding, and Zoneless handles payouts. For advanced use cases.',
      },
    }),
    country: z
      .string()
      .length(2, 'Country must be a 2-character ISO 3166-1 alpha-2 code')
      .describe(
        'The country in which the account holder resides, or in which the business is legally established, as an ISO 3166-1 alpha-2 country code.'
      ),
    controller: ControllerSchema.describe(
      'Configuration for account control. For most Express accounts you can omit this; sensible defaults are applied.'
    ),
  })
  .merge(ExpandableSchema)
  .partial();

export type CreateAccountInput = z.infer<typeof CreateAccountSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Account Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating an account.
 * All fields are optional - only provided fields will be updated.
 * Protected fields (id, object, created, charges_enabled, payouts_enabled, details_submitted)
 * are not included as they should not be directly updatable via API.
 * @see https://docs.stripe.com/api/accounts/update
 */
export const UpdateAccountSchema = z
  .object({
    ...AccountWritableFields,
  })
  .merge(ExpandableSchema)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdateAccountInput = z.infer<typeof UpdateAccountSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Reject Account Schema
// ─────────────────────────────────────────────────────────────────────────────

/** Why a platform rejects a connected account. */
const REJECTION_REASONS = [
  'credit',
  'fraud',
  'fraud_no_intent_to_fulfill',
  'fraud_other',
  'fraud_payment_method_casher',
  'fraud_payment_method_tester',
  'other',
  'terms_of_service',
] as const;

/**
 * Schema for rejecting an account.
 * @see https://docs.stripe.com/api/account/reject
 */
export const RejectAccountSchema = z.object({
  reason: z.enum(REJECTION_REASONS).meta({
    description:
      'The reason for rejecting the account. Stored in `requirements.disabled_reason` as `rejected.{reason}`.',
    'x-zoneless-extension-values': ['fraud'],
  }),
  pause_payouts: z.boolean().optional().meta({
    description:
      'When `true` (the default), payouts are paused as well. Payments are always paused on reject.',
    'x-zoneless-extension': true,
  }),
  ...ExpandableSchema.shape,
});

export type RejectAccountInput = z.infer<typeof RejectAccountSchema>;

/**
 * Schema for enabling or pausing payments (charges) on a connected account.
 */
export const SetChargesEnabledSchema = z.object({
  charges_enabled: z.boolean(),
});

export type SetChargesEnabledInput = z.infer<typeof SetChargesEnabledSchema>;

/**
 * Schema for enabling or pausing payouts on a connected account.
 */
export const SetPayoutsEnabledSchema = z.object({
  payouts_enabled: z.boolean(),
});

export type SetPayoutsEnabledInput = z.infer<typeof SetPayoutsEnabledSchema>;

/** disabled_reason values written by RejectAccount */
export const REJECTED_DISABLED_REASONS = REJECTION_REASONS.map(
  (reason) => `rejected.${reason}` as const
);

/** Status values accepted by GET /v1/accounts?status= (excluding "all") */
export const CONNECTED_ACCOUNT_STATUS_FILTERS = [
  'restricted',
  'in_review',
  'rejected',
  'enabled',
] as const;

export type ConnectedAccountStatusFilter =
  (typeof CONNECTED_ACCOUNT_STATUS_FILTERS)[number];

export type ConnectedAccountListStatus = 'all' | ConnectedAccountStatusFilter;

export function IsConnectedAccountStatusFilter(
  value: string | undefined
): value is ConnectedAccountStatusFilter {
  return (
    !!value &&
    (CONNECTED_ACCOUNT_STATUS_FILTERS as readonly string[]).includes(value)
  );
}

export function IsRejectedAccountReason(
  reason: string | null | undefined
): boolean {
  return typeof reason === 'string' && reason.startsWith('rejected.');
}

// ─────────────────────────────────────────────────────────────────────────────
// List Accounts Schema (SDK-specific, not from API)
// ─────────────────────────────────────────────────────────────────────────────

export const ListAccountsSchema = z
  .object({
    ...PaginationFields,
    status: z.enum(CONNECTED_ACCOUNT_STATUS_FILTERS).meta({
      description: 'Only return connected accounts with this status.',
      'x-zoneless-extension': true,
    }),
    created: CreatedFilterSchema.describe(
      'Only return connected accounts that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema)
  .partial();

export type ListAccountsInput = z.infer<typeof ListAccountsSchema>;
