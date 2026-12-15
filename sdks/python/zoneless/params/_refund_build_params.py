# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class RefundBuildParams(TypedDict):
    refunds: List[str]
    """
    The IDs of the refunds to send in one transaction, each with the status `requires_action`. Maximum 10 refunds per batch.
    """
