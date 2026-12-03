# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionMigrateParams(TypedDict):
    billing_mode: "SubscriptionMigrateParamsBillingMode"
    """
    Controls how prorations and invoices for subscriptions are calculated and orchestrated. Use this endpoint to upgrade a subscription's billing mode to `flexible`.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """


class SubscriptionMigrateParamsBillingMode(TypedDict):
    flexible: NotRequired["SubscriptionMigrateParamsBillingModeFlexible"]
    """
    Configure behavior for flexible billing mode.
    """
    type: Literal["flexible"]
    """
    Must be `flexible` when migrating.
    """


class SubscriptionMigrateParamsBillingModeFlexible(TypedDict):
    proration_discounts: NotRequired[Literal["included", "itemized"]]
    """
    Controls how invoices and invoice items display proration amounts and discount amounts. With `included`, amounts are net of discounts and discount amounts are zero. With `itemized`, amounts are gross of discounts and discount amounts are accurate.
    """
