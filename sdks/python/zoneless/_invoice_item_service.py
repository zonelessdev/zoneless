# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._invoice_item import InvoiceItem
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._invoice_item_create_params import (
        InvoiceItemCreateParams,
    )
    from zoneless.params._invoice_item_list_params import (
        InvoiceItemListParams,
    )
    from zoneless.params._invoice_item_update_params import (
        InvoiceItemUpdateParams,
    )
    from zoneless.params._invoice_item_retrieve_params import (
        InvoiceItemRetrieveParams,
    )
    from zoneless.params._invoice_item_delete_params import (
        InvoiceItemDeleteParams,
    )


class InvoiceItemService(ZonelessService):
    def create(
        self,
        params: Optional["InvoiceItemCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.
        
        See https://docs.zoneless.com/invoiceitems/create
        """
        return cast(
            "InvoiceItem",
            self._request(
                "post",
                "/v1/invoiceitems",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["InvoiceItemCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.
        
        See https://docs.zoneless.com/invoiceitems/create
        """
        return cast(
            "InvoiceItem",
            await self._request_async(
                "post",
                "/v1/invoiceitems",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["InvoiceItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[InvoiceItem]":
        """
        Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.
        
        See https://docs.zoneless.com/invoiceitems/list
        """
        return cast(
            "ListObject[InvoiceItem]",
            self._request(
                "get",
                "/v1/invoiceitems",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["InvoiceItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[InvoiceItem]":
        """
        Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.
        
        See https://docs.zoneless.com/invoiceitems/list
        """
        return cast(
            "ListObject[InvoiceItem]",
            await self._request_async(
                "get",
                "/v1/invoiceitems",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.
        
        See https://docs.zoneless.com/invoiceitems/update
        """
        return cast(
            "InvoiceItem",
            self._request(
                "post",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.
        
        See https://docs.zoneless.com/invoiceitems/update
        """
        return cast(
            "InvoiceItem",
            await self._request_async(
                "post",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Retrieves the invoice item with the given ID.
        
        See https://docs.zoneless.com/invoiceitems/retrieve
        """
        return cast(
            "InvoiceItem",
            self._request(
                "get",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Retrieves the invoice item with the given ID.
        
        See https://docs.zoneless.com/invoiceitems/retrieve
        """
        return cast(
            "InvoiceItem",
            await self._request_async(
                "get",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.
        
        See https://docs.zoneless.com/invoiceitems/delete
        """
        return cast(
            "InvoiceItem",
            self._request(
                "delete",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        invoiceitem: str,
        /,
        params: Optional["InvoiceItemDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "InvoiceItem":
        """
        Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if they're attached to a draft invoice.
        
        See https://docs.zoneless.com/invoiceitems/delete
        """
        return cast(
            "InvoiceItem",
            await self._request_async(
                "delete",
                "/v1/invoiceitems/{invoiceitem}".format(
                    invoiceitem=sanitize_id(invoiceitem),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
