# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class TopupCreateParams(TypedDict):
    amount: int
    """
    A positive integer representing how much to transfer in the smallest currency unit. For USDC this is cents (100 = 1 USDC).
    """
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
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
    source: NotRequired[str]
    """
    The ID of a source to transfer funds from.
    """
    statement_descriptor: NotRequired[str]
    """
    Extra information about a top-up. Limited to 15 ASCII characters.
    
    This field is retained for API compatibility but is not displayed on blockchain transactions.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies this top-up as part of a group.
    """
