# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless.checkout._session import Session
    from zoneless.checkout._session_line_item_service import SessionLineItemService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params.checkout._session_create_params import (
        SessionCreateParams,
    )
    from zoneless.params.checkout._session_list_params import (
        SessionListParams,
    )
    from zoneless.params.checkout._session_update_params import (
        SessionUpdateParams,
    )
    from zoneless.params.checkout._session_retrieve_params import (
        SessionRetrieveParams,
    )
    from zoneless.params.checkout._session_expire_params import (
        SessionExpireParams,
    )

_subservices = {
    "line_items": ["zoneless.checkout._session_line_item_service", "SessionLineItemService"],
}


class SessionService(ZonelessService):
    line_items: "SessionLineItemService"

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
        params: Optional["SessionCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Creates a Checkout Session object. After creating the Session, redirect your customer to its `url` to begin Checkout.
        
        See https://docs.zoneless.com/checkout-sessions/create
        """
        return cast(
            "Session",
            self._request(
                "post",
                "/v1/checkout/sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["SessionCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Creates a Checkout Session object. After creating the Session, redirect your customer to its `url` to begin Checkout.
        
        See https://docs.zoneless.com/checkout-sessions/create
        """
        return cast(
            "Session",
            await self._request_async(
                "post",
                "/v1/checkout/sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["SessionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Session]":
        """
        Returns a list of Checkout Sessions.
        
        See https://docs.zoneless.com/checkout-sessions/list
        """
        return cast(
            "ListObject[Session]",
            self._request(
                "get",
                "/v1/checkout/sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["SessionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Session]":
        """
        Returns a list of Checkout Sessions.
        
        See https://docs.zoneless.com/checkout-sessions/list
        """
        return cast(
            "ListObject[Session]",
            await self._request_async(
                "get",
                "/v1/checkout/sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        session: str,
        /,
        params: Optional["SessionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Updates a Checkout Session object. You can only update Sessions that are in an `open` state.
        
        See https://docs.zoneless.com/checkout-sessions/update
        """
        return cast(
            "Session",
            self._request(
                "post",
                "/v1/checkout/sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        session: str,
        /,
        params: Optional["SessionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Updates a Checkout Session object. You can only update Sessions that are in an `open` state.
        
        See https://docs.zoneless.com/checkout-sessions/update
        """
        return cast(
            "Session",
            await self._request_async(
                "post",
                "/v1/checkout/sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        session: str,
        /,
        params: Optional["SessionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Retrieves a Checkout Session object.
        
        See https://docs.zoneless.com/checkout-sessions/retrieve
        """
        return cast(
            "Session",
            self._request(
                "get",
                "/v1/checkout/sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        session: str,
        /,
        params: Optional["SessionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Retrieves a Checkout Session object.
        
        See https://docs.zoneless.com/checkout-sessions/retrieve
        """
        return cast(
            "Session",
            await self._request_async(
                "get",
                "/v1/checkout/sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def expire(
        self,
        session: str,
        /,
        params: Optional["SessionExpireParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.
        
        See https://docs.zoneless.com/checkout-sessions/expire
        """
        return cast(
            "Session",
            self._request(
                "post",
                "/v1/checkout/sessions/{session}/expire".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def expire_async(
        self,
        session: str,
        /,
        params: Optional["SessionExpireParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Session":
        """
        Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.
        
        See https://docs.zoneless.com/checkout-sessions/expire
        """
        return cast(
            "Session",
            await self._request_async(
                "post",
                "/v1/checkout/sessions/{session}/expire".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
