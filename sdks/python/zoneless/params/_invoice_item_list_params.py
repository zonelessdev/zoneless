# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoiceItemListParams(TypedDict):
    created: NotRequired[Union[int, "InvoiceItemListParamsCreated"]]
    """
    Only return invoice items that were created during the given date interval.
    """
    customer: NotRequired[str]
    """
    The identifier of the customer whose invoice items to return. If none is provided, returns all invoice items.
    """
    customer_account: NotRequired[str]
    """
    The identifier of the account representing the customer whose invoice items to return. If none is provided, returns all invoice items.
    """
    ending_before: NotRequired[str]
    """
    A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. If a list request returns 100 objects starting with `obj_bar`, pass `ending_before=obj_bar` to fetch the previous page.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    invoice: NotRequired[str]
    """
    Only return invoice items belonging to this invoice. If none is provided, all invoice items are returned. If specifying an invoice, no customer identifier is needed.
    """
    limit: NotRequired[int]
    """
    A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.
    """
    pending: NotRequired[bool]
    """
    Set to `true` to only show pending invoice items, which are not yet attached to any invoices. Set to `false` to only show invoice items already attached to invoices. If unspecified, no filter is applied.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """


class InvoiceItemListParamsCreated(TypedDict):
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
