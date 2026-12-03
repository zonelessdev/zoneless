# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Person(ZonelessObject):
    """
    Person object representing an individual associated with an account.
    """
    OBJECT_NAME: ClassVar[Literal["person"]] = "person"
    class Dob(ZonelessObject):
        day: Optional[float]
        """
        The day of birth, between 1 and 31
        """
        month: Optional[float]
        """
        The month of birth, between 1 and 12
        """
        year: Optional[float]
        """
        The four-digit year of birth
        """

    class FutureRequirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in original_fields_due
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in alternative_fields_due
            """

        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details
            """
            requirement: str
            """
            The specific user onboarding requirement field that needs to be resolved
            """

        alternatives: Optional[List[Alternative]]
        """
        Fields that are due and can be resolved by providing alternative fields
        """
        currently_due: List[str]
        """
        Fields that need to be resolved to keep the person's account enabled
        """
        errors: List[Error]
        """
        Details about validation and verification failures
        """
        eventually_due: List[str]
        """
        Fields you must collect when all thresholds are reached
        """
        past_due: List[str]
        """
        Fields that haven't been resolved by the account's current_deadline
        """
        pending_verification: List[str]
        """
        Fields that are being reviewed or might become required
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Relationship(ZonelessObject):
        authorizer: Optional[bool]
        """
        Whether the person is the authorizer of the account's representative
        """
        director: Optional[bool]
        """
        Whether the person is a director of the account's legal entity
        """
        executive: Optional[bool]
        """
        Whether the person has significant responsibility to control, manage, or direct the organization
        """
        legal_guardian: Optional[bool]
        """
        Whether the person is the legal guardian of the account's representative
        """
        owner: Optional[bool]
        """
        Whether the person is an owner of the account's legal entity
        """
        percent_ownership: Optional[float]
        """
        The percent owned by the person of the account's legal entity
        """
        representative: Optional[bool]
        """
        Whether the person is authorized as the primary representative of the account
        """
        title: Optional[str]
        """
        The person's title (e.g., CEO, Support Engineer)
        """

    class Requirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in original_fields_due
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in alternative_fields_due
            """

        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details
            """
            requirement: str
            """
            The specific user onboarding requirement field that needs to be resolved
            """

        alternatives: Optional[List[Alternative]]
        """
        Fields that are due and can be resolved by providing alternative fields
        """
        currently_due: List[str]
        """
        Fields that need to be resolved to keep the person's account enabled
        """
        errors: List[Error]
        """
        Details about validation and verification failures
        """
        eventually_due: List[str]
        """
        Fields you must collect when all thresholds are reached
        """
        past_due: List[str]
        """
        Fields that haven't been resolved by the account's current_deadline
        """
        pending_verification: List[str]
        """
        Fields that are being reviewed or might become required
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Verification(ZonelessObject):
        class AdditionalDocument(ZonelessObject):
            back: Optional[str]
            """
            The back of an ID returned by a file upload with a purpose value of identity_document
            """
            details: Optional[str]
            """
            A user-displayable string describing the verification state of this document
            """
            details_code: Optional[str]
            """
            A machine-readable code specifying the verification state for this document
            """
            front: Optional[str]
            """
            The front of an ID returned by a file upload with a purpose value of identity_document
            """

        class Document(ZonelessObject):
            back: Optional[str]
            """
            The back of an ID returned by a file upload with a purpose value of identity_document
            """
            details: Optional[str]
            """
            A user-displayable string describing the verification state of this document
            """
            details_code: Optional[str]
            """
            A machine-readable code specifying the verification state for this document
            """
            front: Optional[str]
            """
            The front of an ID returned by a file upload with a purpose value of identity_document
            """

        additional_document: Optional[AdditionalDocument]
        """
        A document showing address, either a passport, local ID card, or utility bill
        """
        details: Optional[str]
        """
        A user-displayable string describing the verification state for the person
        """
        details_code: Optional[str]
        """
        A machine-readable code specifying the verification state for the person
        """
        document: Document
        """
        An identifying document, either a passport or local ID card
        """
        status: Literal["pending", "verified", "unverified"]
        """
        The state of verification for the person: unverified, pending, or verified
        """
        _inner_class_types = {"additional_document": AdditionalDocument, "document": Document}

    class Address(ZonelessObject):
        city: Optional[str]
        """
        City, district, suburb, town, or village
        """
        country: Optional[str]
        """
        Two-letter country code (ISO 3166-1 alpha-2)
        """
        line1: Optional[str]
        """
        Address line 1, such as the street, PO Box, or company name
        """
        line2: Optional[str]
        """
        Address line 2, such as the apartment, suite, unit, or building
        """
        postal_code: Optional[str]
        """
        ZIP or postal code
        """
        state: Optional[str]
        """
        State, county, province, or region (ISO 3166-2)
        """

    id: str
    """
    Unique identifier for the object
    """
    object: Literal["person"]
    """
    String representing the object's type. Objects of the same type share the same value
    """
    account: str
    """
    The account the person is associated with
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch
    """
    dob: Optional[Dob]
    """
    The person's date of birth
    """
    email: Optional[str]
    """
    The person's email address
    """
    first_name: Optional[str]
    """
    The person's first name
    """
    future_requirements: Optional[FutureRequirements]
    """
    Information about the upcoming new requirements for this person
    """
    id_number_provided: bool
    """
    Whether the person's id_number was provided
    """
    last_name: Optional[str]
    """
    The person's last name
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs for storing additional information
    """
    phone: Optional[str]
    """
    The person's phone number
    """
    relationship: Relationship
    """
    Describes the person's relationship to the account
    """
    requirements: Optional[Requirements]
    """
    Information about the requirements for this person
    """
    ssn_last_4_provided: bool
    """
    Whether the last four digits of the person's SSN have been provided (U.S. only)
    """
    verification: Verification
    """
    The person's verification status
    """
    address: Optional[Address]
    """
    The person's address
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"dob": Dob, "future_requirements": FutureRequirements, "relationship": Relationship, "requirements": Requirements, "verification": Verification, "address": Address}
