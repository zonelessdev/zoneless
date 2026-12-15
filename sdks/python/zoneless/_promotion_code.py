# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._coupon import Coupon
    from zoneless._customer import Customer


class PromotionCode(ZonelessObject):
    """
    A code a customer enters to use a coupon.
    """
    OBJECT_NAME: ClassVar[Literal["promotion_code"]] = "promotion_code"
    class Promotion(ZonelessObject):
        coupon: Optional[Union[ZonelessObject, "Coupon"]]
        """
        The coupon the code is for.
        """
        type: Literal["coupon"]
        """
        The type of promotion.
        """

    class Restrictions(ZonelessObject):
        first_time_transaction: bool
        """
        Whether the code is only for customers who have not paid before.
        """
        minimum_amount: Optional[int]
        """
        The least an order can come to before the discount, in the smallest unit of `minimum_amount_currency`.
        """
        minimum_amount_currency: Optional[str]
        """
        The currency of `minimum_amount`, in lowercase.
        """

    id: str
    """
    Unique identifier for the object. Zoneless promotion code IDs are prefixed with `promo_z_`.
    """
    object: Literal["promotion_code"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    active: bool
    """
    Whether the code can be used. It cannot once it has expired or been used as often as it can be, or once its coupon is no longer valid.
    """
    code: str
    """
    The code a customer enters, in any case. No two active codes for the same customer have the same text.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    The customer who can use the code. Null if every customer can.
    """
    customer_account: Optional[str]
    """
    Always null: a code for an account is given the account's customer.
    """
    expires_at: Optional[int]
    """
    Time at which the code can no longer be used.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    max_redemptions: Optional[int]
    """
    The number of times the code can be used, by all customers together.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    promotion: Promotion
    """
    What the code gives to a customer who uses it.
    """
    restrictions: Restrictions
    """
    What an order has to be for the code to be used on it.
    """
    times_redeemed: int
    """
    The number of times the code has been used.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    _inner_class_types = {"promotion": Promotion, "restrictions": Restrictions}
