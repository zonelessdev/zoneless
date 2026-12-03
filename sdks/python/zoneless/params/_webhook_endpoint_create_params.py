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
    Whether this endpoint receives events from connected accounts (`true`) or only from your account (`false`). Defaults to `false`.
    """
    description: NotRequired[str]
    """
    An optional description of what the webhook is used for. Maximum 500 characters.
    """
    enabled_events: List[str]
    """
    The list of events to enable for this endpoint. Specify `['*']` to enable all events.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    url: str
    """
    The URL of the webhook endpoint. Must use HTTPS in production; HTTP is allowed in test mode for local development.
    """
