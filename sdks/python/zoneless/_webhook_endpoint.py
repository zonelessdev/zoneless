# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class WebhookEndpoint(ZonelessObject):
    """
    Webhook endpoint configuration. Platforms can create multiple webhook endpoints to receive events.
    
    Related guide: [Setting up webhooks](https://docs.stripe.com/webhooks/configure)
    """
    OBJECT_NAME: ClassVar[Literal["webhook_endpoint"]] = "webhook_endpoint"
    id: str
    """
    Unique identifier for the webhook endpoint
    """
    object: Literal["webhook_endpoint"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    api_version: Optional[str]
    """
    The API version events are rendered as for this webhook endpoint
    """
    application: Optional[str]
    """
    The ID of the associated Connect application
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    description: Optional[str]
    """
    An optional description of what the webhook is used for
    """
    enabled_events: List[str]
    """
    The list of events to enable for this endpoint. `['*']` indicates that all events are enabled, except those that require explicit selection.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    secret: str
    """
    The endpoint's secret, used to generate webhook signatures. Only returned at creation.
    """
    status: Literal["disabled", "enabled"]
    """
    The status of the webhook. It can be `enabled` or `disabled`.
    """
    url: str
    """
    The URL of the webhook endpoint.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
