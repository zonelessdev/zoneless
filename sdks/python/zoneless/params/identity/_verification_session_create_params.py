# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class VerificationSessionCreateParams(TypedDict):
    client_reference_id: NotRequired[str]
    """
    A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    options: NotRequired["VerificationSessionCreateParamsOptions"]
    """
    A set of options for the verification session.
    """
    provided_details: NotRequired["VerificationSessionCreateParamsProvidedDetails"]
    """
    Details about the seller, so the provider does not ask for them again.
    """
    related_account: str
    """
    The connected account to verify. A platform can verify any account it owns; a connected account can only verify itself.
    """
    related_person: NotRequired[str]
    """
    The person on the account to verify. Defaults to the account's individual.
    """
    return_url: NotRequired[str]
    """
    The URL the seller is redirected to when they finish or leave the verification flow.
    """
    type: NotRequired[Literal["document", "id_number", "address", "verification_flow"]]
    """
    The type of verification check. Defaults to `document`.
    """


class VerificationSessionCreateParamsOptions(TypedDict):
    document: NotRequired["VerificationSessionCreateParamsOptionsDocument"]
    """
    Options for a document verification session.
    """


class VerificationSessionCreateParamsOptionsDocument(TypedDict):
    allowed_types: NotRequired[List[Literal["driving_license", "id_card", "passport"]]]
    """
    The document types the seller may present. Defaults to all supported types.
    """
    require_live_capture: NotRequired[bool]
    """
    Whether the seller must capture the document with a camera instead of uploading a file.
    """
    require_matching_selfie: NotRequired[bool]
    """
    Whether the seller must take a selfie that matches the photo on the document.
    """


class VerificationSessionCreateParamsProvidedDetails(TypedDict):
    email: NotRequired[str]
    """
    Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.
    """
    phone: NotRequired[str]
    """
    Phone number the seller can be reached at. Must be 32 characters or fewer.
    """
