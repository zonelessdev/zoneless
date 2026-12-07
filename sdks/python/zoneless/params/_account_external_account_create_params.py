# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountExternalAccountCreateParams(TypedDict):
    account_holder_name: NotRequired[str]
    """
    The name of the person or business that owns the wallet.
    """
    account_holder_type: NotRequired[Literal["individual", "company"]]
    """
    The type of entity that holds the wallet: `individual` or `company`.
    """
    currency: NotRequired[str]
    """
    Currency code. Defaults to `usdc`.
    """
    default_for_currency: NotRequired[bool]
    """
    When set to `true`, or if this is the first external account added in this currency, this wallet becomes the default for that currency.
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
    network: NotRequired[str]
    """
    The blockchain network. Defaults to `solana`.
    """
    wallet_address: str
    """
    The Solana wallet address where USDC payouts will be sent. Must be a valid base58 Solana address of 32 to 44 characters.
    """
