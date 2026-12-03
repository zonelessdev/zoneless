# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class ChargeCaptureParams(TypedDict):
    amount: NotRequired[int]
    """
    The amount to capture, which must be less than or equal to the original amount.
    """
    application_fee_amount: NotRequired[int]
    """
    An application fee amount to add on to this charge, which must be less than or equal to the capture amount.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    receipt_email: NotRequired[str]
    """
    The email address to send this charge's receipt to. This overrides the previously specified email address for this charge, if one was set. Receipts are not sent in test mode.
    """
    statement_descriptor: NotRequired[str]
    """
    Text that appears as the statement descriptor. Limited to 22 characters. Retained for API compatibility; blockchain transfers do not display bank statement descriptors.
    """
    statement_descriptor_suffix: NotRequired[str]
    """
    Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.
    """
    transfer_data: NotRequired["ChargeCaptureParamsTransferData"]
    """
    An optional dictionary including the account to automatically transfer to as part of a destination charge.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not already been set.
    """


class ChargeCaptureParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.
    """
