# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoiceFinalizeInvoiceParams(TypedDict):
    auto_advance: NotRequired[bool]
    """
    Controls whether automatic collection of the invoice is performed. If `false`, the invoice's state doesn't automatically advance without an explicit action.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
