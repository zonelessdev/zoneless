# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PayoutCreateParams(TypedDict):
    amount: int
    """
    A positive integer in cents representing how much to payout.
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Defaults to `usdc`.
    
    **Difference from Stripe:** Zoneless uses `usdc` for USDC stablecoin payouts.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    destination: NotRequired[str]
    """
    The ID of an external wallet to send the payout to. If not provided, the account's default external wallet is used.
    
    **Difference from Stripe:** Stripe uses bank account or card IDs. Zoneless uses external wallet IDs (`wa_z_` prefix).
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
    method: NotRequired[Literal["standard", "instant"]]
    """
    The method used to send this payout. Defaults to `instant`.
    """
    statement_descriptor: NotRequired[str]
    """
    A string for internal reference, up to 22 characters. It is stored for record-keeping but does not appear on blockchain transactions.
    """
