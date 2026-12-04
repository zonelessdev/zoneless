# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoiceItemCreateParams(TypedDict):
    amount: NotRequired[int]
    """
    The integer amount in the smallest currency unit of the charge to be applied to the upcoming invoice. A negative amount reduces the `amount_due` on the invoice. For USDC this is cents (100 = 1 USDC).
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Use `usdc`.
    """
    customer: NotRequired[str]
    """
    The ID of the customer to bill for this invoice item.
    """
    customer_account: NotRequired[str]
    """
    The ID of the account representing the customer to bill for this invoice item.
    """
    description: NotRequired[str]
    """
    An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
    """
    discountable: NotRequired[bool]
    """
    Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.
    """
    discounts: NotRequired[List["InvoiceItemCreateParamsDiscount"]]
    """
    The coupons, promotion codes, and existing discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Specify exactly one of `coupon`, `discount`, or `promotion_code` per entry.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    invoice: NotRequired[str]
    """
    The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item is added to the next upcoming scheduled invoice. You can only add invoice items to draft invoices, and there is a maximum of 250 items per invoice.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    period: NotRequired["InvoiceItemCreateParamsPeriod"]
    """
    The period associated with this invoice item. When set to different values, the period is rendered on the invoice.
    """
    price_data: NotRequired["InvoiceItemCreateParamsPriceData"]
    """
    Data used to generate a new Price object inline.
    """
    pricing: NotRequired["InvoiceItemCreateParamsPricing"]
    """
    The pricing information for the invoice item.
    """
    quantity: NotRequired[int]
    """
    Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` to provide decimal precision.
    """
    quantity_decimal: NotRequired[str]
    """
    Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
    """
    subscription: NotRequired[str]
    """
    The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for other subscriptions ignore the invoice item.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    tax_rates: NotRequired[List[str]]
    """
    The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.
    """
    unit_amount_decimal: NotRequired[str]
    """
    The decimal unit amount in the smallest currency unit of the charge to be applied to the upcoming invoice. It is multiplied by the quantity to get the full amount. A negative value reduces the `amount_due` on the invoice. Accepts at most 12 decimal places.
    """


class InvoiceItemCreateParamsDiscount(TypedDict):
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


class InvoiceItemCreateParamsPeriod(TypedDict):
    end: int
    """
    The end of the period, which must be greater than or equal to the start. This value is inclusive.
    """
    start: int
    """
    The start of the period. This value is inclusive.
    """


class InvoiceItemCreateParamsPriceData(TypedDict):
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    product: str
    """
    The ID of the product that this price will belong to.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    unit_amount: NotRequired[int]
    """
    A positive integer in the smallest currency unit (or 0 for a free price) representing how much to charge. For USDC this is cents (100 = 1 USDC).
    """
    unit_amount_decimal: NotRequired[str]
    """
    Same as `unit_amount`, but accepts a decimal value in the smallest currency unit with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
    """


class InvoiceItemCreateParamsPricing(TypedDict):
    price: NotRequired[str]
    """
    The ID of the price object.
    """
