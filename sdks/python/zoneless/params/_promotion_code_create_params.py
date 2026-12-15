# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PromotionCodeCreateParams(TypedDict):
    active: NotRequired[bool]
    """
    Whether the code can be used. Defaults to `true`.
    """
    code: NotRequired[str]
    """
    The code a customer enters, in any case. No two active codes for the same customer can have the same text. One is generated if you give none.
    """
    customer: NotRequired[str]
    """
    The ID of the customer who can use the code. Every customer can if you give none.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    expires_at: NotRequired[int]
    """
    Time at which the code can no longer be used, as a Unix timestamp. It cannot be later than the `redeem_by` of the coupon, which it defaults to.
    """
    max_redemptions: NotRequired[int]
    """
    The number of times the code can be used, by all customers together. It cannot be more than the `max_redemptions` of the coupon.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    promotion: "PromotionCodeCreateParamsPromotion"
    """
    What the code gives to a customer who uses it.
    """
    restrictions: NotRequired["PromotionCodeCreateParamsRestrictions"]
    """
    What an order has to be for the code to be used on it.
    """


class PromotionCodeCreateParamsPromotion(TypedDict):
    coupon: NotRequired[str]
    """
    The ID of the coupon the code is for.
    """
    type: Literal["coupon"]
    """
    The type of promotion.
    """


class PromotionCodeCreateParamsRestrictions(TypedDict):
    first_time_transaction: NotRequired[bool]
    """
    Whether the code is only for customers who have not paid before.
    """
    minimum_amount: NotRequired[int]
    """
    The least an order can come to before the discount, in the smallest currency unit.
    """
    minimum_amount_currency: NotRequired[str]
    """
    ISO currency code of `minimum_amount`, in lowercase. Should always be `usdc`.
    """
