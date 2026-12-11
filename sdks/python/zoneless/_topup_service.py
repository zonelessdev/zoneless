# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._check_deposits_response import CheckDepositsResponse
    from zoneless._topup import Topup
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._topup_check_deposits_params import (
        TopupCheckDepositsParams,
    )
    from zoneless.params._topup_create_params import (
        TopupCreateParams,
    )
    from zoneless.params._topup_list_params import (
        TopupListParams,
    )
    from zoneless.params._topup_retrieve_params import (
        TopupRetrieveParams,
    )
    from zoneless.params._topup_update_params import (
        TopupUpdateParams,
    )
    from zoneless.params._topup_cancel_params import (
        TopupCancelParams,
    )


class TopupService(ZonelessService):
    def check_deposits(
        self,
        params: Optional["TopupCheckDepositsParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "CheckDepositsResponse":
        """
        Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.
        
        This is the recommended way to detect live deposits after a user sends funds. The top-ups it creates have status `succeeded`. Simulated test mode does not watch the blockchain; use **Add test USDC** on the dashboard, or `POST /v1/test_helpers/treasury/topups`, instead.
        
        See https://docs.zoneless.com/topups/check-deposits
        """
        return cast(
            "CheckDepositsResponse",
            self._request(
                "post",
                "/v1/topups/check-deposits",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def check_deposits_async(
        self,
        params: Optional["TopupCheckDepositsParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "CheckDepositsResponse":
        """
        Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.
        
        This is the recommended way to detect live deposits after a user sends funds. The top-ups it creates have status `succeeded`. Simulated test mode does not watch the blockchain; use **Add test USDC** on the dashboard, or `POST /v1/test_helpers/treasury/topups`, instead.
        
        See https://docs.zoneless.com/topups/check-deposits
        """
        return cast(
            "CheckDepositsResponse",
            await self._request_async(
                "post",
                "/v1/topups/check-deposits",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def create(
        self,
        params: "TopupCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Creates a new top-up in `pending` status. Most top-ups are created automatically when the check-deposits endpoint detects incoming USDC transfers to your platform wallet.
        
        See https://docs.zoneless.com/topups/create
        """
        return cast(
            "Topup",
            self._request(
                "post",
                "/v1/topups",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "TopupCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Creates a new top-up in `pending` status. Most top-ups are created automatically when the check-deposits endpoint detects incoming USDC transfers to your platform wallet.
        
        See https://docs.zoneless.com/topups/create
        """
        return cast(
            "Topup",
            await self._request_async(
                "post",
                "/v1/topups",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["TopupListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Topup]":
        """
        Returns a list of top-ups. The top-ups are returned in sorted order, with the most recently created top-ups appearing first.
        
        See https://docs.zoneless.com/topups/list
        """
        return cast(
            "ListObject[Topup]",
            self._request(
                "get",
                "/v1/topups",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["TopupListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Topup]":
        """
        Returns a list of top-ups. The top-ups are returned in sorted order, with the most recently created top-ups appearing first.
        
        See https://docs.zoneless.com/topups/list
        """
        return cast(
            "ListObject[Topup]",
            await self._request_async(
                "get",
                "/v1/topups",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        topup: str,
        /,
        params: Optional["TopupRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Retrieves the details of a top-up that has previously been created.
        
        See https://docs.zoneless.com/topups/retrieve
        """
        return cast(
            "Topup",
            self._request(
                "get",
                "/v1/topups/{topup}".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        topup: str,
        /,
        params: Optional["TopupRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Retrieves the details of a top-up that has previously been created.
        
        See https://docs.zoneless.com/topups/retrieve
        """
        return cast(
            "Topup",
            await self._request_async(
                "get",
                "/v1/topups/{topup}".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        topup: str,
        /,
        params: Optional["TopupUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Updates the description and metadata of a top-up. Other top-up details are not editable by design.
        
        See https://docs.zoneless.com/topups/update
        """
        return cast(
            "Topup",
            self._request(
                "post",
                "/v1/topups/{topup}".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        topup: str,
        /,
        params: Optional["TopupUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Updates the description and metadata of a top-up. Other top-up details are not editable by design.
        
        See https://docs.zoneless.com/topups/update
        """
        return cast(
            "Topup",
            await self._request_async(
                "post",
                "/v1/topups/{topup}".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        topup: str,
        /,
        params: Optional["TopupCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Cancels a top-up. Only pending top-ups can be canceled.
        
        See https://docs.zoneless.com/topups/cancel
        """
        return cast(
            "Topup",
            self._request(
                "post",
                "/v1/topups/{topup}/cancel".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        topup: str,
        /,
        params: Optional["TopupCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Topup":
        """
        Cancels a top-up. Only pending top-ups can be canceled.
        
        See https://docs.zoneless.com/topups/cancel
        """
        return cast(
            "Topup",
            await self._request_async(
                "post",
                "/v1/topups/{topup}/cancel".format(
                    topup=sanitize_id(topup),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
