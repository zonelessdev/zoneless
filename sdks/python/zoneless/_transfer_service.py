# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._transfer import Transfer
    from zoneless._transfer_reversal_service import TransferReversalService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._transfer_create_params import (
        TransferCreateParams,
    )
    from zoneless.params._transfer_list_params import (
        TransferListParams,
    )
    from zoneless.params._transfer_update_params import (
        TransferUpdateParams,
    )
    from zoneless.params._transfer_retrieve_params import (
        TransferRetrieveParams,
    )

_subservices = {
    "reversals": ["zoneless._transfer_reversal_service", "TransferReversalService"],
}


class TransferService(ZonelessService):
    reversals: "TransferReversalService"

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)

    def create(
        self,
        params: "TransferCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error.
        
        See https://docs.zoneless.com/transfers/create
        """
        return cast(
            "Transfer",
            self._request(
                "post",
                "/v1/transfers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "TransferCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error.
        
        See https://docs.zoneless.com/transfers/create
        """
        return cast(
            "Transfer",
            await self._request_async(
                "post",
                "/v1/transfers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["TransferListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Transfer]":
        """
        Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.
        
        See https://docs.zoneless.com/transfers/list
        """
        return cast(
            "ListObject[Transfer]",
            self._request(
                "get",
                "/v1/transfers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["TransferListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Transfer]":
        """
        Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.
        
        See https://docs.zoneless.com/transfers/list
        """
        return cast(
            "ListObject[Transfer]",
            await self._request_async(
                "get",
                "/v1/transfers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        transfer: str,
        /,
        params: Optional["TransferUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Updates the specified transfer by setting the values of the parameters passed. Only `description` and `metadata` can be updated after a transfer is created.
        
        See https://docs.zoneless.com/transfers/update
        """
        return cast(
            "Transfer",
            self._request(
                "post",
                "/v1/transfers/{transfer}".format(
                    transfer=sanitize_id(transfer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        transfer: str,
        /,
        params: Optional["TransferUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Updates the specified transfer by setting the values of the parameters passed. Only `description` and `metadata` can be updated after a transfer is created.
        
        See https://docs.zoneless.com/transfers/update
        """
        return cast(
            "Transfer",
            await self._request_async(
                "post",
                "/v1/transfers/{transfer}".format(
                    transfer=sanitize_id(transfer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        transfer: str,
        /,
        params: Optional["TransferRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list.
        
        See https://docs.zoneless.com/transfers/retrieve
        """
        return cast(
            "Transfer",
            self._request(
                "get",
                "/v1/transfers/{transfer}".format(
                    transfer=sanitize_id(transfer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        transfer: str,
        /,
        params: Optional["TransferRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Transfer":
        """
        Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list.
        
        See https://docs.zoneless.com/transfers/retrieve
        """
        return cast(
            "Transfer",
            await self._request_async(
                "get",
                "/v1/transfers/{transfer}".format(
                    transfer=sanitize_id(transfer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
