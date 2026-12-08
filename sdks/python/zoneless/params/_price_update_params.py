# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PriceUpdateParams(TypedDict):
    active: NotRequired[bool]
    """
    Whether the price can be used for new purchases.
    """
    currency_options: NotRequired[Dict[str, "PriceUpdateParamsCurrencyOptions"]]
    """
    Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    lookup_key: NotRequired[str]
    """
    A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    nickname: NotRequired[str]
    """
    A brief description of the price, hidden from customers.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    transfer_lookup_key: NotRequired[bool]
    """
    If set to true, atomically removes the lookup key from the existing price and assigns it to this price.
    """


class PriceUpdateParamsCurrencyOptions(TypedDict):
    custom_unit_amount: NotRequired["PriceUpdateParamsCurrencyOptionsCustomUnitAmount"]
    """
    When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    tiers: NotRequired[List["PriceUpdateParamsCurrencyOptionsTier"]]
    """
    Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`.
    """
    unit_amount: NotRequired[int]
    """
    The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.
    """
    unit_amount_decimal: NotRequired[str]
    """
    The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.
    """


class PriceUpdateParamsCurrencyOptionsCustomUnitAmount(TypedDict):
    enabled: NotRequired[bool]
    """
    Whether the custom unit amount is enabled.
    """
    maximum: NotRequired[int]
    """
    The maximum unit amount the customer can specify for this item.
    """
    minimum: NotRequired[int]
    """
    The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
    """
    preset: NotRequired[int]
    """
    The starting unit amount which can be updated by the customer.
    """


class PriceUpdateParamsCurrencyOptionsTier(TypedDict):
    flat_amount: NotRequired[int]
    """
    Price for the entire tier.
    """
    flat_amount_decimal: NotRequired[str]
    """
    Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.
    """
    unit_amount: NotRequired[int]
    """
    Per unit price for units relevant to the tier.
    """
    unit_amount_decimal: NotRequired[str]
    """
    Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.
    """
    up_to: int
    """
    Up to and including to this quantity will be contained in the tier.
    """
