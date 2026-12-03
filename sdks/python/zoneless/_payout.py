# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Payout(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["payout"]] = "payout"
    class Metadata(ZonelessObject):
        blockchain_tx: str
        """
        Signature of the on-chain transaction that paid the payout.
        """
        network: str
        """
        The blockchain network the payout was sent on.
        """
        viewer_url: str
        """
        URL of the transaction in a block explorer.
        """
        gas_fee: float
        """
        The network fee paid for the transaction.
        """
        gas_fee_currency: str
        """
        The currency the network fee was paid in.
        """

    id: str
    """
    Unique identifier for the object
    """
    object: Literal["payout"]
    """
    String representing the object's type
    """
    account: str
    """
    The connected account ID this payout belongs to
    """
    amount: float
    """
    The amount (in cents) that transfers to the external wallet
    """
    arrival_date: float
    """
    Unix timestamp in seconds when the payout is expected to arrive
    """
    automatic: bool
    """
    Returns true if the payout is created by an automated payout schedule
    """
    balance_transaction: Optional[str]
    """
    ID of the balance transaction that describes the impact of this payout
    """
    created: float
    """
    Unix timestamp in seconds when the payout was created
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object
    """
    destination: str
    """
    ID of the external wallet the payout is sent to
    """
    failure_code: Optional[Literal["insufficient_funds", "declined", "account_closed", "account_frozen", "could_not_process", "invalid_account_number", "invalid_currency", "wallet_not_found", "sanctioned_address", "blockchain_error"]]
    """
    Error code that provides a reason for a payout failure, if available
    """
    failure_message: Optional[str]
    """
    Message that provides the reason for a payout failure, if available
    """
    livemode: bool
    """
    Has the value true if the object exists in live mode or false if in test mode
    """
    metadata: Metadata
    """
    Set of key-value pairs for storing additional information
    """
    method: Literal["instant", "standard"]
    """
    The method used to send this payout: standard or instant
    """
    source_type: Literal["wallet"]
    """
    The source balance this payout came from
    """
    statement_descriptor: Optional[str]
    """
    Extra information about a payout that displays on the user's statement
    """
    status: Literal["pending", "processing", "failed", "canceled", "paid", "in_transit"]
    """
    Current status of the payout
    """
    type: Literal["wallet"]
    """
    Can be 'wallet' for crypto payouts (equivalent to Stripe's 'bank_account' or 'card')
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
    _inner_class_types = {"metadata": Metadata}
