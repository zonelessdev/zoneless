# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._subscription_item import SubscriptionItem
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._subscription_item_create_params import (
        SubscriptionItemCreateParams,
    )
    from zoneless.params._subscription_item_list_params import (
        SubscriptionItemListParams,
    )
    from zoneless.params._subscription_item_update_params import (
        SubscriptionItemUpdateParams,
    )
    from zoneless.params._subscription_item_retrieve_params import (
        SubscriptionItemRetrieveParams,
    )
    from zoneless.params._subscription_item_delete_params import (
        SubscriptionItemDeleteParams,
    )


class SubscriptionItemService(ZonelessService):
    def create(
        self,
        params: "SubscriptionItemCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Adds a new item to an existing subscription. No existing items will be changed or replaced.
        
        See https://docs.zoneless.com/subscriptionitems/create
        """
        return cast(
            "SubscriptionItem",
            self._request(
                "post",
                "/v1/subscription_items",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "SubscriptionItemCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Adds a new item to an existing subscription. No existing items will be changed or replaced.
        
        See https://docs.zoneless.com/subscriptionitems/create
        """
        return cast(
            "SubscriptionItem",
            await self._request_async(
                "post",
                "/v1/subscription_items",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: "SubscriptionItemListParams",
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[SubscriptionItem]":
        """
        Returns the items on a subscription. Items are returned sorted by creation date, with the earliest created items appearing first.
        
        See https://docs.zoneless.com/subscriptionitems/list
        """
        return cast(
            "ListObject[SubscriptionItem]",
            self._request(
                "get",
                "/v1/subscription_items",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: "SubscriptionItemListParams",
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[SubscriptionItem]":
        """
        Returns the items on a subscription. Items are returned sorted by creation date, with the earliest created items appearing first.
        
        See https://docs.zoneless.com/subscriptionitems/list
        """
        return cast(
            "ListObject[SubscriptionItem]",
            await self._request_async(
                "get",
                "/v1/subscription_items",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Updates the price or quantity of an item on a current subscription. Metadata is merged into the values already on the item; every other field is replaced.
        
        See https://docs.zoneless.com/subscriptionitems/update
        """
        return cast(
            "SubscriptionItem",
            self._request(
                "post",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Updates the price or quantity of an item on a current subscription. Metadata is merged into the values already on the item; every other field is replaced.
        
        See https://docs.zoneless.com/subscriptionitems/update
        """
        return cast(
            "SubscriptionItem",
            await self._request_async(
                "post",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Retrieves the subscription item with the given ID.
        
        See https://docs.zoneless.com/subscriptionitems/retrieve
        """
        return cast(
            "SubscriptionItem",
            self._request(
                "get",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Retrieves the subscription item with the given ID.
        
        See https://docs.zoneless.com/subscriptionitems/retrieve
        """
        return cast(
            "SubscriptionItem",
            await self._request_async(
                "get",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Removes an item from the subscription. Removing an item does not cancel the subscription.
        
        See https://docs.zoneless.com/subscriptionitems/delete
        """
        return cast(
            "SubscriptionItem",
            self._request(
                "delete",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        item: str,
        /,
        params: Optional["SubscriptionItemDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "SubscriptionItem":
        """
        Removes an item from the subscription. Removing an item does not cancel the subscription.
        
        See https://docs.zoneless.com/subscriptionitems/delete
        """
        return cast(
            "SubscriptionItem",
            await self._request_async(
                "delete",
                "/v1/subscription_items/{item}".format(
                    item=sanitize_id(item),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
