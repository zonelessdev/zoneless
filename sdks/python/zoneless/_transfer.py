# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._charge import Charge


class Transfer(ZonelessObject):
    """
    A Transfer is created when you move funds between accounts as part of Connect.
    """
    OBJECT_NAME: ClassVar[Literal["transfer"]] = "transfer"
    id: str
    """
    Unique identifier for the object. Zoneless transfer IDs are prefixed with `tr_z_`.
    """
    object: Literal["transfer"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: int
    """
    Amount in cents to be transferred.
    """
    amount_reversed: int
    """
    Amount in cents reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    Balance transaction that describes the impact of this transfer on your account balance.
    """
    created: int
    """
    Time that this record of the transfer was first created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase. For Zoneless, this is typically `usdc`.
    
    **Difference from Stripe:** Zoneless uses `usdc` instead of fiat currencies like `usd`. The amount is still specified in cents (1/100 of a USDC).
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    destination: Union[str, "Account"]
    """
    ID of the connected account the transfer was sent to.
    """
    destination_payment: Optional[str]
    """
    The ID of the payment that the destination account received for the transfer.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    reversals: ListObject[ZonelessObject]
    """
    A list of reversals that have been applied to the transfer.
    
    **Note:** Transfer reversals are not currently implemented in Zoneless. This field is included for API compatibility.
    """
    reversed: bool
    """
    Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be `false`.
    """
    source_transaction: Optional[Union[str, "Charge"]]
    """
    ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.
    """
    source_type: Literal["card", "fpx", "bank_account", "wallet"]
    """
    The source balance this transfer came from.
    
    **Difference from Stripe:** Stripe supports `card`, `bank_account`, and `fpx` source types. Zoneless only uses `wallet` for USDC transfers. The other values are accepted by the API for migration compatibility but should not be used.
    """
    transfer_group: Optional[str]
    """
    A string that identifies this transaction as part of a group. Useful for grouping transfers related to the same order or transaction.
    """
    account: str
    """
    The account ID that created/owns this transfer.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
