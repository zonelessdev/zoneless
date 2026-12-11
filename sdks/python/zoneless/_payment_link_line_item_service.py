# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._line_item import LineItem
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._payment_link_line_item_list_params import (
        PaymentLinkLineItemListParams,
    )


class PaymentLinkLineItemService(ZonelessService):
    def list(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[LineItem]":
        """
        Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few.
        
        See https://docs.zoneless.com/payment-links/list-line-items
        """
        return cast(
            "ListObject[LineItem]",
            self._request(
                "get",
                "/v1/payment_links/{payment_link}/line_items".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        payment_link: str,
        /,
        params: Optional["PaymentLinkLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[LineItem]":
        """
        Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few.
        
        See https://docs.zoneless.com/payment-links/list-line-items
        """
        return cast(
            "ListObject[LineItem]",
            await self._request_async(
                "get",
                "/v1/payment_links/{payment_link}/line_items".format(
                    payment_link=sanitize_id(payment_link),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
