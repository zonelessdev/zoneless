# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._refund import Refund


class RefundBatchBuildResponse(ZonelessObject):
    """
    What the build endpoint gives for a batch of refunds: an unsigned transaction, ready to be signed by the platform's wallet.
    """
    OBJECT_NAME: ClassVar[Literal["refund_batch_build"]] = "refund_batch_build"
    object: Literal["refund_batch_build"]
    """
    String representing the object's type.
    """
    unsigned_transaction: str
    """
    The unsigned Solana transaction, as a base64-encoded string.
    """
    estimated_fee_lamports: int
    """
    The network fee of the transaction, as estimated, in lamports. Your wallet pays it.
    """
    blockhash: str
    """
    The blockhash the transaction was built with.
    """
    last_valid_block_height: int
    """
    The block height after which the transaction can no longer be sent.
    """
    refunds: List["Refund"]
    """
    The refunds the transaction sends.
    """
    total_amount: int
    """
    The total of the refunds, in cents.
    """
    recipients_count: int
    """
    The number of transfers in the transaction.
    """
