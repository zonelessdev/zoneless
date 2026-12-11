# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._event import Event
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._event_retrieve_params import (
        EventRetrieveParams,
    )
    from zoneless.params._event_list_params import (
        EventListParams,
    )


class EventService(ZonelessService):
    def retrieve(
        self,
        id: str,
        /,
        params: Optional["EventRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Event":
        """
        Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.
        
        See https://docs.zoneless.com/events/retrieve
        """
        return cast(
            "Event",
            self._request(
                "get",
                "/v1/events/{id}".format(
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
        params: Optional["EventRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Event":
        """
        Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.
        
        See https://docs.zoneless.com/events/retrieve
        """
        return cast(
            "Event",
            await self._request_async(
                "get",
                "/v1/events/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["EventListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Event]":
        """
        Lists events, going back up to 30 days. Platforms receive events for themselves and all their connected accounts.
        
        See https://docs.zoneless.com/events/list
        """
        return cast(
            "ListObject[Event]",
            self._request(
                "get",
                "/v1/events",
                base_address="api",
                params=params,
                options=options,
                bracket_arrays=["types"],
            ),
        )

    async def list_async(
        self,
        params: Optional["EventListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Event]":
        """
        Lists events, going back up to 30 days. Platforms receive events for themselves and all their connected accounts.
        
        See https://docs.zoneless.com/events/list
        """
        return cast(
            "ListObject[Event]",
            await self._request_async(
                "get",
                "/v1/events",
                base_address="api",
                params=params,
                options=options,
                bracket_arrays=["types"],
            ),
        )
