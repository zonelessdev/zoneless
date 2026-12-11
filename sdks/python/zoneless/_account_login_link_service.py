# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._login_link import LoginLink
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._account_login_link_create_params import (
        AccountLoginLinkCreateParams,
    )


class AccountLoginLinkService(ZonelessService):
    def create(
        self,
        account: str,
        /,
        params: Optional["AccountLoginLinkCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "LoginLink":
        """
        Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.
        
        You can only create login links for accounts that use the Express Dashboard and are connected to your platform.
        
        See https://docs.zoneless.com/login-links/create
        """
        return cast(
            "LoginLink",
            self._request(
                "post",
                "/v1/accounts/{account}/login_links".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        account: str,
        /,
        params: Optional["AccountLoginLinkCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "LoginLink":
        """
        Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.
        
        You can only create login links for accounts that use the Express Dashboard and are connected to your platform.
        
        See https://docs.zoneless.com/login-links/create
        """
        return cast(
            "LoginLink",
            await self._request_async(
                "post",
                "/v1/accounts/{account}/login_links".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
