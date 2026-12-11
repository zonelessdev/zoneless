# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._webhook_endpoint import WebhookEndpoint
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._webhook_endpoint_create_params import (
        WebhookEndpointCreateParams,
    )
    from zoneless.params._webhook_endpoint_list_params import (
        WebhookEndpointListParams,
    )
    from zoneless.params._webhook_endpoint_retrieve_params import (
        WebhookEndpointRetrieveParams,
    )
    from zoneless.params._webhook_endpoint_update_params import (
        WebhookEndpointUpdateParams,
    )
    from zoneless.params._webhook_endpoint_delete_params import (
        WebhookEndpointDeleteParams,
    )


class WebhookEndpointService(ZonelessService):
    def create(
        self,
        params: "WebhookEndpointCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Creates a webhook endpoint. When events matching `enabled_events` occur, a POST request is sent to the endpoint's `url`. The `secret` is only returned in this response; store it securely to verify webhook signatures.
        
        See https://docs.zoneless.com/webhook-endpoints/create
        """
        return cast(
            "WebhookEndpoint",
            self._request(
                "post",
                "/v1/webhook_endpoints",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "WebhookEndpointCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Creates a webhook endpoint. When events matching `enabled_events` occur, a POST request is sent to the endpoint's `url`. The `secret` is only returned in this response; store it securely to verify webhook signatures.
        
        See https://docs.zoneless.com/webhook-endpoints/create
        """
        return cast(
            "WebhookEndpoint",
            await self._request_async(
                "post",
                "/v1/webhook_endpoints",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["WebhookEndpointListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[WebhookEndpoint]":
        """
        Returns a list of your webhook endpoints.
        
        See https://docs.zoneless.com/webhook-endpoints/list
        """
        return cast(
            "ListObject[WebhookEndpoint]",
            self._request(
                "get",
                "/v1/webhook_endpoints",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["WebhookEndpointListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[WebhookEndpoint]":
        """
        Returns a list of your webhook endpoints.
        
        See https://docs.zoneless.com/webhook-endpoints/list
        """
        return cast(
            "ListObject[WebhookEndpoint]",
            await self._request_async(
                "get",
                "/v1/webhook_endpoints",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Retrieves the webhook endpoint with the given ID.
        
        See https://docs.zoneless.com/webhook-endpoints/retrieve
        """
        return cast(
            "WebhookEndpoint",
            self._request(
                "get",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Retrieves the webhook endpoint with the given ID.
        
        See https://docs.zoneless.com/webhook-endpoints/retrieve
        """
        return cast(
            "WebhookEndpoint",
            await self._request_async(
                "get",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Updates the webhook endpoint. You may edit the `url`, the list of `enabled_events`, and the status of your endpoint. At least one parameter must be provided.
        
        See https://docs.zoneless.com/webhook-endpoints/update
        """
        return cast(
            "WebhookEndpoint",
            self._request(
                "post",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Updates the webhook endpoint. You may edit the `url`, the list of `enabled_events`, and the status of your endpoint. At least one parameter must be provided.
        
        See https://docs.zoneless.com/webhook-endpoints/update
        """
        return cast(
            "WebhookEndpoint",
            await self._request_async(
                "post",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.
        
        See https://docs.zoneless.com/webhook-endpoints/delete
        """
        return cast(
            "WebhookEndpoint",
            self._request(
                "delete",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        webhook_endpoint: str,
        /,
        params: Optional["WebhookEndpointDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "WebhookEndpoint":
        """
        Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.
        
        See https://docs.zoneless.com/webhook-endpoints/delete
        """
        return cast(
            "WebhookEndpoint",
            await self._request_async(
                "delete",
                "/v1/webhook_endpoints/{webhook_endpoint}".format(
                    webhook_endpoint=sanitize_id(webhook_endpoint),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
