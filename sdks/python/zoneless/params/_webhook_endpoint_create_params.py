# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class WebhookEndpointCreateParams(TypedDict):
    api_version: NotRequired[str]
    """
    The API version that events are rendered with.
    """
    connect: NotRequired[bool]
    """
    Accepted for compatibility and ignored. Every webhook endpoint receives the events of your platform and of its connected accounts.
    """
    description: NotRequired[str]
    """
    An optional description of what the webhook is used for. Maximum 500 characters.
    """
    enabled_events: List[str]
    """
    The list of events to enable for this endpoint. Specify `['*']` to enable all events. See the [types of events](https://docs.zoneless.com/events/types).
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    url: str
    """
    The URL of the webhook endpoint. Must use HTTPS in production; HTTP is allowed in test mode for local development.
    """
