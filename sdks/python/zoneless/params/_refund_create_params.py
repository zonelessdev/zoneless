# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class RefundCreateParams(TypedDict):
    amount: NotRequired[int]
    """
    A positive integer in cents representing how much of the payment to refund. It cannot be more than what is left to refund. Defaults to all that is left.
    """
    charge: NotRequired[str]
    """
    The ID of the charge to refund.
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
    payment_intent: NotRequired[str]
    """
    The ID of the PaymentIntent to refund.
    """
    reason: NotRequired[Literal["duplicate", "fraudulent", "requested_by_customer"]]
    """
    Why you refund the payment.
    """
