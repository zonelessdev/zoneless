# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._product import Product
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._product_create_params import (
        ProductCreateParams,
    )
    from zoneless.params._product_list_params import (
        ProductListParams,
    )
    from zoneless.params._product_update_params import (
        ProductUpdateParams,
    )
    from zoneless.params._product_retrieve_params import (
        ProductRetrieveParams,
    )
    from zoneless.params._product_delete_params import (
        ProductDeleteParams,
    )


class ProductService(ZonelessService):
    def create(
        self,
        params: "ProductCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Creates a new product object.
        
        See https://docs.zoneless.com/products/create
        """
        return cast(
            "Product",
            self._request(
                "post",
                "/v1/products",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "ProductCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Creates a new product object.
        
        See https://docs.zoneless.com/products/create
        """
        return cast(
            "Product",
            await self._request_async(
                "post",
                "/v1/products",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["ProductListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Product]":
        """
        Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.
        
        See https://docs.zoneless.com/products/list
        """
        return cast(
            "ListObject[Product]",
            self._request(
                "get",
                "/v1/products",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["ProductListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Product]":
        """
        Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.
        
        See https://docs.zoneless.com/products/list
        """
        return cast(
            "ListObject[Product]",
            await self._request_async(
                "get",
                "/v1/products",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        id: str,
        /,
        params: Optional["ProductUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/products/update
        """
        return cast(
            "Product",
            self._request(
                "post",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        id: str,
        /,
        params: Optional["ProductUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Updates the specific product by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/products/update
        """
        return cast(
            "Product",
            await self._request_async(
                "post",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        id: str,
        /,
        params: Optional["ProductRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list.
        
        See https://docs.zoneless.com/products/retrieve
        """
        return cast(
            "Product",
            self._request(
                "get",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        id: str,
        /,
        params: Optional["ProductRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list.
        
        See https://docs.zoneless.com/products/retrieve
        """
        return cast(
            "Product",
            await self._request_async(
                "get",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        id: str,
        /,
        params: Optional["ProductDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Deletes an existing product.
        
        See https://docs.zoneless.com/products/delete
        """
        return cast(
            "Product",
            self._request(
                "delete",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        id: str,
        /,
        params: Optional["ProductDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Product":
        """
        Deletes an existing product.
        
        See https://docs.zoneless.com/products/delete
        """
        return cast(
            "Product",
            await self._request_async(
                "delete",
                "/v1/products/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
