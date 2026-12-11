# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._payment_intent import PaymentIntent
    from zoneless._payment_intent_amount_details_line_item_service import PaymentIntentAmountDetailsLineItemService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._payment_intent_create_params import (
        PaymentIntentCreateParams,
    )
    from zoneless.params._payment_intent_list_params import (
        PaymentIntentListParams,
    )
    from zoneless.params._payment_intent_update_params import (
        PaymentIntentUpdateParams,
    )
    from zoneless.params._payment_intent_retrieve_params import (
        PaymentIntentRetrieveParams,
    )
    from zoneless.params._payment_intent_cancel_params import (
        PaymentIntentCancelParams,
    )

_subservices = {
    "amount_details_line_items": ["zoneless._payment_intent_amount_details_line_item_service", "PaymentIntentAmountDetailsLineItemService"],
}


class PaymentIntentService(ZonelessService):
    amount_details_line_items: "PaymentIntentAmountDetailsLineItemService"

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
        params: "PaymentIntentCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Creates a PaymentIntent object. After creation, attach a payment method and confirm the PaymentIntent to continue the payment. Create exactly one PaymentIntent per order or checkout session.
        
        See https://docs.zoneless.com/payment-intents/create
        """
        return cast(
            "PaymentIntent",
            self._request(
                "post",
                "/v1/payment_intents",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "PaymentIntentCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Creates a PaymentIntent object. After creation, attach a payment method and confirm the PaymentIntent to continue the payment. Create exactly one PaymentIntent per order or checkout session.
        
        See https://docs.zoneless.com/payment-intents/create
        """
        return cast(
            "PaymentIntent",
            await self._request_async(
                "post",
                "/v1/payment_intents",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["PaymentIntentListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentIntent]":
        """
        Returns a list of PaymentIntents.
        
        See https://docs.zoneless.com/payment-intents/list
        """
        return cast(
            "ListObject[PaymentIntent]",
            self._request(
                "get",
                "/v1/payment_intents",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["PaymentIntentListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PaymentIntent]":
        """
        Returns a list of PaymentIntents.
        
        See https://docs.zoneless.com/payment-intents/list
        """
        return cast(
            "ListObject[PaymentIntent]",
            await self._request_async(
                "get",
                "/v1/payment_intents",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Updates properties on a PaymentIntent object without confirming. A PaymentIntent can only be updated while its status is `requires_payment_method`, `requires_confirmation`, or `requires_action`.
        
        See https://docs.zoneless.com/payment-intents/update
        """
        return cast(
            "PaymentIntent",
            self._request(
                "post",
                "/v1/payment_intents/{intent}".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Updates properties on a PaymentIntent object without confirming. A PaymentIntent can only be updated while its status is `requires_payment_method`, `requires_confirmation`, or `requires_action`.
        
        See https://docs.zoneless.com/payment-intents/update
        """
        return cast(
            "PaymentIntent",
            await self._request_async(
                "post",
                "/v1/payment_intents/{intent}".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Retrieves the details of a PaymentIntent that has previously been created.
        
        See https://docs.zoneless.com/payment-intents/retrieve
        """
        return cast(
            "PaymentIntent",
            self._request(
                "get",
                "/v1/payment_intents/{intent}".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Retrieves the details of a PaymentIntent that has previously been created.
        
        See https://docs.zoneless.com/payment-intents/retrieve
        """
        return cast(
            "PaymentIntent",
            await self._request_async(
                "get",
                "/v1/payment_intents/{intent}".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Cancels a PaymentIntent whose status is `requires_payment_method`, `requires_capture`, `requires_confirmation`, `requires_action`, or (in rare cases) `processing`. After cancellation, no additional charges are made and operations on the PaymentIntent fail with an error.
        
        See https://docs.zoneless.com/payment-intents/cancel
        """
        return cast(
            "PaymentIntent",
            self._request(
                "post",
                "/v1/payment_intents/{intent}/cancel".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        intent: str,
        /,
        params: Optional["PaymentIntentCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PaymentIntent":
        """
        Cancels a PaymentIntent whose status is `requires_payment_method`, `requires_capture`, `requires_confirmation`, `requires_action`, or (in rare cases) `processing`. After cancellation, no additional charges are made and operations on the PaymentIntent fail with an error.
        
        See https://docs.zoneless.com/payment-intents/cancel
        """
        return cast(
            "PaymentIntent",
            await self._request_async(
                "post",
                "/v1/payment_intents/{intent}/cancel".format(
                    intent=sanitize_id(intent),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
