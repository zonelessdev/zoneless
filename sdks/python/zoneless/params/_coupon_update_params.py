# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class CouponUpdateParams(TypedDict):
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name: NotRequired[str]
    """
    The name of the coupon, which a customer sees at checkout. Up to 40 characters long.
    """
