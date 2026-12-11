# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._charge import Charge
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._charge_create_params import (
        ChargeCreateParams,
    )
    from zoneless.params._charge_list_params import (
        ChargeListParams,
    )
    from zoneless.params._charge_capture_params import (
        ChargeCaptureParams,
    )
    from zoneless.params._charge_update_params import (
        ChargeUpdateParams,
    )
    from zoneless.params._charge_retrieve_params import (
        ChargeRetrieveParams,
    )


class ChargeService(ZonelessService):
    def create(
        self,
        params: "ChargeCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Creates a charge directly. This is retained for API compatibility; for new integrations, create and confirm a PaymentIntent, which creates the Charge for you.
        
        See https://docs.zoneless.com/charges/create
        """
        return cast(
            "Charge",
            self._request(
                "post",
                "/v1/charges",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "ChargeCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Creates a charge directly. This is retained for API compatibility; for new integrations, create and confirm a PaymentIntent, which creates the Charge for you.
        
        See https://docs.zoneless.com/charges/create
        """
        return cast(
            "Charge",
            await self._request_async(
                "post",
                "/v1/charges",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["ChargeListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Charge]":
        """
        Returns a list of charges you've previously created. The charges are returned in sorted order, with the most recent charges appearing first.
        
        See https://docs.zoneless.com/charges/list
        """
        return cast(
            "ListObject[Charge]",
            self._request(
                "get",
                "/v1/charges",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["ChargeListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Charge]":
        """
        Returns a list of charges you've previously created. The charges are returned in sorted order, with the most recent charges appearing first.
        
        See https://docs.zoneless.com/charges/list
        """
        return cast(
            "ListObject[Charge]",
            await self._request_async(
                "get",
                "/v1/charges",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def capture(
        self,
        charge: str,
        /,
        params: Optional["ChargeCaptureParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Captures the payment of an existing, uncaptured charge that was created with `capture` set to `false`. Uncaptured payments expire a set number of days after they are created (7 by default), after which capture attempts fail.
        
        See https://docs.zoneless.com/charges/capture
        """
        return cast(
            "Charge",
            self._request(
                "post",
                "/v1/charges/{charge}/capture".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def capture_async(
        self,
        charge: str,
        /,
        params: Optional["ChargeCaptureParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Captures the payment of an existing, uncaptured charge that was created with `capture` set to `false`. Uncaptured payments expire a set number of days after they are created (7 by default), after which capture attempts fail.
        
        See https://docs.zoneless.com/charges/capture
        """
        return cast(
            "Charge",
            await self._request_async(
                "post",
                "/v1/charges/{charge}/capture".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        charge: str,
        /,
        params: Optional["ChargeUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Updates the specified charge by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/charges/update
        """
        return cast(
            "Charge",
            self._request(
                "post",
                "/v1/charges/{charge}".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        charge: str,
        /,
        params: Optional["ChargeUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Updates the specified charge by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/charges/update
        """
        return cast(
            "Charge",
            await self._request_async(
                "post",
                "/v1/charges/{charge}".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        charge: str,
        /,
        params: Optional["ChargeRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Retrieves the details of a charge that has previously been created.
        
        See https://docs.zoneless.com/charges/retrieve
        """
        return cast(
            "Charge",
            self._request(
                "get",
                "/v1/charges/{charge}".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        charge: str,
        /,
        params: Optional["ChargeRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Charge":
        """
        Retrieves the details of a charge that has previously been created.
        
        See https://docs.zoneless.com/charges/retrieve
        """
        return cast(
            "Charge",
            await self._request_async(
                "get",
                "/v1/charges/{charge}".format(
                    charge=sanitize_id(charge),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
