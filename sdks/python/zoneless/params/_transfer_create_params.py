# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class TransferCreateParams(TypedDict):
    amount: int
    """
    A positive integer in cents representing how much to transfer.
    """
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    destination: str
    """
    The ID of a connected account. The destination account must belong to your platform.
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
    source_transaction: NotRequired[str]
    """
    Transfers funds from a charge before they are added to your available balance. A pending balance transfers immediately, but the funds do not become available until the original charge becomes available.
    """
    source_type: NotRequired[Literal["bank_account", "card", "fpx", "wallet"]]
    """
    The source balance to use for this transfer. Defaults to `wallet`, the platform's USDC wallet balance.
    
    **Difference from Stripe:** Stripe supports `card`, `bank_account`, and `fpx`. Zoneless only uses `wallet`. The other values are accepted for migration compatibility but should not be used.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies this transaction as part of a group. Useful for tracking transfers related to the same order.
    """
