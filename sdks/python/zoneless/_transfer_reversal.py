# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._transfer import Transfer


class TransferReversal(ZonelessObject):
    """
    Transfer Reversal object - represents a reversal of a transfer.
    """
    OBJECT_NAME: ClassVar[Literal["transfer_reversal"]] = "transfer_reversal"
    id: str
    """
    Unique identifier for the object. Zoneless transfer reversal IDs are prefixed with `trr_z_`.
    """
    object: Literal["transfer_reversal"]
    """
    String representing the object's type.
    """
    amount: int
    """
    Amount reversed, in cents.
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    Balance transaction that describes the impact on your account balance.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase.
    """
    destination_payment_refund: Optional[str]
    """
    Linked payment refund for the transfer reversal.
    
    **Note:** A transfer does not create a payment on the connected account, so there is none to refund and this is always `null`.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs for storing additional information.
    """
    source_refund: Optional[str]
    """
    ID of the refund responsible for the transfer reversal.
    
    **Note:** A refund does not reverse a transfer, so this is always `null`.
    """
    transfer: Union[str, "Transfer"]
    """
    ID of the transfer that was reversed.
    """
