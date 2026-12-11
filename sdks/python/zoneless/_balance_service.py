# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._balance import Balance
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._balance_retrieve_params import (
        BalanceRetrieveParams,
    )


class BalanceService(ZonelessService):
    def retrieve(
        self,
        params: Optional["BalanceRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Balance":
        """
        Retrieves the current account balance, based on the authentication that was used to make the request.
        
        For platforms, you can optionally pass the `Zoneless-Account` header to retrieve the balance of a connected account on their behalf.
        
        See https://docs.zoneless.com/balance/retrieve
        """
        return cast(
            "Balance",
            self._request(
                "get",
                "/v1/balance",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        params: Optional["BalanceRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Balance":
        """
        Retrieves the current account balance, based on the authentication that was used to make the request.
        
        For platforms, you can optionally pass the `Zoneless-Account` header to retrieve the balance of a connected account on their behalf.
        
        See https://docs.zoneless.com/balance/retrieve
        """
        return cast(
            "Balance",
            await self._request_async(
                "get",
                "/v1/balance",
                base_address="api",
                params=params,
                options=options,
            ),
        )
