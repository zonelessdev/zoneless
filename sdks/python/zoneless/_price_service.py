# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._price import Price
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._price_create_params import (
        PriceCreateParams,
    )
    from zoneless.params._price_list_params import (
        PriceListParams,
    )
    from zoneless.params._price_update_params import (
        PriceUpdateParams,
    )
    from zoneless.params._price_retrieve_params import (
        PriceRetrieveParams,
    )


class PriceService(ZonelessService):
    def create(
        self,
        params: "PriceCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Creates a new price for an existing product.
        """
        return cast(
            "Price",
            self._request(
                "post",
                "/v1/prices",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "PriceCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Creates a new price for an existing product.
        """
        return cast(
            "Price",
            await self._request_async(
                "post",
                "/v1/prices",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["PriceListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Price]":
        """
        Returns a list of your prices. The prices are returned sorted by creation date, with the most recently created prices appearing first.
        """
        return cast(
            "ListObject[Price]",
            self._request(
                "get",
                "/v1/prices",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["PriceListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Price]":
        """
        Returns a list of your prices. The prices are returned sorted by creation date, with the most recently created prices appearing first.
        """
        return cast(
            "ListObject[Price]",
            await self._request_async(
                "get",
                "/v1/prices",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        price: str,
        /,
        params: Optional["PriceUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        """
        return cast(
            "Price",
            self._request(
                "post",
                "/v1/prices/{price}".format(
                    price=sanitize_id(price),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        price: str,
        /,
        params: Optional["PriceUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        """
        return cast(
            "Price",
            await self._request_async(
                "post",
                "/v1/prices/{price}".format(
                    price=sanitize_id(price),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        price: str,
        /,
        params: Optional["PriceRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Retrieves the price with the given ID.
        """
        return cast(
            "Price",
            self._request(
                "get",
                "/v1/prices/{price}".format(
                    price=sanitize_id(price),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        price: str,
        /,
        params: Optional["PriceRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Price":
        """
        Retrieves the price with the given ID.
        """
        return cast(
            "Price",
            await self._request_async(
                "get",
                "/v1/prices/{price}".format(
                    price=sanitize_id(price),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
