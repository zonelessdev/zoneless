# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._tax_id import TaxId
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._customer_tax_id_create_params import (
        CustomerTaxIdCreateParams,
    )
    from zoneless.params._customer_tax_id_list_params import (
        CustomerTaxIdListParams,
    )
    from zoneless.params._customer_tax_id_retrieve_params import (
        CustomerTaxIdRetrieveParams,
    )
    from zoneless.params._customer_tax_id_delete_params import (
        CustomerTaxIdDeleteParams,
    )


class CustomerTaxIdService(ZonelessService):
    def create(
        self,
        customer: str,
        /,
        params: "CustomerTaxIdCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Creates a new tax ID for a customer, who can have up to five. A tax ID cannot be changed: to correct one, delete it and create another.
        
        See https://docs.zoneless.com/tax-ids/create
        """
        return cast(
            "TaxId",
            self._request(
                "post",
                "/v1/customers/{customer}/tax_ids".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        customer: str,
        /,
        params: "CustomerTaxIdCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Creates a new tax ID for a customer, who can have up to five. A tax ID cannot be changed: to correct one, delete it and create another.
        
        See https://docs.zoneless.com/tax-ids/create
        """
        return cast(
            "TaxId",
            await self._request_async(
                "post",
                "/v1/customers/{customer}/tax_ids".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        customer: str,
        /,
        params: Optional["CustomerTaxIdListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[TaxId]":
        """
        Returns a list of the tax IDs of a customer, in the order they were added.
        
        See https://docs.zoneless.com/tax-ids/list
        """
        return cast(
            "ListObject[TaxId]",
            self._request(
                "get",
                "/v1/customers/{customer}/tax_ids".format(
                    customer=sanitize_id(customer),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        customer: str,
        /,
        params: Optional["CustomerTaxIdListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[TaxId]":
        """
        Returns a list of the tax IDs of a customer, in the order they were added.
        
        See https://docs.zoneless.com/tax-ids/list
        """
        return cast(
            "ListObject[TaxId]",
            await self._request_async(
                "get",
                "/v1/customers/{customer}/tax_ids".format(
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
        id: str,
        /,
        params: Optional["CustomerTaxIdRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Retrieves the tax ID of a customer with the given ID.
        
        See https://docs.zoneless.com/tax-ids/retrieve
        """
        return cast(
            "TaxId",
            self._request(
                "get",
                "/v1/customers/{customer}/tax_ids/{id}".format(
                    customer=sanitize_id(customer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        customer: str,
        id: str,
        /,
        params: Optional["CustomerTaxIdRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Retrieves the tax ID of a customer with the given ID.
        
        See https://docs.zoneless.com/tax-ids/retrieve
        """
        return cast(
            "TaxId",
            await self._request_async(
                "get",
                "/v1/customers/{customer}/tax_ids/{id}".format(
                    customer=sanitize_id(customer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        customer: str,
        id: str,
        /,
        params: Optional["CustomerTaxIdDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Deletes a tax ID of a customer. The invoices it was copied onto keep it.
        
        See https://docs.zoneless.com/tax-ids/delete
        """
        return cast(
            "TaxId",
            self._request(
                "delete",
                "/v1/customers/{customer}/tax_ids/{id}".format(
                    customer=sanitize_id(customer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        customer: str,
        id: str,
        /,
        params: Optional["CustomerTaxIdDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "TaxId":
        """
        Deletes a tax ID of a customer. The invoices it was copied onto keep it.
        
        See https://docs.zoneless.com/tax-ids/delete
        """
        return cast(
            "TaxId",
            await self._request_async(
                "delete",
                "/v1/customers/{customer}/tax_ids/{id}".format(
                    customer=sanitize_id(customer),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
