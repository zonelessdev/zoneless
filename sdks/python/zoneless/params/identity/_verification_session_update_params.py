# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class VerificationSessionUpdateParams(TypedDict):
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    options: NotRequired["VerificationSessionUpdateParamsOptions"]
    """
    A set of updated options for the verification session.
    """
    provided_details: NotRequired["VerificationSessionUpdateParamsProvidedDetails"]
    """
    Updated details about the seller.
    """


class VerificationSessionUpdateParamsOptions(TypedDict):
    document: NotRequired["VerificationSessionUpdateParamsOptionsDocument"]
    """
    Options for a document verification session.
    """


class VerificationSessionUpdateParamsOptionsDocument(TypedDict):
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


class VerificationSessionUpdateParamsProvidedDetails(TypedDict):
    email: NotRequired[str]
    """
    Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.
    """
    phone: NotRequired[str]
    """
    Phone number the seller can be reached at. Must be 32 characters or fewer.
    """
