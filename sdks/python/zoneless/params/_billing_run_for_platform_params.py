# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class BillingRunForPlatformParams(TypedDict):
    batch_size: NotRequired[int]
    """
    Maximum number of subscriptions to process in this pass. Defaults to the API's configured batch size when omitted.
    """
