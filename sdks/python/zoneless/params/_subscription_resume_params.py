# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionResumeParams(TypedDict):
    billing_cycle_anchor: NotRequired[Literal["now", "unchanged"]]
    """
    Either `now` or `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC). The default is `now`.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    proration_behavior: NotRequired[Literal["always_invoice", "create_prorations", "none"]]
    """
    Determines how to handle prorations when resuming the subscription.
    """
    proration_date: NotRequired[int]
    """
    If set, the proration is calculated as though the subscription was resumed at the given time.
    """
