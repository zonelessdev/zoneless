# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountPersonCreateParams(TypedDict):
    address: NotRequired["AccountPersonCreateParamsAddress"]
    """
    The person's address.
    """
    dob: NotRequired["AccountPersonCreateParamsDob"]
    """
    The person's date of birth.
    """
    email: NotRequired[str]
    """
    The person's email address. Maximum 800 characters.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    first_name: NotRequired[str]
    """
    The person's first name. Maximum 100 characters.
    """
    id_number: NotRequired[str]
    """
    The person's ID number, as appropriate for their country, such as a social security number in the U.S. The value is not stored; only a flag indicating it was provided is set.
    """
    last_name: NotRequired[str]
    """
    The person's last name. Maximum 100 characters.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    phone: NotRequired[str]
    """
    The person's phone number.
    """
    relationship: NotRequired["AccountPersonCreateParamsRelationship"]
    """
    The relationship that this person has with the account's legal entity.
    """
    ssn_last_4: NotRequired[str]
    """
    The last four digits of the person's Social Security number (U.S. only). The value is not stored; only a flag indicating it was provided is set.
    """
    verification: NotRequired["AccountPersonCreateParamsVerification"]
    """
    The person's verification documents.
    """


class AccountPersonCreateParamsAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village. Maximum 100 characters.
    """
    country: NotRequired[str]
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: NotRequired[str]
    """
    Address line 1, such as the street, PO Box, or company name. Maximum 200 characters.
    """
    line2: NotRequired[str]
    """
    Address line 2, such as the apartment, suite, unit, or building. Maximum 200 characters.
    """
    postal_code: NotRequired[str]
    """
    ZIP or postal code.
    """
    state: NotRequired[str]
    """
    State, county, province, or region (ISO 3166-2).
    """


class AccountPersonCreateParamsDob(TypedDict):
    day: int
    """
    The day of birth, between 1 and 31.
    """
    month: int
    """
    The month of birth, between 1 and 12.
    """
    year: int
    """
    The four-digit year of birth.
    """


class AccountPersonCreateParamsRelationship(TypedDict):
    authorizer: NotRequired[bool]
    """
    Whether the person is the authorizer of the account's representative.
    """
    director: NotRequired[bool]
    """
    Whether the person is a director of the account's legal entity.
    """
    executive: NotRequired[bool]
    """
    Whether the person has significant responsibility to control, manage, or direct the organization.
    """
    legal_guardian: NotRequired[bool]
    """
    Whether the person is the legal guardian of the account's representative.
    """
    owner: NotRequired[bool]
    """
    Whether the person is an owner of the account's legal entity.
    """
    percent_ownership: NotRequired[float]
    """
    The percent owned by the person of the account's legal entity.
    """
    representative: NotRequired[bool]
    """
    Whether the person is authorized as the primary representative of the account. There can only be one representative at any given time.
    """
    title: NotRequired[str]
    """
    The person's title, for example CEO or Support Engineer. Maximum 100 characters.
    """


class AccountPersonCreateParamsVerification(TypedDict):
    additional_document: NotRequired["AccountPersonCreateParamsVerificationAdditionalDocument"]
    """
    A document showing address, either a passport, local ID card, or utility bill.
    """
    document: NotRequired["AccountPersonCreateParamsVerificationDocument"]
    """
    An identifying document, either a passport or local ID card.
    """


class AccountPersonCreateParamsVerificationAdditionalDocument(TypedDict):
    back: NotRequired[str]
    """
    The back of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.
    """
    front: NotRequired[str]
    """
    The front of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.
    """


class AccountPersonCreateParamsVerificationDocument(TypedDict):
    back: NotRequired[str]
    """
    The back of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.
    """
    front: NotRequired[str]
    """
    The front of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.
    """
