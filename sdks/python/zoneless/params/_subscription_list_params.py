# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionListParams(TypedDict):
    automatic_tax: NotRequired["SubscriptionListParamsAutomaticTax"]
    """
    Filter subscriptions by automatic tax settings.
    """
    collection_method: NotRequired[Literal["charge_automatically", "send_invoice"]]
    """
    The collection method of the subscriptions to retrieve.
    """
    created: NotRequired[Union[int, "SubscriptionListParamsCreated"]]
    """
    Only return subscriptions that were created during the given date interval.
    """
    current_period_end: NotRequired[Union[int, "SubscriptionListParamsCurrentPeriodEnd"]]
    """
    A filter on the list based on the subscription's `current_period_end` field.
    """
    current_period_start: NotRequired[Union[int, "SubscriptionListParamsCurrentPeriodStart"]]
    """
    A filter on the list based on the subscription's `current_period_start` field.
    """
    customer: NotRequired[str]
    """
    The ID of the customer whose subscriptions will be retrieved.
    """
    customer_account: NotRequired[str]
    """
    The ID of the account representing the customer whose subscriptions will be retrieved.
    """
    ending_before: NotRequired[str]
    """
    A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. If a list request returns 100 objects starting with `obj_bar`, pass `ending_before=obj_bar` to fetch the previous page.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    limit: NotRequired[int]
    """
    A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.
    """
    price: NotRequired[str]
    """
    Filter for subscriptions that contain this recurring price ID.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """
    status: NotRequired[Literal["active", "all", "canceled", "ended", "incomplete", "incomplete_expired", "past_due", "paused", "trialing", "unpaid"]]
    """
    The status of the subscriptions to retrieve. By default, returns non-canceled subscriptions. Pass `canceled` to list canceled subscriptions, or `all` to list every subscription.
    """
    test_clock: NotRequired[str]
    """
    Filter for subscriptions associated with the specified test clock.
    """


class SubscriptionListParamsAutomaticTax(TypedDict):
    enabled: bool
    """
    Only return subscriptions with this automatic tax enabled value.
    """


class SubscriptionListParamsCreated(TypedDict):
    gt: NotRequired[int]
    """
    Minimum value to filter by (exclusive).
    """
    gte: NotRequired[int]
    """
    Minimum value to filter by (inclusive).
    """
    lt: NotRequired[int]
    """
    Maximum value to filter by (exclusive).
    """
    lte: NotRequired[int]
    """
    Maximum value to filter by (inclusive).
    """


class SubscriptionListParamsCurrentPeriodEnd(TypedDict):
    gt: NotRequired[int]
    """
    Minimum value to filter by (exclusive).
    """
    gte: NotRequired[int]
    """
    Minimum value to filter by (inclusive).
    """
    lt: NotRequired[int]
    """
    Maximum value to filter by (exclusive).
    """
    lte: NotRequired[int]
    """
    Maximum value to filter by (inclusive).
    """


class SubscriptionListParamsCurrentPeriodStart(TypedDict):
    gt: NotRequired[int]
    """
    Minimum value to filter by (exclusive).
    """
    gte: NotRequired[int]
    """
    Minimum value to filter by (inclusive).
    """
    lt: NotRequired[int]
    """
    Maximum value to filter by (exclusive).
    """
    lte: NotRequired[int]
    """
    Maximum value to filter by (inclusive).
    """
