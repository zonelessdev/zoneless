# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._payment_link import PaymentLink
    from zoneless._payment_link_line_item_service import PaymentLinkLineItemService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._payment_link_create_params import (
        PaymentLinkCreateParams,
    )
    from zoneless.params._payment_link_list_params import (
        PaymentLinkListParams,
    )
    from zoneless.params._payment_link_update_params import (
        PaymentLinkUpdateParams,
    )
    from zoneless.params._payment_link_retrieve_params import (
        PaymentLinkRetrieveParams,
    )

_subservices = {
    "line_items": ["zoneless._payment_link_line_item_service", "PaymentLinkLineItemService"],
}


class PaymentLinkService(ZonelessService):
    line_items: "PaymentLinkLineItemService"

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
        params: "PaymentLinkCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Creates a payment link.
        
        See https://docs.zoneless.com/payment-links/create
        """
        return cast(
            "PaymentLink",
            self._request(
                "post",
                "/v1/payment_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "PaymentLinkCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Creates a payment link.
        
        See https://docs.zoneless.com/payment-links/create
        """
        return cast(
            "PaymentLink",
            await self._request_async(
                "post",
                "/v1/payment_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["PaymentLinkListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentLink]":
        """
        Returns a list of your payment links.
        
        See https://docs.zoneless.com/payment-links/list
        """
        return cast(
            "ListObject[PaymentLink]",
            self._request(
                "get",
                "/v1/payment_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["PaymentLinkListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentLink]":
        """
        Returns a list of your payment links.
        
        See https://docs.zoneless.com/payment-links/list
        """
        return cast(
            "ListObject[PaymentLink]",
            await self._request_async(
                "get",
                "/v1/payment_links",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Updates a payment link.
        
        See https://docs.zoneless.com/payment-links/update
        """
        return cast(
            "PaymentLink",
            self._request(
                "post",
                "/v1/payment_links/{payment_link}".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Updates a payment link.
        
        See https://docs.zoneless.com/payment-links/update
        """
        return cast(
            "PaymentLink",
            await self._request_async(
                "post",
                "/v1/payment_links/{payment_link}".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Retrieves a payment link.
        
        See https://docs.zoneless.com/payment-links/retrieve
        """
        return cast(
            "PaymentLink",
            self._request(
                "get",
                "/v1/payment_links/{payment_link}".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentLink":
        """
        Retrieves a payment link.
        
        See https://docs.zoneless.com/payment-links/retrieve
        """
        return cast(
            "PaymentLink",
            await self._request_async(
                "get",
                "/v1/payment_links/{payment_link}".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
