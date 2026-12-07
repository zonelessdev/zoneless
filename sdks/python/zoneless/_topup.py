# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._balance_transaction import BalanceTransaction


class Topup(ZonelessObject):
    """
    Top-up object representing an incoming deposit to the platform balance. Follows Stripe's TopUp API structure.
    """
    OBJECT_NAME: ClassVar[Literal["topup"]] = "topup"
    id: str
    """
    Unique identifier for the object. Zoneless top-up IDs are prefixed with `tu_z_`.
    """
    object: Literal["topup"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: int
    """
    Amount transferred in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
    
    **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    expected_availability_date: Optional[int]
    """
    Date the funds are expected to arrive in your Zoneless account. May not be specified depending on status of top-up.
    
    **Difference from Stripe:** USDC deposits on Solana are typically available immediately after blockchain confirmation, unlike traditional bank transfers.
    """
    failure_code: Optional[str]
    """
    Error code explaining reason for top-up failure if available.
    """
    failure_message: Optional[str]
    """
    Message to user further explaining reason for top-up failure if available.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. For blockchain deposits, this automatically includes `blockchain_tx`, `network`, and `sender_address`.
    """
    source: Optional[ZonelessObject]
    """
    Information about the funding source for this top-up.
    
    **Difference from Stripe:** Zoneless uses a simplified source object with type `crypto_deposit` for blockchain deposits.
    """
    statement_descriptor: Optional[str]
    """
    Extra information about a top-up. Limited to 15 ASCII characters.
    
    **Difference from Stripe:** Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility.
    """
    status: Literal["canceled", "failed", "pending", "reversed", "succeeded"]
    """
    The status of the top-up.
    """
    transfer_group: Optional[str]
    """
    A string that identifies this top-up as part of a group.
    """
    account: str
    """
    The platform account this top-up belongs to.
    """
    arrival_date: Optional[int]
    """
    Unix timestamp in seconds when funds actually arrived. `null` if the top-up is still pending.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
