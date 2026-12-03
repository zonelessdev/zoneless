# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PaymentIntentRetrieveParams(TypedDict):
    client_secret: NotRequired[str]
    """
    The client secret of the PaymentIntent. Required when retrieving with a publishable key.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
