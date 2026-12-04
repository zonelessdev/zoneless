<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Identity;

/**
 * Identity VerificationSession — tracks a KYC check from create through result.
 * The `url` field is the provider-hosted verification link (e.g. Didit).
 *
 * @property null|string $client_reference_id A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.
 * @property null|string $client_secret A short-lived secret that lets your client open the verification flow without your secret key. Zoneless returns the provider session token, or `null` once the session is canceled or redacted.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $id Unique identifier for the object. Zoneless verification session IDs are prefixed with `vs_z_`.
 * @property null|\Zoneless\ZonelessObject $last_error The most recent error that occurred during the verification.
 * @property null|string $last_verification_report ID of the most recent verification report. Zoneless returns `null`: the outcome of the check is reported through `status` and the session webhook events.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `identity.verification_session`.
 * @property null|\Zoneless\ZonelessObject $options A set of options for the verification session.
 * @property string $platform_account The platform account that owns this session.
 * @property null|\Zoneless\ZonelessObject $provided_details Details about the seller that the provider already has, so the seller is not asked for them again.
 * @property string $provider The identity provider that fulfils this session.
 * @property string $provider_session_id The provider's own ID for this session. Use it to match a session against the provider's dashboard or webhook payloads.
 * @property null|\Zoneless\ZonelessObject $redaction Redaction status of the session. Zoneless sets `redacted` as soon as the request succeeds, and never reports a redaction in progress.
 * @property string $related_account The connected account this session verifies.
 * @property string $related_person The person on the connected account this session verifies. Defaults to the account's individual.
 * @property string $status The status of the verification session. Zoneless never sets `requires_action`.
 * @property string $type The type of verification check. Defaults to `document`. The check the seller completes follows the workflow configured for your platform, which is the KYB workflow when the account is a business and a KYB workflow is set.
 * @property null|string $url The URL for the hosted verification flow. Redirect the seller to this URL to start the check. Zoneless returns `null` once the session is canceled or redacted.
 */
class VerificationSession extends \Zoneless\ApiResource
{
    public const OBJECT_NAME = 'identity.verification_session';
}
