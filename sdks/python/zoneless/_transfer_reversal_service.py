# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._transfer_reversal import TransferReversal
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._transfer_reversal_create_params import (
        TransferReversalCreateParams,
    )
    from zoneless.params._transfer_reversal_list_params import (
        TransferReversalListParams,
    )
    from zoneless.params._transfer_reversal_update_params import (
        TransferReversalUpdateParams,
    )
    from zoneless.params._transfer_reversal_retrieve_params import (
        TransferReversalRetrieveParams,
    )


class TransferReversalService(ZonelessService):
    def create(
        self,
        id: str,
        /,
        params: Optional["TransferReversalCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Reverses a transfer. Give an `amount` to reverse part of it. You can do so more than once, until the whole transfer has been reversed.
        
        The amount is added to your available balance and taken off the connected account's.
        
        See https://docs.zoneless.com/transfer-reversals/create
        """
        return cast(
            "TransferReversal",
            self._request(
                "post",
                "/v1/transfers/{id}/reversals".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        id: str,
        /,
        params: Optional["TransferReversalCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Reverses a transfer. Give an `amount` to reverse part of it. You can do so more than once, until the whole transfer has been reversed.
        
        The amount is added to your available balance and taken off the connected account's.
        
        See https://docs.zoneless.com/transfer-reversals/create
        """
        return cast(
            "TransferReversal",
            await self._request_async(
                "post",
                "/v1/transfers/{id}/reversals".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        id: str,
        /,
        params: Optional["TransferReversalListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[TransferReversal]":
        """
        Returns a list of the reversals of a transfer, the newest first. The transfer holds the 10 newest in its `reversals` property. Use this endpoint to page through the rest.
        
        See https://docs.zoneless.com/transfer-reversals/list
        """
        return cast(
            "ListObject[TransferReversal]",
            self._request(
                "get",
                "/v1/transfers/{id}/reversals".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        id: str,
        /,
        params: Optional["TransferReversalListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[TransferReversal]":
        """
        Returns a list of the reversals of a transfer, the newest first. The transfer holds the 10 newest in its `reversals` property. Use this endpoint to page through the rest.
        
        See https://docs.zoneless.com/transfer-reversals/list
        """
        return cast(
            "ListObject[TransferReversal]",
            await self._request_async(
                "get",
                "/v1/transfers/{id}/reversals".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        transfer: str,
        id: str,
        /,
        params: Optional["TransferReversalUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Updates the `metadata` of a reversal. Nothing else of a reversal can be changed.
        
        See https://docs.zoneless.com/transfer-reversals/update
        """
        return cast(
            "TransferReversal",
            self._request(
                "post",
                "/v1/transfers/{transfer}/reversals/{id}".format(
                    transfer=sanitize_id(transfer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        transfer: str,
        id: str,
        /,
        params: Optional["TransferReversalUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Updates the `metadata` of a reversal. Nothing else of a reversal can be changed.
        
        See https://docs.zoneless.com/transfer-reversals/update
        """
        return cast(
            "TransferReversal",
            await self._request_async(
                "post",
                "/v1/transfers/{transfer}/reversals/{id}".format(
                    transfer=sanitize_id(transfer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        transfer: str,
        id: str,
        /,
        params: Optional["TransferReversalRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Retrieves a reversal of a transfer. The transfer itself holds its 10 newest.
        
        See https://docs.zoneless.com/transfer-reversals/retrieve
        """
        return cast(
            "TransferReversal",
            self._request(
                "get",
                "/v1/transfers/{transfer}/reversals/{id}".format(
                    transfer=sanitize_id(transfer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        transfer: str,
        id: str,
        /,
        params: Optional["TransferReversalRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TransferReversal":
        """
        Retrieves a reversal of a transfer. The transfer itself holds its 10 newest.
        
        See https://docs.zoneless.com/transfer-reversals/retrieve
        """
        return cast(
            "TransferReversal",
            await self._request_async(
                "get",
                "/v1/transfers/{transfer}/reversals/{id}".format(
                    transfer=sanitize_id(transfer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
