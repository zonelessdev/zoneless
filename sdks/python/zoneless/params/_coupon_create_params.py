# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class CouponCreateParams(TypedDict):
    amount_off: NotRequired[int]
    """
    Amount to take off, in the smallest currency unit. It is taken off once, whatever the quantity of what is bought.
    """
    applies_to: NotRequired["CouponCreateParamsAppliesTo"]
    """
    What the coupon applies to. It applies to every product unless you name some.
    """
    currency: NotRequired[str]
    """
    ISO currency code of `amount_off`, in lowercase. Should always be `usdc`.
    """
    duration: NotRequired[Literal["forever", "once", "repeating"]]
    """
    How long a customer who uses the coupon has the discount. Defaults to `once`. A one-time payment has it once, whatever the duration.
    """
    duration_in_months: NotRequired[int]
    """
    The number of months the coupon applies for. Give it only when `duration` is `repeating`.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    id: NotRequired[str]
    """
    An ID of your choice, such as `SPRING25`. One is generated if you give none.
    """
    max_redemptions: NotRequired[int]
    """
    The number of times the coupon can be redeemed, by all customers together.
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
    percent_off: NotRequired[float]
    """
    Percentage to take off, from 0.01 to 100, with at most two decimal places.
    """
    redeem_by: NotRequired[int]
    """
    Time after which the coupon can no longer be redeemed, as a Unix timestamp at most five years away.
    """


class CouponCreateParamsAppliesTo(TypedDict):
    products: NotRequired[List[str]]
    """
    The IDs of the products the coupon applies to.
    """
