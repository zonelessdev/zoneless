# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._customer import Customer
    from zoneless._customer_tax_id_service import CustomerTaxIdService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._customer_create_params import (
        CustomerCreateParams,
    )
    from zoneless.params._customer_list_params import (
        CustomerListParams,
    )
    from zoneless.params._customer_update_params import (
        CustomerUpdateParams,
    )
    from zoneless.params._customer_retrieve_params import (
        CustomerRetrieveParams,
    )
    from zoneless.params._customer_delete_params import (
        CustomerDeleteParams,
    )

_subservices = {
    "tax_ids": ["zoneless._customer_tax_id_service", "CustomerTaxIdService"],
}


class CustomerService(ZonelessService):
    tax_ids: "CustomerTaxIdService"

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
        params: Optional["CustomerCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Creates a new customer object.
        
        See https://docs.zoneless.com/customers/create
        """
        return cast(
            "Customer",
            self._request(
                "post",
                "/v1/customers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["CustomerCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Creates a new customer object.
        
        See https://docs.zoneless.com/customers/create
        """
        return cast(
            "Customer",
            await self._request_async(
                "post",
                "/v1/customers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["CustomerListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Customer]":
        """
        Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.
        
        See https://docs.zoneless.com/customers/list
        """
        return cast(
            "ListObject[Customer]",
            self._request(
                "get",
                "/v1/customers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["CustomerListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Customer]":
        """
        Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.
        
        See https://docs.zoneless.com/customers/list
        """
        return cast(
            "ListObject[Customer]",
            await self._request_async(
                "get",
                "/v1/customers",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        customer: str,
        /,
        params: Optional["CustomerUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/customers/update
        """
        return cast(
            "Customer",
            self._request(
                "post",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        customer: str,
        /,
        params: Optional["CustomerUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/customers/update
        """
        return cast(
            "Customer",
            await self._request_async(
                "post",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        customer: str,
        /,
        params: Optional["CustomerRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Retrieves a Customer object.
        
        See https://docs.zoneless.com/customers/retrieve
        """
        return cast(
            "Customer",
            self._request(
                "get",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        customer: str,
        /,
        params: Optional["CustomerRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Retrieves a Customer object.
        
        See https://docs.zoneless.com/customers/retrieve
        """
        return cast(
            "Customer",
            await self._request_async(
                "get",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        customer: str,
        /,
        params: Optional["CustomerDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.
        
        See https://docs.zoneless.com/customers/delete
        """
        return cast(
            "Customer",
            self._request(
                "delete",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        customer: str,
        /,
        params: Optional["CustomerDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Customer":
        """
        Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.
        
        See https://docs.zoneless.com/customers/delete
        """
        return cast(
            "Customer",
            await self._request_async(
                "delete",
                "/v1/customers/{customer}".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
