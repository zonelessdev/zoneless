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
    String representing the object's type. Always `check_deposits_result`.
    """
    processed: int
    """
    Number of new deposits successfully processed.
    """
    errors: int
    """
    Number of errors encountered during processing.
    """
    topups: List["Topup"]
    """
    Array of newly created `Top-up` objects for the detected deposits.
    """
    message: str
    """
    A human-readable message describing the result.
    """
