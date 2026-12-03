# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionItemDeleteParams(TypedDict):
    clear_usage: NotRequired[bool]
    """
    Delete all usage for the given subscription item. The item is removed immediately, so this value is accepted and ignored.
    """
    payment_behavior: NotRequired[Literal["allow_incomplete", "default_incomplete", "error_if_incomplete", "pending_if_incomplete"]]
    """
    Controls how to handle payment when a subscription update requires payment and `collection_method=charge_automatically`. `allow_incomplete` transitions the subscription to `past_due` if payment fails. `default_incomplete` transitions it to `past_due` without attempting payment. `error_if_incomplete` returns an HTTP 402 error and does not update the subscription. `pending_if_incomplete` creates a pending update that applies only if the payment succeeds.
    
    An item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.
    """
    proration_behavior: NotRequired[Literal["always_invoice", "create_prorations", "none"]]
    """
    Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to `create_prorations`.
    
    Proration invoice items are not created, so this value is accepted and ignored.
    """
    proration_date: NotRequired[int]
    """
    Only used when `proration_behavior` creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.
    """
