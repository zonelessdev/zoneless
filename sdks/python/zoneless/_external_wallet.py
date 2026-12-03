# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class ExternalWallet(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["wallet"]] = "wallet"
    class FutureRequirements(ZonelessObject):
        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error.
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details.
            """
            requirement: str
            """
            The specific requirement field that needs to be resolved.
            """

        currently_due: Optional[List[str]]
        """
        Fields that need to be resolved to keep the external wallet enabled.
        """
        errors: Optional[List[Error]]
        """
        Details about validation and verification failures.
        """
        past_due: Optional[List[str]]
        """
        Fields that haven't been resolved by the deadline.
        """
        pending_verification: Optional[List[str]]
        """
        Fields that are being reviewed or might become required.
        """
        _inner_class_types = {"errors": Error}

    class Requirements(ZonelessObject):
        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error.
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details.
            """
            requirement: str
            """
            The specific requirement field that needs to be resolved.
            """

        currently_due: Optional[List[str]]
        """
        Fields that need to be resolved to keep the external wallet enabled.
        """
        errors: Optional[List[Error]]
        """
        Details about validation and verification failures.
        """
        past_due: Optional[List[str]]
        """
        Fields that haven't been resolved by the deadline.
        """
        pending_verification: Optional[List[str]]
        """
        Fields that are being reviewed or might become required.
        """
        _inner_class_types = {"errors": Error}

    id: str
    """
    Unique identifier for the object
    """
    object: Literal["wallet"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    account: Optional[str]
    """
    The account this wallet belongs to
    """
    account_holder_name: Optional[str]
    """
    The name of the person or business that owns the wallet
    """
    account_holder_type: Optional[Literal["individual", "company"]]
    """
    The type of entity that holds the account. Can be `individual` or `company`
    """
    available_payout_methods: Optional[List[Literal["instant", "standard"]]]
    """
    A set of available payout methods for this wallet. Only values from this set should be passed as the method when creating a payout
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch
    """
    country: str
    """
    Two-letter ISO code representing the country the wallet holder is in
    """
    currency: str
    """
    Three-letter ISO code for the currency (e.g., 'usdc')
    """
    customer: Optional[str]
    """
    The ID of the customer that the wallet is associated with (if applicable)
    """
    default_for_currency: Optional[bool]
    """
    Whether this wallet is the default external account for its currency
    """
    fingerprint: Optional[str]
    """
    Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same
    """
    future_requirements: Optional[FutureRequirements]
    """
    Information about upcoming new requirements for the wallet
    """
    last4: str
    """
    The last four characters of the wallet address
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object
    """
    network: str
    """
    The blockchain network this wallet is on (e.g., 'solana')
    """
    requirements: Optional[Requirements]
    """
    Information about the requirements for the wallet
    """
    status: Literal["new", "validated", "verified", "verification_failed", "errored", "archived"]
    """
    The status of the wallet
    """
    wallet_address: str
    """
    The full wallet address
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"future_requirements": FutureRequirements, "requirements": Requirements}
