# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Topup(ZonelessObject):
    """
    Top-up object representing an incoming deposit to the platform balance. Follows Stripe's TopUp API structure.
    """
    OBJECT_NAME: ClassVar[Literal["topup"]] = "topup"
    id: str
    """
    Unique identifier for the object
    """
    object: Literal["topup"]
    """
    String representing the object's type
    """
    amount: float
    """
    Amount transferred in the smallest currency unit (e.g., cents)
    """
    balance_transaction: Optional[str]
    """
    ID of the balance transaction that describes the impact of this top-up on your account balance
    """
    created: float
    """
    Unix timestamp in seconds when the top-up was created
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users
    """
    expected_availability_date: Optional[float]
    """
    Unix timestamp in seconds when funds are expected to arrive
    """
    failure_code: Optional[str]
    """
    Error code explaining reason for top-up failure if available
    """
    failure_message: Optional[str]
    """
    Message to user further explaining reason for top-up failure if available
    """
    livemode: bool
    """
    Has the value true if the object exists in live mode or false if in test mode
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs for storing additional information
    """
    source: Optional[ZonelessObject]
    """
    The source field contains information about the funding source (deprecated in Stripe, simplified here)
    """
    statement_descriptor: Optional[str]
    """
    Extra information about a top-up. Appears on your source's bank statement. Limited to 15 ASCII characters
    """
    status: Literal["pending", "succeeded", "failed", "canceled", "reversed"]
    """
    The status of the top-up
    """
    transfer_group: Optional[str]
    """
    A string that identifies this top-up as part of a group
    """
    account: str
    """
    The account this top-up belongs to
    """
    arrival_date: Optional[float]
    """
    Unix timestamp in seconds when funds actually arrived (null if pending)
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
