# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Coupon(ZonelessObject):
    """
    A percentage or an amount to take off what a customer pays.
    """
    OBJECT_NAME: ClassVar[Literal["coupon"]] = "coupon"
    class AppliesTo(ZonelessObject):
        products: List[str]
        """
        The IDs of the products the coupon applies to.
        """

    id: str
    """
    Unique identifier for the object. It is the ID the coupon was created with, or one that was generated for it.
    """
    object: Literal["coupon"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount_off: Optional[int]
    """
    Amount that the coupon takes off, in the smallest unit of `currency`. Null if it takes off a percentage.
    """
    applies_to: AppliesTo
    """
    The products the coupon applies to. Included when it is expanded, and the coupon does not apply to every product.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Optional[str]
    """
    The currency of `amount_off`, in lowercase.
    """
    duration: Literal["forever", "once", "repeating"]
    """
    How long a customer who uses the coupon has the discount. A one-time payment has it once, whatever the duration.
    """
    duration_in_months: Optional[int]
    """
    The number of months the coupon applies for. Null unless `duration` is `repeating`.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    max_redemptions: Optional[int]
    """
    The number of times the coupon can be redeemed, by all customers together. After that it is no longer valid.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    name: Optional[str]
    """
    The name of the coupon, which a customer sees at checkout.
    """
    percent_off: Optional[float]
    """
    Percentage that the coupon takes off. Null if it takes off an amount.
    """
    redeem_by: Optional[int]
    """
    Time after which the coupon can no longer be redeemed.
    """
    times_redeemed: int
    """
    The number of times the coupon has been redeemed.
    """
    valid: bool
    """
    Whether the coupon can still be redeemed, given `redeem_by`, `max_redemptions` and `times_redeemed`.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"applies_to": AppliesTo}
