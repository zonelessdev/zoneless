# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountRejectParams(TypedDict):
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    pause_payouts: NotRequired[bool]
    """
    When `true` (the default), payouts are paused as well. Payments are always paused on reject.
    """
    reason: Literal["credit", "fraud", "fraud_no_intent_to_fulfill", "fraud_other", "fraud_payment_method_casher", "fraud_payment_method_tester", "other", "terms_of_service"]
    """
    The reason for rejecting the account. Stored in `requirements.disabled_reason` as `rejected.{reason}`.
    """
