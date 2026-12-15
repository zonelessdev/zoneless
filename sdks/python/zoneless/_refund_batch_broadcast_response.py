# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._refund import Refund


class RefundBatchBroadcastResponse(ZonelessObject):
    """
    What the broadcast endpoint gives for a batch of refunds.
    """
    OBJECT_NAME: ClassVar[Literal["refund_batch_broadcast"]] = "refund_batch_broadcast"
    object: Literal["refund_batch_broadcast"]
    """
    String representing the object's type.
    """
    signature: str
    """
    The signature of the transaction on Solana.
    """
    status: Literal["succeeded", "failed", "pending"]
    """
    What became of the transaction.
    """
    viewer_url: str
    """
    The URL of the transaction in Solana Explorer.
    """
    refunds: List["Refund"]
    """
    The refunds, as they are after the broadcast.
    """
    failure_message: str
    """
    Why the transaction failed, if it did.
    """
