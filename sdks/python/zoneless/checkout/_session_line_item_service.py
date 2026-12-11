# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._line_item import LineItem
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params.checkout._session_line_item_list_params import (
        SessionLineItemListParams,
    )


class SessionLineItemService(ZonelessService):
    def list(
        self,
        session: str,
        /,
        params: Optional["SessionLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[LineItem]":
        """
        Returns a Checkout Session's line items directly, without expanding `line_items` on the whole Session.
        
        See https://docs.zoneless.com/checkout-sessions/list-line-items
        """
        return cast(
            "ListObject[LineItem]",
            self._request(
                "get",
                "/v1/checkout/sessions/{session}/line_items".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        session: str,
        /,
        params: Optional["SessionLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[LineItem]":
        """
        Returns a Checkout Session's line items directly, without expanding `line_items` on the whole Session.
        
        See https://docs.zoneless.com/checkout-sessions/list-line-items
        """
        return cast(
            "ListObject[LineItem]",
            await self._request_async(
                "get",
                "/v1/checkout/sessions/{session}/line_items".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
