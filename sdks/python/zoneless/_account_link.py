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
    String representing the object's type. Always "account_link"
    """
    created: float
    """
    Unix timestamp in seconds when the link was created
    """
    expires_at: float
    """
    Unix timestamp in seconds when the link expires
    """
    url: str
    """
    The URL for the account link - redirect user here for onboarding
    """
