# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._payout import Payout


class PayoutBatchBroadcastResponse(ZonelessObject):
    """
    Response from the broadcast endpoint for batch payouts. Contains the result of broadcasting the signed transaction.
    """
    OBJECT_NAME: ClassVar[Literal["payout_batch_broadcast"]] = "payout_batch_broadcast"
    object: Literal["payout_batch_broadcast"]
    """
    String representing the object's type.
    """
    signature: str
    """
    Transaction signature on Solana.
    """
    status: Literal["paid", "failed", "in_transit"]
    """
    What became of the transaction.
    """
    viewer_url: str
    """
    URL to view the transaction on Solana Explorer.
    """
    payouts: List["Payout"]
    """
    Array of updated payout objects.
    """
    failure_message: str
    """
    Error message if the transaction failed.
    """
