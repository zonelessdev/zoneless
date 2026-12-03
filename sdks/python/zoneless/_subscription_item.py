# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._price import Price


class SubscriptionItem(ZonelessObject):
    """
    Stripe-compatible Subscription Item object for Zoneless. Represents a price and quantity attached to a subscription.
    """
    OBJECT_NAME: ClassVar[Literal["subscription_item"]] = "subscription_item"
    class BillingThresholds(ZonelessObject):
        usage_gte: Optional[int]
        """
        Usage threshold that triggers the subscription to create an invoice.
        """

    id: str
    """
    Unique identifier for the object. Zoneless subscription item IDs are prefixed with `si_z_`.
    """
    object: Literal["subscription_item"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    billed_until: Optional[int]
    """
    The time period the subscription item has been billed for. Zoneless bills through the parent subscription, so this stays `null`.
    """
    billing_thresholds: Optional[BillingThresholds]
    """
    Define thresholds at which an invoice will be sent for this subscription item.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    current_period_end: int
    """
    The end time of this subscription item's current billing period. Follows the parent subscription's billing cycle and the interval on the item's price.
    """
    current_period_start: int
    """
    The start time of this subscription item's current billing period. Set from the parent subscription's billing cycle anchor.
    """
    discounts: List[str]
    """
    The discounts applied to the subscription item, as discount IDs. Item discounts are applied before subscription discounts.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    price: Union[str, "Price"]
    """
    The price the customer is subscribed to. Use `expand[]=price` to return the full price object.
    """
    quantity: Optional[int]
    """
    The quantity of the plan to which the customer should be subscribed. Defaults to `1` when the item is created.
    """
    subscription: str
    """
    The subscription this subscription_item belongs to.
    """
    tax_rates: Optional[List[str]]
    """
    The tax rates which apply to this subscription item. When set, the `default_tax_rates` on the subscription do not apply to this item.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"billing_thresholds": BillingThresholds}
