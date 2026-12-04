import { Person } from './Person';
import { ExternalWallet } from './ExternalWallet';
import { LoginLink } from './LoginLink';

/**
 * Stripe-compatible Account object for Zoneless Connect.
 * @see https://docs.stripe.com/api/accounts/object
 */
export interface Account {
  /** Unique identifier for the object. Zoneless account IDs are prefixed with `acct_z_`. */
  id: string;

  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'account';

  /**
   * Business information about the account.
   */
  business_profile?: AccountBusinessProfile | null;

  /**
   * The business type. Most connected accounts are `individual`.
   * @value individual A person selling goods or services.
   * @value company A registered business entity.
   */
  business_type?: AccountBusinessType | null;

  /**
   * A hash containing the set of capabilities that was requested for this account and their associated states. Keys are names of capabilities. Values may be `active`, `inactive`, or `pending`.
   * @remarks **Difference from Stripe:** Zoneless has two capabilities: `transfers` and `usdc_payouts`. Stripe's payment method capabilities (card_payments, etc.) are not applicable since Zoneless uses USDC on Solana.
   */
  capabilities?: AccountCapabilities;

  /**
   * Whether the account can receive charges/payments. Defaults to `false` until the account completes onboarding.
   * @remarks **Difference from Stripe:** In Stripe, this indicates whether the account can process card payments. In Zoneless, this field is retained for API compatibility but is less relevant since Zoneless handles USDC payouts rather than card processing.
   */
  charges_enabled: boolean;

  /**
   * Configuration for who manages the account. For Express accounts, this is automatically configured.
   */
  controller?: AccountController;

  /** The account's country. */
  country: string;

  /**
   * Time at which the account was connected. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;

  /**
   * The default currency for the account. For Zoneless accounts, this is always `usdc`.
   * @remarks **Difference from Stripe:** Always `usdc` instead of fiat currency codes like `usd`.
   */
  default_currency: string;

  /**
   * Whether account details have been submitted. Accounts with Zoneless Dashboard access, which includes Express accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to an onboarding flow to finish submitting account details.
   */
  details_submitted: boolean;

  /**
   * An email address associated with the account. It's not used for authentication. This field is available for the platform to use for communication purposes.
   */
  email?: string | null;

  /**
   * External accounts (Solana wallets) currently attached to this account. External accounts are only returned for requests where `controller[is_controller]` is true.
   * @remarks **Difference from Stripe:** Contains Solana wallet addresses instead of bank accounts and debit cards. These wallets receive USDC payouts.
   */
  external_accounts?: AccountExternalAccounts;

  /**
   * Details about the upcoming new requirements for the account, including what information needs to be collected, verified, or reviewed, and by when.
   */
  future_requirements?: AccountFutureRequirements | null;

  /**
   * Information about the person represented by the account. This property is null unless `business_type` is set to `individual`. After you create an Account Link to start Zoneless Onboarding, only a subset of this property is returned for accounts where `controller.requirement_collection` is `zoneless`, which includes Express accounts.
   */
  individual?: Person | null;

  /**
   * Login links for accessing the Express dashboard. Only returned for Express accounts when `controller.is_controller` is true.
   * @remarks **Difference from Stripe:** This is included in the account response for convenience. In Stripe's API, login links must be created separately.
   * @zoneless_extension
   */
  login_links?: AccountLoginLinks;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string>;

  /** Whether the funds in this account can be paid out. */
  payouts_enabled: boolean;

  /**
   * Details about the requirements for the account, including what information needs to be collected, verified, or reviewed, and by when. After a requirement is collected, verified, or reviewed, it is considered resolved. Most requirements can be addressed programmatically, however, some must be completed through a form or challenge using the Zoneless Interface.
   */
  requirements?: AccountRequirements | null;

  /**
   * Options for customizing how the account functions within Zoneless.
   * @remarks **Difference from Stripe:** Zoneless settings are simpler since they focus on USDC payouts rather than card payments, invoices, and other Stripe-specific features.
   */
  settings?: AccountSettings | null;

  /** Details on the acceptance of the Zoneless Services Agreement by the account representative. */
  tos_acceptance?: AccountTosAcceptance | null;

  /**
   * The Zoneless account type. For most platforms, `express` is recommended.
   * @value express Zoneless-hosted onboarding and dashboard. Recommended for most platforms.
   * @value custom Platform handles onboarding, Zoneless handles payouts. For advanced use cases.
   */
  type?: AccountType;

