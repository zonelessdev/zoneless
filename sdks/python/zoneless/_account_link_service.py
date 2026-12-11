# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._account_link import AccountLink
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._account_link_create_params import (
        AccountLinkCreateParams,
    )


class AccountLinkService(ZonelessService):
    def create(
        self,
        params: "AccountLinkCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "AccountLink":
        """
        Creates an AccountLink object that includes a single-use URL that the platform can redirect their user to in order to take them through the onboarding flow. Account links expire after 1 hour.
        
        See https://docs.zoneless.com/account-links/create
        """
        return cast(
            "AccountLink",
            self._request(
                "post",
                "/v1/account_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "AccountLinkCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "AccountLink":
        """
        Creates an AccountLink object that includes a single-use URL that the platform can redirect their user to in order to take them through the onboarding flow. Account links expire after 1 hour.
        
        See https://docs.zoneless.com/account-links/create
        """
        return cast(
            "AccountLink",
            await self._request_async(
                "post",
                "/v1/account_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )
