# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionCancelParams(TypedDict):
    cancellation_details: NotRequired["SubscriptionCancelParamsCancellationDetails"]
    """
    Details about why this subscription was cancelled.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    invoice_now: NotRequired[bool]
    """
    Generate a final invoice that invoices for any un-invoiced metered usage and new/pending proration invoice items. Defaults to `false`.
    """
    prorate: NotRequired[bool]
    """
    Generate a prorated invoice for the remaining portion of the subscription period. Defaults to `false`.
    """


class SubscriptionCancelParamsCancellationDetails(TypedDict):
    comment: NotRequired[str]
    """
    Additional comments about why the user canceled the subscription.
    """
    feedback: NotRequired[Literal["customer_service", "low_quality", "missing_features", "other", "switched_service", "too_complex", "too_expensive", "unused"]]
    """
    The customer submitted reason for why they canceled.
    """
