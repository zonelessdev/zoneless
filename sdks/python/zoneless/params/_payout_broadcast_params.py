# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PayoutBroadcastParams(TypedDict):
    blockhash: NotRequired[str]
    """
    The blockhash used when building the transaction. Pass the `blockhash` value returned by the build endpoint to avoid a redundant lookup.
    """
    last_valid_block_height: NotRequired[int]
    """
    The last valid block height for the transaction. Pass the `last_valid_block_height` value returned by the build endpoint.
    """
    payouts: List[str]
    """
    The IDs of the payouts included in the transaction. Must match the payouts used in the build request.
    """
    signed_transaction: str
    """
    The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint using your platform's Solana wallet.
    """
