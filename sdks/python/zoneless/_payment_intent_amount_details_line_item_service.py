# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._payment_intent_amount_details_line_item import PaymentIntentAmountDetailsLineItem
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._payment_intent_amount_details_line_item_list_params import (
        PaymentIntentAmountDetailsLineItemListParams,
    )


class PaymentIntentAmountDetailsLineItemService(ZonelessService):
    def list(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentAmountDetailsLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentIntentAmountDetailsLineItem]":
        """
        Lists all line items under `amount_details` for a given PaymentIntent.
        
        See https://docs.zoneless.com/payment-intents/amount-details-line-items
        """
        return cast(
            "ListObject[PaymentIntentAmountDetailsLineItem]",
            self._request(
                "get",
                "/v1/payment_intents/{intent}/amount_details_line_items".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentAmountDetailsLineItemListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentIntentAmountDetailsLineItem]":
        """
        Lists all line items under `amount_details` for a given PaymentIntent.
        
        See https://docs.zoneless.com/payment-intents/amount-details-line-items
        """
        return cast(
            "ListObject[PaymentIntentAmountDetailsLineItem]",
            await self._request_async(
                "get",
                "/v1/payment_intents/{intent}/amount_details_line_items".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
