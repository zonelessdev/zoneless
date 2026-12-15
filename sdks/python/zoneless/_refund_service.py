# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._refund_service_helpers import RefundServiceHelpers
from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._refund import Refund
    from zoneless._refund_batch_build_response import RefundBatchBuildResponse
    from zoneless._refund_batch_broadcast_response import RefundBatchBroadcastResponse
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._refund_create_params import (
        RefundCreateParams,
    )
    from zoneless.params._refund_list_params import (
        RefundListParams,
    )
    from zoneless.params._refund_build_params import (
        RefundBuildParams,
    )
    from zoneless.params._refund_broadcast_params import (
        RefundBroadcastParams,
    )
    from zoneless.params._refund_update_params import (
        RefundUpdateParams,
    )
    from zoneless.params._refund_retrieve_params import (
        RefundRetrieveParams,
    )
    from zoneless.params._refund_cancel_params import (
        RefundCancelParams,
    )


class RefundService(RefundServiceHelpers, ZonelessService):
    def create(
        self,
        params: Optional["RefundCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Refunds a payment that has succeeded, named by its charge or its PaymentIntent. Give an `amount` to refund part of it. You can do so more than once, until the whole payment has been refunded.
        
        The refund goes to the wallet that paid.
        
        See https://docs.zoneless.com/refunds/create
        """
        return cast(
            "Refund",
            self._request(
                "post",
                "/v1/refunds",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["RefundCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Refunds a payment that has succeeded, named by its charge or its PaymentIntent. Give an `amount` to refund part of it. You can do so more than once, until the whole payment has been refunded.
        
        The refund goes to the wallet that paid.
        
        See https://docs.zoneless.com/refunds/create
        """
        return cast(
            "Refund",
            await self._request_async(
                "post",
                "/v1/refunds",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["RefundListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Refund]":
        """
        Returns a list of your refunds, the newest first. A charge also holds its 10 newest refunds in its `refunds` property.
        
        See https://docs.zoneless.com/refunds/list
        """
        return cast(
            "ListObject[Refund]",
            self._request(
                "get",
                "/v1/refunds",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["RefundListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Refund]":
        """
        Returns a list of your refunds, the newest first. A charge also holds its 10 newest refunds in its `refunds` property.
        
        See https://docs.zoneless.com/refunds/list
        """
        return cast(
            "ListObject[Refund]",
            await self._request_async(
                "get",
                "/v1/refunds",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def build(
        self,
        params: "RefundBuildParams",
        options: Optional["RequestOptions"] = None,
    ) -> "RefundBatchBuildResponse":
        """
        Builds the unsigned transaction that sends up to 10 refunds from your platform wallet to the wallets that paid. Each refund must have the status `requires_action`.
        
        See https://docs.zoneless.com/refunds/build
        """
        return cast(
            "RefundBatchBuildResponse",
            self._request(
                "post",
                "/v1/refunds/build",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def build_async(
        self,
        params: "RefundBuildParams",
        options: Optional["RequestOptions"] = None,
    ) -> "RefundBatchBuildResponse":
        """
        Builds the unsigned transaction that sends up to 10 refunds from your platform wallet to the wallets that paid. Each refund must have the status `requires_action`.
        
        See https://docs.zoneless.com/refunds/build
        """
        return cast(
            "RefundBatchBuildResponse",
            await self._request_async(
                "post",
                "/v1/refunds/build",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def broadcast(
        self,
        params: "RefundBroadcastParams",
        options: Optional["RequestOptions"] = None,
    ) -> "RefundBatchBroadcastResponse":
        """
        Sends the signed transaction of a batch of refunds to the Solana network, and waits for it to be confirmed. The transaction must make the transfers it was built with. Otherwise the request is refused, and the refunds still wait to be signed.
        
        See https://docs.zoneless.com/refunds/broadcast
        """
        return cast(
            "RefundBatchBroadcastResponse",
            self._request(
                "post",
                "/v1/refunds/broadcast",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def broadcast_async(
        self,
        params: "RefundBroadcastParams",
        options: Optional["RequestOptions"] = None,
    ) -> "RefundBatchBroadcastResponse":
        """
        Sends the signed transaction of a batch of refunds to the Solana network, and waits for it to be confirmed. The transaction must make the transfers it was built with. Otherwise the request is refused, and the refunds still wait to be signed.
        
        See https://docs.zoneless.com/refunds/broadcast
        """
        return cast(
            "RefundBatchBroadcastResponse",
            await self._request_async(
                "post",
                "/v1/refunds/broadcast",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        refund: str,
        /,
        params: Optional["RefundUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Updates the `metadata` of a refund. Nothing else of a refund can be changed.
        
        See https://docs.zoneless.com/refunds/update
        """
        return cast(
            "Refund",
            self._request(
                "post",
                "/v1/refunds/{refund}".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        refund: str,
        /,
        params: Optional["RefundUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Updates the `metadata` of a refund. Nothing else of a refund can be changed.
        
        See https://docs.zoneless.com/refunds/update
        """
        return cast(
            "Refund",
            await self._request_async(
                "post",
                "/v1/refunds/{refund}".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        refund: str,
        /,
        params: Optional["RefundRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Retrieves the details of an existing refund.
        
        See https://docs.zoneless.com/refunds/retrieve
        """
        return cast(
            "Refund",
            self._request(
                "get",
                "/v1/refunds/{refund}".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        refund: str,
        /,
        params: Optional["RefundRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Retrieves the details of an existing refund.
        
        See https://docs.zoneless.com/refunds/retrieve
        """
        return cast(
            "Refund",
            await self._request_async(
                "get",
                "/v1/refunds/{refund}".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        refund: str,
        /,
        params: Optional["RefundCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Cancels a refund that has the status `requires_action`, and puts its amount back on your available balance. A refund that has been sent cannot be canceled.
        
        See https://docs.zoneless.com/refunds/cancel
        """
        return cast(
            "Refund",
            self._request(
                "post",
                "/v1/refunds/{refund}/cancel".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        refund: str,
        /,
        params: Optional["RefundCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Refund":
        """
        Cancels a refund that has the status `requires_action`, and puts its amount back on your available balance. A refund that has been sent cannot be canceled.
        
        See https://docs.zoneless.com/refunds/cancel
        """
        return cast(
            "Refund",
            await self._request_async(
                "post",
                "/v1/refunds/{refund}/cancel".format(
                    refund=sanitize_id(refund),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
