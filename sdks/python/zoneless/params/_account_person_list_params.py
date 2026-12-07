# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountPersonListParams(TypedDict):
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
    relationship: NotRequired["AccountPersonListParamsRelationship"]
    """
    Filters on the list of people returned based on the person's relationship to the account's company.
    """
    starting_after: NotRequired[str]
    """
    A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.
    """


class AccountPersonListParamsRelationship(TypedDict):
    authorizer: NotRequired[bool]
    """
    Only return people who are authorizers of the account's representative.
    """
    director: NotRequired[bool]
    """
    Only return people who are directors of the account's company.
    """
    executive: NotRequired[bool]
    """
    Only return people who are executives of the account's company.
    """
    legal_guardian: NotRequired[bool]
    """
    Only return people who are legal guardians of the account's representative.
    """
    owner: NotRequired[bool]
    """
    Only return people who are owners of the account's company.
    """
    representative: NotRequired[bool]
    """
    Only return the person who is the representative of the account's company.
    """
