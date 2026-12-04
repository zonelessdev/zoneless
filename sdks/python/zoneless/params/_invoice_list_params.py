# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoiceListParams(TypedDict):
    collection_method: NotRequired[Literal["charge_automatically", "send_invoice"]]
    """
    The collection method of the invoice to retrieve. Either `charge_automatically` or `send_invoice`.
    """
    created: NotRequired[Union[int, "InvoiceListParamsCreated"]]
    """
    Only return invoices that were created during the given date interval.
    """
    customer: NotRequired[str]
    """
    Only return invoices for the customer specified by this customer ID.
    """
    customer_account: NotRequired[str]
    """
    Only return invoices for the account representing the customer specified by this account ID.
    """
    due_date: NotRequired[Union[int, "InvoiceListParamsDueDate"]]
    """
    Only return invoices that are due during the given date interval.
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
    status: NotRequired[Literal["draft", "open", "paid", "uncollectible", "void"]]
    """
    The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`.
    """
    subscription: NotRequired[str]
    """
    Only return invoices for the subscription specified by this subscription ID.
    """


class InvoiceListParamsCreated(TypedDict):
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


class InvoiceListParamsDueDate(TypedDict):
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
