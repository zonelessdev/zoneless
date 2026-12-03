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
        A short machine-readable code
        """
        reason: Optional[str]
        """
        A human-readable message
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
            The document types the seller may present.
            """

        document: Document
        """
        Options for a document verification session.
        """
        _inner_class_types = {"document": Document}

    class ProvidedDetails(ZonelessObject):
        email: Optional[str]
        """
        Email address the seller can be reached at.
        """
        phone: Optional[str]
        """
        Phone number the seller can be reached at.
        """

    class Redaction(ZonelessObject):
        status: Literal["processing", "redacted"]
        """
        Whether redaction is still in progress or has finished.
        """

    id: str
    """
    Unique identifier (e.g. "vs_z...")
    """
    object: Literal["identity.verification_session"]
    """
    Always "identity.verification_session"
    """
    client_secret: Optional[str]
    """
    Client secret for modal/SDK flows; may be null for redirect-only
    """
    created: float
    """
    Unix timestamp when the session was created
    """
    last_error: Optional[LastError]
    """
    Most recent error, if any
    """
    last_verification_report: Optional[str]
    """
    ID of the last verification report, if any
    """
    livemode: bool
    """
    Whether the object exists in live mode
    """
    metadata: Dict[str, str]
    """
    Key-value pairs for storing additional information
    """
    options: Optional[Options]
    """
    Verification options
    """
    provided_details: Optional[ProvidedDetails]
    """
    Details collected before verification starts
    """
    redaction: Optional[Redaction]
    """
    Redaction status, if redacted
    """
    status: Literal["verified", "processing", "requires_action", "canceled", "requires_input"]
    """
    Current status of the verification
    """
    type: Literal["document", "id_number", "address", "verification_flow"]
    """
    Type of verification check
    """
    url: Optional[str]
    """
    Short-lived URL to redirect the user to the hosted verification flow. For Didit this is the Didit session URL.
    """
    related_account: str
    """
    Connected account this session verifies.
    """
    related_person: str
    """
    Person on the connected account this session verifies.
    """
    platform_account: str
    """
    Platform that owns this session.
    """
    provider: Literal["didit"]
    """
    Identity provider that fulfills this session.
    """
    provider_session_id: str
    """
    Provider's session ID (e.g. Didit session_id). Used for webhook correlation; not part of Stripe's public shape.
    """
    _inner_class_types = {"last_error": LastError, "options": Options, "provided_details": ProvidedDetails, "redaction": Redaction}
