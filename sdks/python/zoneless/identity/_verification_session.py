# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class VerificationSession(ZonelessObject):
    """
    Identity VerificationSession — tracks a KYC check from create through result. The `url` field is the provider-hosted verification link (e.g. Didit).
    """
    OBJECT_NAME: ClassVar[Literal["identity.verification_session"]] = "identity.verification_session"
    class LastError(ZonelessObject):
        code: Optional[str]
        """
        A short machine-readable string giving the reason for the error.
        """
        reason: Optional[str]
        """
        A human-readable message giving the reason for the error. These messages can be shown to the seller.
        """

    class Options(ZonelessObject):
        class Document(ZonelessObject):
            require_live_capture: bool
            """
            Whether the seller must capture the document with a camera instead of uploading a file.
            """
            require_matching_selfie: bool
            """
            Whether the seller must take a selfie that matches the photo on the document.
            """
            allowed_types: List[Literal["driving_license", "id_card", "passport"]]
            """
            The document types the seller may present. Defaults to all supported types.
            """

        document: Document
        """
        Options for a document verification session.
        """
        _inner_class_types = {"document": Document}

    class ProvidedDetails(ZonelessObject):
        email: Optional[str]
        """
        Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.
        """
        phone: Optional[str]
        """
        Phone number the seller can be reached at. Must be 32 characters or fewer.
        """

    class Redaction(ZonelessObject):
        status: Literal["processing", "redacted"]
        """
        Whether the session has been redacted.
        """

    id: str
    """
    Unique identifier for the object. Zoneless verification session IDs are prefixed with `vs_z_`.
    """
    object: Literal["identity.verification_session"]
    """
    String representing the object's type. Objects of the same type share the same value. Always `identity.verification_session`.
    """
    client_reference_id: Optional[str]
    """
    A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.
    """
    client_secret: Optional[str]
    """
    A short-lived secret that lets your client open the verification flow without your secret key. Zoneless returns the provider session token, or `null` once the session is canceled or redacted.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    last_error: Optional[LastError]
    """
    The most recent error that occurred during the verification.
    """
    last_verification_report: Optional[str]
    """
    ID of the most recent verification report. Zoneless returns `null`: the outcome of the check is reported through `status` and the session webhook events.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    options: Optional[Options]
    """
    A set of options for the verification session.
    """
    provided_details: Optional[ProvidedDetails]
    """
    Details about the seller that the provider already has, so the seller is not asked for them again.
    """
    redaction: Optional[Redaction]
    """
    Redaction status of the session. Zoneless sets `redacted` as soon as the request succeeds, and never reports a redaction in progress.
    """
    status: Literal["requires_input", "processing", "verified", "canceled", "requires_action"]
    """
    The status of the verification session. Zoneless never sets `requires_action`.
    """
    type: Literal["document", "id_number", "address", "verification_flow"]
    """
    The type of verification check. Defaults to `document`. The check the seller completes follows the workflow configured for your platform, which is the KYB workflow when the account is a business and a KYB workflow is set.
    """
    url: Optional[str]
    """
    The URL for the hosted verification flow. Redirect the seller to this URL to start the check. Zoneless returns `null` once the session is canceled or redacted.
    """
    related_account: str
    """
    The connected account this session verifies.
    """
    related_person: str
    """
    The person on the connected account this session verifies. Defaults to the account's individual.
    """
    platform_account: str
    """
    The platform account that owns this session.
    """
    provider: Literal["didit"]
    """
    The identity provider that fulfils this session.
    """
    provider_session_id: str
    """
    The provider's own ID for this session. Use it to match a session against the provider's dashboard or webhook payloads.
    """
    _inner_class_types = {"last_error": LastError, "options": Options, "provided_details": ProvidedDetails, "redaction": Redaction}
