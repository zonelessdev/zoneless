# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class RefundBroadcastParams(TypedDict):
    refunds: List[str]
    """
    The IDs of the refunds the transaction sends. Must match the refunds used in the build request.
    """
    signed_transaction: str
    """
    The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint with your platform's wallet.
    """
