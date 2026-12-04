# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SessionListParams(TypedDict):
    created: NotRequired[Union[int, "SessionListParamsCreated"]]
    """
    Only return Checkout Sessions that were created during the given date interval.
    """
    customer: NotRequired[str]
    """
    Only return Checkout Sessions for the Customer specified by this customer ID.
    """
    customer_account: NotRequired[str]
    """
    Only return Checkout Sessions for the Account specified by this ID.
    """
    customer_details: NotRequired["SessionListParamsCustomerDetails"]
    """
    Only return Checkout Sessions with the given customer details.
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
    payment_intent: NotRequired[str]
    """
    Only return Checkout Sessions for the PaymentIntent specified by this ID.
    """
    payment_link: NotRequired[str]
    """
    Only return Checkout Sessions for the Payment Link specified by this ID.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """
    status: NotRequired[Literal["complete", "expired", "open"]]
    """
    Only return Checkout Sessions with this status.
    """
    subscription: NotRequired[str]
    """
    Only return Checkout Sessions for the Subscription specified by this ID.
    """


class SessionListParamsCreated(TypedDict):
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


class SessionListParamsCustomerDetails(TypedDict):
    email: str
    """
    Only return Checkout Sessions with this customer email.
    """
