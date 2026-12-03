# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class AccountLink(ZonelessObject):
    """
    Stripe-compatible AccountLink API response object for Zoneless Connect.
    
    Account Links are the means by which a Connect platform grants a connected account permission to access Zoneless-hosted applications, such as Connect Onboarding.
    
    This represents the response returned from POST /v1/account_links. The response is minimal - only the essential fields needed to redirect the user.
    """
    OBJECT_NAME: ClassVar[Literal["account_link"]] = "account_link"
    object: Literal["account_link"]
    """
    String representing the object's type. Objects of the same type share the same value. Always `account_link`.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    expires_at: int
    """
    The timestamp at which this account link will expire. Account links expire after 1 hour.
    """
    url: str
    """
    The URL for the account link. Redirect the connected account holder to this URL to take them through the onboarding flow.
    """
