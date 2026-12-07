# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class VerificationSessionListParams(TypedDict):
    client_reference_id: NotRequired[str]
    """
    Only return sessions with this reference, which was set when the session was created.
    """
    created: NotRequired[Union[int, "VerificationSessionListParamsCreated"]]
    """
    Only return sessions that were created during the given date interval.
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
    related_account: NotRequired[str]
    """
    Only return sessions that verify this connected account.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """
    status: NotRequired[Literal["requires_input", "processing", "verified", "canceled", "requires_action"]]
    """
    Only return sessions with the given status.
    """


class VerificationSessionListParamsCreated(TypedDict):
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