  // ─────────────────────────────────────────────────────────────────────────────
  // Zoneless-specific extensions (not in Stripe API)
  // ─────────────────────────────────────────────────────────────────────────────

  /**
   * The platform account that owns this account. For connected accounts, this is the platform's account ID. For platform accounts, this is self-referential (equals the account's own `id`).
   * @zoneless_extension
   */
  platform_account: string;

  /**
   * Managed-hosting metadata, set by the instance operator (operator mode only).
   * When `disabled` is true, all API access for the platform and its
   * connected accounts is rejected.
   * @zoneless_extension
   */
  managed?: AccountManaged | null;
}

/**
 * Managed-hosting metadata set via the operator API.
 * @zoneless_extension
 */
export interface AccountManaged {
  /** True if the instance operator has disabled this platform */
  disabled: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Account Type Enums
// ─────────────────────────────────────────────────────────────────────────────

export type AccountType = 'standard' | 'express' | 'custom' | 'none';

export type AccountBusinessType =
  | 'individual'
  | 'company'
  | 'non_profit'
  | 'government_entity';

// ─────────────────────────────────────────────────────────────────────────────
// Business Profile
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountBusinessProfile {
  /**
   * The merchant category code for the account. MCCs classify businesses by type. This field is optional for USDC payout platforms but available for record-keeping or compliance purposes.
   */
  mcc?: string | null;

  /** The customer-facing business name. */
  name?: string | null;

  /**
   * Internal-only description of the product sold or service provided by the business. Useful for the platform's own risk assessment and record-keeping.
   */
  product_description?: string | null;

  /** A publicly available email address for sending support issues to. */
  support_email?: string | null;

  /** A publicly available phone number to call with support issues. */
  support_phone?: string | null;

  /** A publicly available website for handling support issues. */
  support_url?: string | null;

  /** The business's publicly available website. */
  url?: string | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Capabilities
// ─────────────────────────────────────────────────────────────────────────────

export type CapabilityStatus = 'active' | 'inactive' | 'pending';

export interface AccountCapabilities {
  /**
   * The status of the transfers capability, or whether your platform can transfer funds to the account.
   */
  transfers?: CapabilityStatus;

  /**
   * The status of the USDC payouts capability, or whether the account can receive USDC payouts to their Solana wallet.
   * @zoneless_extension
   */
  usdc_payouts?: CapabilityStatus;
}

// ─────────────────────────────────────────────────────────────────────────────
// Controller
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountController {
  /** `true` if your platform controls this account. */
  is_controller?: boolean;

  /**
   * The controller type.
   * @value application Your platform controls the account.
   */
  type?: 'application' | 'account';

  /**
   * A hash of configuration for who pays Zoneless fees for product usage on this account.
   */
  fees?: {
    /**
     * A value indicating the responsible payer of fees.
     * - account: The account is responsible for paying Zoneless fees
     * - application: The Connect application is responsible for Zoneless fees
     * - application_custom: The application is responsible for fees matching Custom account behavior
     * - application_express: The application is responsible for fees matching Express account behavior
     */
    payer:
      | 'account'
      | 'application'
      | 'application_custom'
      | 'application_express';
  };

  /**
   * A hash of configuration for products that have negative balance liability.
   */
  losses?: {
    /**
     * A value indicating who is liable for losses
     * @zoneless_extension_value zoneless
     */
    payments: 'application' | 'zoneless';
  };

  /**
   * Who collects onboarding requirements.
   * @value zoneless Requirements are collected via the Zoneless Express dashboard (recommended).
   * @value application Your platform collects requirements via its own UI.
   * @zoneless_extension_value zoneless
   */
  requirement_collection?: 'application' | 'zoneless';

  /**
   * Dashboard access configuration.
   * @zoneless_extension
   */
  zoneless_dashboard?: {
    /**
     * The dashboard this account has access to.
     * @value express The Express Dashboard (recommended for most accounts).
     * @value none No Zoneless dashboard. Platform provides its own UI.
     */
    type: 'express' | 'full' | 'none';
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Requirements
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Alternative fields that can be provided to resolve requirements.
 */
export interface AccountRequirementAlternative {
  /** Fields that can be provided to resolve all fields in `original_fields_due`. */
  alternative_fields_due: string[];

  /** Fields that are due and can be resolved by providing all fields in `alternative_fields_due`. */
  original_fields_due: string[];
}

export interface AccountRequirements {
  /**
   * Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again.
   */
  alternatives?: AccountRequirementAlternative[];

  /**
   * Date by which the fields in `currently_due` must be collected to keep the account enabled. These fields may disable the account sooner if the next threshold is reached before they are collected.
   * @timestamp
   */
  current_deadline?: number | null;

  /**
   * Fields that need to be resolved to keep the account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.
   */
  currently_due?: string[];

  /**
   * If the account is disabled, this describes why (e.g., `requirements.past_due`, `rejected.fraud`).
   */
  disabled_reason?: string | null;

  /** Details about validation failures that need to be resolved. */
  errors?: AccountRequirementError[];

  /**
   * Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.
   */
  eventually_due?: string[];

  /**
   * Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the account.
   */
  past_due?: string[];

  /**
   * Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`.
   */
  pending_verification?: string[];
}

export interface AccountRequirementError {
  /** The error code (e.g., `information_missing`, `invalid_value_other`). */
  code: string;

  /** A human-readable description of the error. */
  reason: string;

  /** The field that needs to be fixed. */
  requirement: string;
}

export interface AccountFutureRequirements {
  /**
   * Fields that are due and can be resolved by providing the corresponding alternative fields instead.
   */
  alternatives?: AccountRequirementAlternative[];

  /**
   * Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty.
   * @timestamp
   */
  current_deadline?: number | null;

  /** Fields that need to be resolved to keep the account enabled. */
  currently_due?: string[];

  /** If the account will be disabled when these requirements take effect, this describes why. */
  disabled_reason?: string | null;

  /**
   * Details about validation and verification failures for `due` requirements that must be resolved.
   */
  errors?: AccountRequirementError[];

  /** Fields you must collect when all thresholds are reached. */
  eventually_due?: string[];

  /** Fields that haven't been resolved by `requirements.current_deadline`. */
  past_due?: string[];

  /**
   * Fields that are being reviewed, or might become required depending on the results of a review.
   */
  pending_verification?: string[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Settings
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountSettings {
  /** Settings used to apply the account's branding to the dashboard and other Zoneless surfaces. */
  branding?: AccountBrandingSettings;

  /**
   * Settings used to configure the account within the Zoneless dashboard.
   */
  dashboard?: AccountDashboardSettings;

  /**
   * Settings specific to the account's payouts.
   */
  payouts?: AccountPayoutSettings;

  /**
   * Identity verification provider credentials and threshold rules.
   * Only applicable for platform accounts. Secrets are write-only.
   * @zoneless_extension
   */
  identity?: AccountIdentitySettings | null;

  /**
   * URL to the platform's Terms of Service page. Only present on platform accounts.
   * @zoneless_extension
   */
  terms_url?: string | null;

  /**
   * URL to the platform's Privacy Policy page. Only present on platform accounts.
   * @zoneless_extension
   */
  privacy_url?: string | null;
}

/**
 * Platform identity / KYC provider configuration.
 * @zoneless_extension
 */
export interface AccountIdentitySettings {
  /** Active identity verification provider */
  provider?: 'didit' | null;

  /** Didit BYO credentials (api_key / webhook_secret are write-only) */
  didit?: AccountIdentityDiditSettings | null;

  /** Rules that promote IDV requirements onto connected accounts */
  rules?: AccountIdentityRulesSettings | null;
}

export interface AccountIdentityDiditSettings {
  /**
   * Didit application API key.
   * Write-only: encrypted at rest; redacted (null) on retrieve.
   */
  api_key?: string | null;

  /** Didit KYC workflow ID used for individual verification sessions */
  workflow_id?: string | null;

  /**
   * Didit KYB workflow ID used for company / non-profit / government accounts.
   * When unset, business accounts fall back to workflow_id.
   */
  kyb_workflow_id?: string | null;

  /**
   * Didit webhook destination shared secret.
   * Write-only: encrypted at rest; redacted (null) on retrieve.
   */
  webhook_secret?: string | null;

  /**
   * True when an API key is stored (secrets are never returned).
   * @zoneless_extension
   */
  api_key_set?: boolean;

  /**
   * True when a webhook secret is stored (secrets are never returned).
   * @zoneless_extension
   */
  webhook_secret_set?: boolean;
}

export interface AccountIdentityRulesSettings {
  /**
   * Default lifetime paid payout volume (cents) that promotes
   * `individual.verification.document` to currently_due when no country
   * override matches. null / omitted = no default threshold.
   * @integer
   */
  payout_volume_threshold_cents?: number | null;

  /**
   * Per-country payout volume thresholds. First matching row for
   * `account.country` wins over the default.
   */
  country_thresholds?: AccountIdentityCountryThreshold[] | null;
}

export interface AccountIdentityCountryThreshold {
  /** ISO 3166-1 alpha-2 country codes this override applies to */
  countries: string[];

  /**
   * Lifetime paid payout volume (cents) that promotes document IDV
   * @integer
   */
  payout_volume_threshold_cents: number;
}

export interface AccountBrandingSettings {
  /** An icon for the account. Must be square and at least 128px x 128px. */
  icon?: string | null;

  /** A logo for the account that will be used in the dashboard. */
  logo?: string | null;

  /** A CSS hex color value representing the primary branding color for this account. */
  primary_color?: string | null;

  /** A CSS hex color value representing the secondary branding color for this account. */
  secondary_color?: string | null;
}

export interface AccountDashboardSettings {
  /**
   * The display name for this account.
   * This is used on the Zoneless Dashboard to differentiate between accounts.
   */
  display_name?: string | null;

  /**
   * The timezone used in the Zoneless Dashboard for this account.
   * A list of possible time zone values is maintained at the IANA Time Zone Database.
   */
  timezone?: string | null;
}

export interface AccountPayoutSettings {
  /**
   * A Boolean indicating whether Zoneless should deduct future payouts to recover negative balances. The default value is `false` when `controller.requirement_collection` is `application`, which includes Custom accounts, otherwise `true`.
   * @remarks **Difference from Stripe:** Unlike bank accounts, Zoneless cannot directly debit a connected Solana wallet. Instead, negative balances are recovered by deducting from future payout amounts.
   */
  debit_negative_balances?: boolean;

  /**
   * Details on when funds from transfers are available, and when they are paid out to an external wallet.
   */
  schedule?: AccountPayoutSchedule;

  /**
   * An internal label for payouts from this account. This is stored for reference purposes but does not appear on blockchain transactions.
   * @remarks **Difference from Stripe:** Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility and internal record-keeping.
   */
  statement_descriptor?: string | null;
}

export interface AccountPayoutSchedule {
  /**
   * The number of days funds are held before being paid out.
   * @integer
   */
  delay_days?: number | 'minimum';

  /**
   * How frequently funds will be paid out.
   * @value manual Payouts only created via API call.
   */
  interval?: 'daily' | 'weekly' | 'monthly' | 'manual';

  /**
   * The day of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.
   * @integer
   */
  monthly_anchor?: number;

  /** The day of the week funds will be paid out. Only shown if `interval` is weekly. */
  weekly_anchor?:
    | 'monday'
    | 'tuesday'
    | 'wednesday'
    | 'thursday'
    | 'friday'
    | 'saturday'
    | 'sunday';
}

// ─────────────────────────────────────────────────────────────────────────────
// External Accounts (Wallets)
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountExternalAccounts {
  /**
   * String representing the object's type. Objects of the same type share the same value. Always has the value `list`.
   */
  object: 'list';

  /**
   * The list contains all external wallets that have been attached to the Zoneless account. These are Solana wallet addresses that can receive USDC payouts.
   */
  data: ExternalWallet[];

  /** True if this list has another page of items after this one that can be fetched. */
  has_more: boolean;

  /**
   * The total number of external accounts attached to the account.
   * @integer
   * @zoneless_extension
   */
  total_count: number;

  /** The URL where this list can be accessed. */
  url: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Login Links
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountLoginLinks {
  /** String representing the object's type. Always has the value `list`. */
  object: 'list';

  /** The list of login link objects. */
  data: LoginLink[];

  /** True if this list has another page of items after this one that can be fetched. */
  has_more: boolean;

  /**
   * The total number of login links.
   * @integer
   */
  total_count: number;

  /** The URL where this list can be accessed. */
  url: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// TOS Acceptance
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountTosAcceptance {
  /**
   * The Unix timestamp marking when the account representative accepted their service agreement.
   * @timestamp
   */
  date?: number | null;

  /** The IP address from which the account representative accepted their service agreement. */
  ip?: string | null;

  /**
   * The user's service agreement type.
   * @value full The full Zoneless services agreement.
   * @value recipient A limited agreement for recipient-only accounts.
   */
  service_agreement?: 'full' | 'recipient' | null;

  /**
   * The user agent of the browser from which the account representative accepted their service agreement.
   */
  user_agent?: string | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Delete Response
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountDeletedResponse {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. */
  object: 'account';
  /** Always true for a deleted object. */
  deleted: true;
}
