# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._coupon import Coupon
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._coupon_create_params import (
        CouponCreateParams,
    )
    from zoneless.params._coupon_list_params import (
        CouponListParams,
    )
    from zoneless.params._coupon_update_params import (
        CouponUpdateParams,
    )
    from zoneless.params._coupon_retrieve_params import (
        CouponRetrieveParams,
    )
    from zoneless.params._coupon_delete_params import (
        CouponDeleteParams,
    )


class CouponService(ZonelessService):
    def create(
        self,
        params: Optional["CouponCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Creates a coupon that takes off a percentage, in `percent_off`, or an amount, in `amount_off` and `currency`. What it takes off cannot be changed afterwards. A percentage is rounded to the nearest cent, and an amount that is more than the total makes it zero.
        
        See https://docs.zoneless.com/coupons/create
        """
        return cast(
            "Coupon",
            self._request(
                "post",
                "/v1/coupons",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["CouponCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Creates a coupon that takes off a percentage, in `percent_off`, or an amount, in `amount_off` and `currency`. What it takes off cannot be changed afterwards. A percentage is rounded to the nearest cent, and an amount that is more than the total makes it zero.
        
        See https://docs.zoneless.com/coupons/create
        """
        return cast(
            "Coupon",
            await self._request_async(
                "post",
                "/v1/coupons",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["CouponListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Coupon]":
        """
        Returns a list of your coupons, the newest first.
        
        See https://docs.zoneless.com/coupons/list
        """
        return cast(
            "ListObject[Coupon]",
            self._request(
                "get",
                "/v1/coupons",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["CouponListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Coupon]":
        """
        Returns a list of your coupons, the newest first.
        
        See https://docs.zoneless.com/coupons/list
        """
        return cast(
            "ListObject[Coupon]",
            await self._request_async(
                "get",
                "/v1/coupons",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        coupon: str,
        /,
        params: Optional["CouponUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Updates the name or the metadata of a coupon. What it takes off, and its limits, cannot be changed.
        
        See https://docs.zoneless.com/coupons/update
        """
        return cast(
            "Coupon",
            self._request(
                "post",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        coupon: str,
        /,
        params: Optional["CouponUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Updates the name or the metadata of a coupon. What it takes off, and its limits, cannot be changed.
        
        See https://docs.zoneless.com/coupons/update
        """
        return cast(
            "Coupon",
            await self._request_async(
                "post",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        coupon: str,
        /,
        params: Optional["CouponRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Retrieves the coupon with the given ID.
        
        See https://docs.zoneless.com/coupons/retrieve
        """
        return cast(
            "Coupon",
            self._request(
                "get",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        coupon: str,
        /,
        params: Optional["CouponRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Retrieves the coupon with the given ID.
        
        See https://docs.zoneless.com/coupons/retrieve
        """
        return cast(
            "Coupon",
            await self._request_async(
                "get",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        coupon: str,
        /,
        params: Optional["CouponDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Deletes a coupon and turns its promotion codes off. No new discount can be given with it. One that was given stays, on a Checkout Session that is still open too. Once a coupon is deleted, its ID can be used for a new one.
        
        See https://docs.zoneless.com/coupons/delete
        """
        return cast(
            "Coupon",
            self._request(
                "delete",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        coupon: str,
        /,
        params: Optional["CouponDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Coupon":
        """
        Deletes a coupon and turns its promotion codes off. No new discount can be given with it. One that was given stays, on a Checkout Session that is still open too. Once a coupon is deleted, its ID can be used for a new one.
        
        See https://docs.zoneless.com/coupons/delete
        """
        return cast(
            "Coupon",
            await self._request_async(
                "delete",
                "/v1/coupons/{coupon}".format(
                    coupon=sanitize_id(coupon),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
