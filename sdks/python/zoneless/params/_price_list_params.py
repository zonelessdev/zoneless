# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PriceListParams(TypedDict):
    active: NotRequired[bool]
    """
    Only return prices that are active or inactive (for example, pass `false` to list all inactive prices).
    """
    created: NotRequired[Union[int, "PriceListParamsCreated"]]
    """
    Only return prices that were created during the given date interval.
    """
    currency: NotRequired[str]
    """
    Only return prices for the given currency.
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
    lookup_keys: NotRequired[List[str]]
    """
    Only return the prices with these lookup keys, if any exist. You can specify up to 10 lookup keys.
    """
    product: NotRequired[str]
    """
    Only return prices for the given product.
    """
    recurring: NotRequired["PriceListParamsRecurring"]
    """
    Only return prices with these recurring fields.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """
    type: NotRequired[Literal["one_time", "recurring"]]
    """
    Only return prices of type `recurring` or `one_time`.
    """


class PriceListParamsCreated(TypedDict):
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


class PriceListParamsRecurring(TypedDict):
    interval: NotRequired[Literal["hour", "day", "week", "month", "year"]]
    """
    Filter by billing frequency. One of `hour`, `day`, `week`, `month` or `year`.
    """
    meter: NotRequired[str]
    """
    Filter by the price's meter.
    """
    usage_type: NotRequired[Literal["metered", "licensed"]]
    """
    Filter by the usage type for this price. Can be either `metered` or `licensed`.
    """
