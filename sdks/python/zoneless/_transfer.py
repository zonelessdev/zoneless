# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Transfer(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["transfer"]] = "transfer"
    id: str
    """
    Unique identifier for the object
    """
    object: Literal["transfer"]
    """
    String representing the object's type
    """
    amount: float
    """
    Amount in cents to be transferred
    """
    amount_reversed: float
    """
    Amount in cents reversed (can be less than the amount if partial reversal was issued)
    """
    balance_transaction: Optional[str]
    """
    Balance transaction that describes the impact of this transfer on your account balance
    """
    created: float
    """
    Time that this record of the transfer was first created. Unix timestamp in seconds
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users
    """
    destination: str
    """
    ID of the connected account the transfer was sent to
    """
    destination_payment: Optional[str]
    """
    The ID of the payment that the destination account received for the transfer
    """
    livemode: bool
    """
    Has the value true if the object exists in live mode or the value false if the object exists in test mode
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs for storing additional information about the object
    """
    reversals: ListObject[ZonelessObject]
    """
    A list of reversals that have been applied to the transfer
    """
    reversed: bool
    """
    Whether the transfer has been fully reversed. If only partially reversed, this will still be false
    """
    source_transaction: Optional[str]
    """
    ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance
    """
    source_type: Literal["wallet", "card", "fpx", "bank_account"]
    """
    The source balance this transfer came from. One of card, fpx, bank_account, or wallet
    """
    transfer_group: Optional[str]
    """
    A string that identifies this transaction as part of a group
    """
    account: str
    """
    The account ID that created/owns this transfer.
    
    - Not in Stripe API, used for internal storage.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
