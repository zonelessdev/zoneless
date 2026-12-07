# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class TopupListParams(TypedDict):
    amount: NotRequired[Union[int, "TopupListParamsAmount"]]
    """
    Only return top-ups whose `amount` falls in the given range.
    """
    created: NotRequired[Union[int, "TopupListParamsCreated"]]
    """
    Only return top-ups that were created during the given date interval.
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
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """
    status: NotRequired[Literal["canceled", "failed", "pending", "reversed", "succeeded"]]
    """
    Only return top-ups that have the given status.
    """


class TopupListParamsAmount(TypedDict):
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


class TopupListParamsCreated(TypedDict):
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
