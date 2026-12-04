# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SubscriptionItemUpdateParams(TypedDict):
    billing_thresholds: NotRequired[Union["SubscriptionItemUpdateParamsBillingThresholds", Literal[""]]]
    """
    Define thresholds at which an invoice will be sent for this item. Pass an empty string to remove previously-defined thresholds.
    """
    discounts: NotRequired[Union[List["SubscriptionItemUpdateParamsDiscount"], Literal[""]]]
    """
    The coupons, promotion codes and existing discounts which apply to the subscription item. Item discounts are applied before subscription discounts. Specify exactly one of `coupon`, `discount`, or `promotion_code` per entry. Pass an empty string to remove previously-defined discounts.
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
    off_session: NotRequired[bool]
    """
    Indicates that you intend to make future payments with the payment method collected for this subscription. The item change is not charged, so this value is accepted and ignored.
    """
    payment_behavior: NotRequired[Literal["allow_incomplete", "default_incomplete", "error_if_incomplete", "pending_if_incomplete"]]
    """
    Controls how to handle payment when a subscription update requires payment and `collection_method=charge_automatically`. `allow_incomplete` transitions the subscription to `past_due` if payment fails. `default_incomplete` transitions it to `past_due` without attempting payment. `error_if_incomplete` returns an HTTP 402 error and does not update the subscription. `pending_if_incomplete` creates a pending update that applies only if the payment succeeds.
    
    An item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.
    """
    price: NotRequired[str]
    """
    The ID of the price object. Changing the price resets `quantity` to `1` unless the same request sends a `quantity`.
    """
    price_data: NotRequired["SubscriptionItemUpdateParamsPriceData"]
    """
    Data used to generate a new Price object inline. Unlike invoice item `price_data`, `recurring` is required.
    """
    proration_behavior: NotRequired[Literal["always_invoice", "create_prorations", "none"]]
    """
    Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to `create_prorations`.
    
    Proration invoice items are not created, so this value is accepted and ignored.
    """
    proration_date: NotRequired[int]
    """
    Only used when `proration_behavior` creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.
    """
    quantity: NotRequired[int]
    """
    The quantity you would like to apply to the subscription item.
    """
    tax_rates: NotRequired[Union[List[str], Literal[""]]]
    """
    The tax rates which apply to the subscription item. When set, the `default_tax_rates` on the subscription do not apply to this item. Pass an empty string to remove previously-defined tax rates.
    """


class SubscriptionItemUpdateParamsBillingThresholds(TypedDict):
    usage_gte: int
    """
    Usage threshold that triggers the subscription to create an invoice.
    """


class SubscriptionItemUpdateParamsDiscount(TypedDict):
    coupon: NotRequired[str]
    """
    ID of the coupon to create a new discount for.
    """
    discount: NotRequired[str]
    """
    ID of an existing discount on the object (or one of its ancestors) to reuse.
    """
    promotion_code: NotRequired[str]
    """
    ID of the promotion code to create a new discount for.
    """


class SubscriptionItemUpdateParamsPriceData(TypedDict):
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    product: str
    """
    The ID of the product that this price will belong to.
    """
    recurring: "SubscriptionItemUpdateParamsPriceDataRecurring"
    """
    The recurring components of the price. A subscription item always bills on a recurring price, so this is required.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    unit_amount: NotRequired[int]
    """
    A positive integer in the smallest currency unit representing how much to charge. For USDC this is cents (100 = 1 USDC).
    """
    unit_amount_decimal: NotRequired[str]
    """
    Same as `unit_amount`, but accepts a decimal value in the smallest currency unit with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
    """


class SubscriptionItemUpdateParamsPriceDataRecurring(TypedDict):
    interval: Literal["hour", "day", "week", "month", "year"]
    """
    Specifies billing frequency. One of `hour`, `day`, `week`, `month`, or `year`.
    """
    interval_count: NotRequired[int]
    """
    The number of intervals between subscription billings. For example, `interval=month` with `interval_count=3` bills every 3 months.
    """
