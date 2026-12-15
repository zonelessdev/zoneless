# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._promotion_code import PromotionCode
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._promotion_code_create_params import (
        PromotionCodeCreateParams,
    )
    from zoneless.params._promotion_code_list_params import (
        PromotionCodeListParams,
    )
    from zoneless.params._promotion_code_update_params import (
        PromotionCodeUpdateParams,
    )
    from zoneless.params._promotion_code_retrieve_params import (
        PromotionCodeRetrieveParams,
    )


class PromotionCodeService(ZonelessService):
    def create(
        self,
        params: "PromotionCodeCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Creates a promotion code for a coupon. What you leave out has no limit, except that a code expires when its coupon does.
        
        See https://docs.zoneless.com/promotion-codes/create
        """
        return cast(
            "PromotionCode",
            self._request(
                "post",
                "/v1/promotion_codes",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "PromotionCodeCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Creates a promotion code for a coupon. What you leave out has no limit, except that a code expires when its coupon does.
        
        See https://docs.zoneless.com/promotion-codes/create
        """
        return cast(
            "PromotionCode",
            await self._request_async(
                "post",
                "/v1/promotion_codes",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["PromotionCodeListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PromotionCode]":
        """
        Returns a list of your promotion codes, the newest first.
        
        See https://docs.zoneless.com/promotion-codes/list
        """
        return cast(
            "ListObject[PromotionCode]",
            self._request(
                "get",
                "/v1/promotion_codes",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["PromotionCodeListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[PromotionCode]":
        """
        Returns a list of your promotion codes, the newest first.
        
        See https://docs.zoneless.com/promotion-codes/list
        """
        return cast(
            "ListObject[PromotionCode]",
            await self._request_async(
                "get",
                "/v1/promotion_codes",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        promotion_code: str,
        /,
        params: Optional["PromotionCodeUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Turns a promotion code off or on, or updates its metadata. Nothing else of it can be changed. A code that is off cannot be entered at checkout; a discount that was given with it stays.
        
        See https://docs.zoneless.com/promotion-codes/update
        """
        return cast(
            "PromotionCode",
            self._request(
                "post",
                "/v1/promotion_codes/{promotion_code}".format(
                    promotion_code=sanitize_id(promotion_code),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        promotion_code: str,
        /,
        params: Optional["PromotionCodeUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Turns a promotion code off or on, or updates its metadata. Nothing else of it can be changed. A code that is off cannot be entered at checkout; a discount that was given with it stays.
        
        See https://docs.zoneless.com/promotion-codes/update
        """
        return cast(
            "PromotionCode",
            await self._request_async(
                "post",
                "/v1/promotion_codes/{promotion_code}".format(
                    promotion_code=sanitize_id(promotion_code),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        promotion_code: str,
        /,
        params: Optional["PromotionCodeRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Retrieves the promotion code with the given ID. To find one by the code a customer enters, [list the promotion codes](https://docs.zoneless.com/promotion-codes/list) with that `code`.
        
        See https://docs.zoneless.com/promotion-codes/retrieve
        """
        return cast(
            "PromotionCode",
            self._request(
                "get",
                "/v1/promotion_codes/{promotion_code}".format(
                    promotion_code=sanitize_id(promotion_code),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        promotion_code: str,
        /,
        params: Optional["PromotionCodeRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "PromotionCode":
        """
        Retrieves the promotion code with the given ID. To find one by the code a customer enters, [list the promotion codes](https://docs.zoneless.com/promotion-codes/list) with that `code`.
        
        See https://docs.zoneless.com/promotion-codes/retrieve
        """
        return cast(
            "PromotionCode",
            await self._request_async(
                "get",
                "/v1/promotion_codes/{promotion_code}".format(
                    promotion_code=sanitize_id(promotion_code),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
