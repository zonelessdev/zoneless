# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountLinkCreateParams(TypedDict):
    account: str
    """
    The identifier of the account to create an account link for.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    refresh_url: NotRequired[str]
    """
    The URL the user will be redirected to if the account link is expired, has been previously visited, or is otherwise invalid. It should generate a new account link with the same parameters and redirect the user to that link's URL.
    """
    return_url: NotRequired[str]
    """
    The URL that the user will be redirected to upon leaving or completing the linked flow.
    """
    type: Literal["account_onboarding", "account_update"]
    """
    The type of account link the user is requesting.
    """
