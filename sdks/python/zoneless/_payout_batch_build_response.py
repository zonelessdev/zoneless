# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._payout import Payout


class PayoutBatchBuildResponse(ZonelessObject):
    """
    Response from the build endpoint for batch payouts. Contains an unsigned transaction ready for local signing.
    """
    OBJECT_NAME: ClassVar[Literal["payout_batch_build"]] = "payout_batch_build"
    object: Literal["payout_batch_build"]
    """
    String representing the object's type.
    """
    unsigned_transaction: str
    """
    Base64-encoded unsigned Solana transaction
    """
    estimated_fee_lamports: float
    """
    Estimated transaction fee in lamports
    """
    blockhash: str
    """
    Blockhash used for the transaction
    """
    last_valid_block_height: float
    """
    Block height after which the transaction expires
    """
    payouts: List["Payout"]
    """
    Array of payout objects included in the transaction
    """
    total_amount: float
    """
    Total amount in cents being paid out
    """
    recipients_count: float
    """
    Number of recipients in the transaction
    """
