# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountRejectParams(TypedDict):
    pause_payouts: NotRequired[bool]
    """
    When `true` (the default), payouts are paused as well. Payments are always paused on reject.
    """
    reason: Literal["fraud", "terms_of_service", "other"]
    """
    The reason for rejecting the account. Stored in `requirements.disabled_reason` as `rejected.{reason}`.
    """
