# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._topup import Topup


class CheckDepositsResponse(ZonelessObject):
    """
    Response from POST /v1/topups/check-deposits Returns the result of checking the blockchain for new deposits.
    """
    OBJECT_NAME: ClassVar[Literal["check_deposits_result"]] = "check_deposits_result"
    object: Literal["check_deposits_result"]
    """
    The object type
    """
    processed: float
    """
    Number of new deposits successfully processed
    """
    errors: float
    """
    Number of errors encountered during processing
    """
    topups: List["Topup"]
    """
    Array of newly created TopUp objects
    """
    message: str
    """
    Message describing the result
    """
