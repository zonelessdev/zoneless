# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PayoutBuildParams(TypedDict):
    payouts: List[str]
    """
    The IDs of the pending payouts to include in the batch transaction. Maximum 10 payouts per batch.
    """
