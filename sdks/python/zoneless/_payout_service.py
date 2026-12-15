# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._payout_service_helpers import PayoutServiceHelpers
from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._payout import Payout
    from zoneless._payout_batch_build_response import PayoutBatchBuildResponse
    from zoneless._payout_batch_broadcast_response import PayoutBatchBroadcastResponse
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._payout_create_params import (
        PayoutCreateParams,
    )
    from zoneless.params._payout_list_params import (
        PayoutListParams,
    )
    from zoneless.params._payout_build_params import (
        PayoutBuildParams,
    )
    from zoneless.params._payout_broadcast_params import (
        PayoutBroadcastParams,
    )
    from zoneless.params._payout_update_params import (
        PayoutUpdateParams,
    )
    from zoneless.params._payout_retrieve_params import (
        PayoutRetrieveParams,
    )
    from zoneless.params._payout_cancel_params import (
        PayoutCancelParams,
    )


class PayoutService(PayoutServiceHelpers, ZonelessService):
    def create(
        self,
        params: "PayoutCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Sends funds from a connected account's balance to their Solana wallet. The connected account's balance must cover the payout amount, or you receive an "Insufficient Funds" error.
        
        See https://docs.zoneless.com/payouts/create
        """
        return cast(
            "Payout",
            self._request(
                "post",
                "/v1/payouts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "PayoutCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Sends funds from a connected account's balance to their Solana wallet. The connected account's balance must cover the payout amount, or you receive an "Insufficient Funds" error.
        
        See https://docs.zoneless.com/payouts/create
        """
        return cast(
            "Payout",
            await self._request_async(
                "post",
                "/v1/payouts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["PayoutListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Payout]":
        """
        Returns a list of existing payouts sent to connected account wallets. The payouts are returned in sorted order, with the most recently created payouts appearing first.
        
        See https://docs.zoneless.com/payouts/list
        """
        return cast(
            "ListObject[Payout]",
            self._request(
                "get",
                "/v1/payouts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["PayoutListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Payout]":
        """
        Returns a list of existing payouts sent to connected account wallets. The payouts are returned in sorted order, with the most recently created payouts appearing first.
        
        See https://docs.zoneless.com/payouts/list
        """
        return cast(
            "ListObject[Payout]",
            await self._request_async(
                "get",
                "/v1/payouts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def build(
        self,
        params: "PayoutBuildParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PayoutBatchBuildResponse":
        """
        Builds an unsigned batch payout transaction for multiple pending payouts. This enables self-custodial payouts: sign the returned Solana transaction locally with your platform's wallet, then submit it with the broadcast endpoint.
        
        See https://docs.zoneless.com/payouts/build
        """
        return cast(
            "PayoutBatchBuildResponse",
            self._request(
                "post",
                "/v1/payouts/build",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def build_async(
        self,
        params: "PayoutBuildParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PayoutBatchBuildResponse":
        """
        Builds an unsigned batch payout transaction for multiple pending payouts. This enables self-custodial payouts: sign the returned Solana transaction locally with your platform's wallet, then submit it with the broadcast endpoint.
        
        See https://docs.zoneless.com/payouts/build
        """
        return cast(
            "PayoutBatchBuildResponse",
            await self._request_async(
                "post",
                "/v1/payouts/build",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def broadcast(
        self,
        params: "PayoutBroadcastParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PayoutBatchBroadcastResponse":
        """
        Broadcasts a signed batch payout transaction to the Solana network, once it is checked to pay each payout and nobody else, and updates all included payouts to `paid` or `failed`. The transaction must be the signed form of the one returned by the build endpoint.
        
        See https://docs.zoneless.com/payouts/broadcast
        """
        return cast(
            "PayoutBatchBroadcastResponse",
            self._request(
                "post",
                "/v1/payouts/broadcast",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def broadcast_async(
        self,
        params: "PayoutBroadcastParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PayoutBatchBroadcastResponse":
        """
        Broadcasts a signed batch payout transaction to the Solana network, once it is checked to pay each payout and nobody else, and updates all included payouts to `paid` or `failed`. The transaction must be the signed form of the one returned by the build endpoint.
        
        See https://docs.zoneless.com/payouts/broadcast
        """
        return cast(
            "PayoutBatchBroadcastResponse",
            await self._request_async(
                "post",
                "/v1/payouts/broadcast",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        payout: str,
        /,
        params: Optional["PayoutUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Updates the specified payout. This request only accepts `metadata`.
        
        See https://docs.zoneless.com/payouts/update
        """
        return cast(
            "Payout",
            self._request(
                "post",
                "/v1/payouts/{payout}".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        payout: str,
        /,
        params: Optional["PayoutUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Updates the specified payout. This request only accepts `metadata`.
        
        See https://docs.zoneless.com/payouts/update
        """
        return cast(
            "Payout",
            await self._request_async(
                "post",
                "/v1/payouts/{payout}".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        payout: str,
        /,
        params: Optional["PayoutRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list.
        
        See https://docs.zoneless.com/payouts/retrieve
        """
        return cast(
            "Payout",
            self._request(
                "get",
                "/v1/payouts/{payout}".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        payout: str,
        /,
        params: Optional["PayoutRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list.
        
        See https://docs.zoneless.com/payouts/retrieve
        """
        return cast(
            "Payout",
            await self._request_async(
                "get",
                "/v1/payouts/{payout}".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        payout: str,
        /,
        params: Optional["PayoutCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Cancels a previously created payout if its status is `pending`, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.
        
        See https://docs.zoneless.com/payouts/cancel
        """
        return cast(
            "Payout",
            self._request(
                "post",
                "/v1/payouts/{payout}/cancel".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        payout: str,
        /,
        params: Optional["PayoutCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Payout":
        """
        Cancels a previously created payout if its status is `pending`, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.
        
        See https://docs.zoneless.com/payouts/cancel
        """
        return cast(
            "Payout",
            await self._request_async(
                "post",
                "/v1/payouts/{payout}/cancel".format(
                    payout=sanitize_id(payout),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
