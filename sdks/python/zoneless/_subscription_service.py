# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._subscription import Subscription
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._subscription_create_params import (
        SubscriptionCreateParams,
    )
    from zoneless.params._subscription_list_params import (
        SubscriptionListParams,
    )
    from zoneless.params._subscription_migrate_params import (
        SubscriptionMigrateParams,
    )
    from zoneless.params._subscription_resume_params import (
        SubscriptionResumeParams,
    )
    from zoneless.params._subscription_retrieve_params import (
        SubscriptionRetrieveParams,
    )
    from zoneless.params._subscription_update_params import (
        SubscriptionUpdateParams,
    )
    from zoneless.params._subscription_cancel_params import (
        SubscriptionCancelParams,
    )


class SubscriptionService(ZonelessService):
    def create(
        self,
        params: "SubscriptionCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. With `collection_method=charge_automatically`, the first invoice is finalized as part of the request, and `payment_behavior` controls what happens if that initial payment fails.
        
        See https://docs.zoneless.com/subscriptions/create
        """
        return cast(
            "Subscription",
            self._request(
                "post",
                "/v1/subscriptions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "SubscriptionCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. With `collection_method=charge_automatically`, the first invoice is finalized as part of the request, and `payment_behavior` controls what happens if that initial payment fails.
        
        See https://docs.zoneless.com/subscriptions/create
        """
        return cast(
            "Subscription",
            await self._request_async(
                "post",
                "/v1/subscriptions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["SubscriptionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Subscription]":
        """
        By default, returns a list of subscriptions that have not been canceled. To list canceled subscriptions, specify `status=canceled`.
        
        See https://docs.zoneless.com/subscriptions/list
        """
        return cast(
            "ListObject[Subscription]",
            self._request(
                "get",
                "/v1/subscriptions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["SubscriptionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Subscription]":
        """
        By default, returns a list of subscriptions that have not been canceled. To list canceled subscriptions, specify `status=canceled`.
        
        See https://docs.zoneless.com/subscriptions/list
        """
        return cast(
            "ListObject[Subscription]",
            await self._request_async(
                "get",
                "/v1/subscriptions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def migrate(
        self,
        subscription: str,
        /,
        params: "SubscriptionMigrateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Upgrades a subscription's billing mode from classic to flexible.
        
        See https://docs.zoneless.com/subscriptions/migrate
        """
        return cast(
            "Subscription",
            self._request(
                "post",
                "/v1/subscriptions/{subscription}/migrate".format(
                    subscription=sanitize_id(subscription),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def migrate_async(
        self,
        subscription: str,
        /,
        params: "SubscriptionMigrateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Upgrades a subscription's billing mode from classic to flexible.
        
        See https://docs.zoneless.com/subscriptions/migrate
        """
        return cast(
            "Subscription",
            await self._request_async(
                "post",
                "/v1/subscriptions/{subscription}/migrate".format(
                    subscription=sanitize_id(subscription),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def resume(
        self,
        subscription: str,
        /,
        params: Optional["SubscriptionResumeParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Resumes a paused subscription. Only subscriptions with `collection_method=charge_automatically` can be resumed, and the subscription must be in the `paused` status.
        
        See https://docs.zoneless.com/subscriptions/resume
        """
        return cast(
            "Subscription",
            self._request(
                "post",
                "/v1/subscriptions/{subscription}/resume".format(
                    subscription=sanitize_id(subscription),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def resume_async(
        self,
        subscription: str,
        /,
        params: Optional["SubscriptionResumeParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Resumes a paused subscription. Only subscriptions with `collection_method=charge_automatically` can be resumed, and the subscription must be in the `paused` status.
        
        See https://docs.zoneless.com/subscriptions/resume
        """
        return cast(
            "Subscription",
            await self._request_async(
                "post",
                "/v1/subscriptions/{subscription}/resume".format(
                    subscription=sanitize_id(subscription),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Retrieves the subscription with the given ID.
        
        See https://docs.zoneless.com/subscriptions/retrieve
        """
        return cast(
            "Subscription",
            self._request(
                "get",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Retrieves the subscription with the given ID.
        
        See https://docs.zoneless.com/subscriptions/retrieve
        """
        return cast(
            "Subscription",
            await self._request_async(
                "get",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Updates an existing subscription to match the specified parameters. When changing prices or quantities, prorations are created by default; use `proration_behavior` to control or disable this.
        
        See https://docs.zoneless.com/subscriptions/update
        """
        return cast(
            "Subscription",
            self._request(
                "post",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Updates an existing subscription to match the specified parameters. When changing prices or quantities, prorations are created by default; use `proration_behavior` to control or disable this.
        
        See https://docs.zoneless.com/subscriptions/update
        """
        return cast(
            "Subscription",
            await self._request_async(
                "post",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Cancels a customer's subscription immediately. The customer will not be charged again for the subscription. After cancellation, any outstanding invoices remain open and must be paid separately.
        
        See https://docs.zoneless.com/subscriptions/cancel
        """
        return cast(
            "Subscription",
            self._request(
                "delete",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        subscription_exposed_id: str,
        /,
        params: Optional["SubscriptionCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Subscription":
        """
        Cancels a customer's subscription immediately. The customer will not be charged again for the subscription. After cancellation, any outstanding invoices remain open and must be paid separately.
        
        See https://docs.zoneless.com/subscriptions/cancel
        """
        return cast(
            "Subscription",
            await self._request_async(
                "delete",
                "/v1/subscriptions/{subscription_exposed_id}".format(
                    subscription_exposed_id=sanitize_id(subscription_exposed_id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
