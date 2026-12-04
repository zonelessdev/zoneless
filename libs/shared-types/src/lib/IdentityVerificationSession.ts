/**
 * Stripe-compatible Identity VerificationSession object.
 * @see https://docs.stripe.com/api/identity/verification_sessions/object
 */

export type IdentityVerificationSessionType =
  | 'document'
  | 'id_number'
  | 'address'
  | 'verification_flow';

export type IdentityVerificationSessionStatus =
  | 'requires_input'
  | 'processing'
  | 'verified'
  | 'canceled'
  | 'requires_action';

export interface IdentityVerificationSessionLastError {
  /** A short machine-readable string giving the reason for the error. */
  code: string | null;
  /**
   * A human-readable message giving the reason for the error. These messages can be shown to the seller.
   */
  reason: string | null;
}

export interface IdentityVerificationSessionProvidedDetails {
  /**
   * Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.
   */
  email?: string | null;
  /** Phone number the seller can be reached at. Must be 32 characters or fewer. */
  phone?: string | null;
}

export interface IdentityVerificationSessionOptions {
  /** Options for a document verification session. */
  document?: {
    /** Whether the seller must capture the document with a camera instead of uploading a file. */
    require_live_capture?: boolean;
    /** Whether the seller must take a selfie that matches the photo on the document. */
    require_matching_selfie?: boolean;
    /** The document types the seller may present. Defaults to all supported types. */
    allowed_types?: Array<'driving_license' | 'id_card' | 'passport'>;
  };
}

export interface IdentityVerificationSessionRedaction {
  /**
   * Whether the session has been redacted.
   * @value redacted The session has been redacted.
   */
  status: 'processing' | 'redacted';
}

/**
 * Identity VerificationSession — tracks a KYC check from create through result.
 * The `url` field is the provider-hosted verification link (e.g. Didit).
 */
export interface IdentityVerificationSession {
  /**
   * Unique identifier for the object. Zoneless verification session IDs are prefixed with `vs_z_`.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value. Always `identity.verification_session`.
   */
  object: 'identity.verification_session';

  /**
   * A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.
   */
  client_reference_id: string | null;

  /**
   * A short-lived secret that lets your client open the verification flow without your secret key. Zoneless returns the provider session token, or `null` once the session is canceled or redacted.
   */
  client_secret: string | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;

  /** The most recent error that occurred during the verification. */
  last_error: IdentityVerificationSessionLastError | null;

  /**
   * ID of the most recent verification report. Zoneless returns `null`: the outcome of the check is reported through `status` and the session webhook events.
   */
  last_verification_report: string | null;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string>;

  /** A set of options for the verification session. */
  options: IdentityVerificationSessionOptions | null;

  /**
   * Details about the seller that the provider already has, so the seller is not asked for them again.
   */
  provided_details: IdentityVerificationSessionProvidedDetails | null;

  /**
   * Redaction status of the session. Zoneless sets `redacted` as soon as the request succeeds, and never reports a redaction in progress.
   */
  redaction: IdentityVerificationSessionRedaction | null;

  /**
   * The status of the verification session. Zoneless never sets `requires_action`.
   * @value requires_input The verification has not been completed. Either the seller has not yet finished the flow, or the provider asked for another attempt.
   * @value processing The provider is reviewing the submitted documents or the seller is midway through the flow.
   * @value verified The verification check passed and the seller is verified.
   * @value canceled The session was canceled and can no longer be used.
   */
  status: IdentityVerificationSessionStatus;

  /**
   * The type of verification check. Defaults to `document`. The check the seller completes follows the workflow configured for your platform, which is the KYB workflow when the account is a business and a KYB workflow is set.
   * @value document The seller presents a government-issued document such as a passport or driving license.
   * @value id_number The seller is verified against an ID number.
   * @value address The seller is verified against an address.
   * @value verification_flow The checks are picked by the provider workflow.
   */
  type: IdentityVerificationSessionType;

  /**
   * The URL for the hosted verification flow. Redirect the seller to this URL to start the check. Zoneless returns `null` once the session is canceled or redacted.
   */
  url: string | null;

  /**
   * The connected account this session verifies.
   * @zoneless_extension
   */
  related_account: string;

  /**
   * The person on the connected account this session verifies. Defaults to the account's individual.
   * @zoneless_extension
   */
  related_person: string;

  /**
   * The platform account that owns this session.
   * @zoneless_extension
   */
  platform_account: string;

  /**
   * The identity provider that fulfils this session.
   * @zoneless_extension
   * @value didit The session is fulfilled by Didit.
   */
  provider: 'didit';

  /**
   * The provider's own ID for this session. Use it to match a session against the provider's dashboard or webhook payloads.
   * @zoneless_extension
   */
  provider_session_id: string;
}
