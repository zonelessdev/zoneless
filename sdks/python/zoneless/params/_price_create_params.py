# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PriceCreateParams(TypedDict):
    active: NotRequired[bool]
    """
    Whether the price can be used for new purchases.
    """
    billing_scheme: NotRequired[Literal["per_unit", "tiered"]]
    """
    Describes how to compute the price per period. `per_unit` charges the fixed amount in `unit_amount` or `unit_amount_decimal` per unit of `quantity` (for `usage_type=licensed`) or per unit of total usage (for `usage_type=metered`). `tiered` computes the unit pricing with a tiering strategy defined by `tiers` and `tiers_mode`.
    """
    currency: str
    """
    ISO currency code, in lowercase. Should always be `usdc`.
    """
    currency_options: NotRequired[Dict[str, "PriceCreateParamsCurrencyOptions"]]
    """
    Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.
    """
    custom_unit_amount: NotRequired["PriceCreateParamsCustomUnitAmount"]
    """
    When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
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
    product: NotRequired[str]
    """
    The ID of the product this price is associated with.
    """
    product_data: NotRequired["PriceCreateParamsProductData"]
    """
    These fields can be used to create a new product that this price will belong to.
    """
    recurring: NotRequired["PriceCreateParamsRecurring"]
    """
    The recurring components of a price such as `interval` and `usage_type`.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    tiers: NotRequired[List["PriceCreateParamsTier"]]
    """
    Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`.
    """
    tiers_mode: NotRequired[Literal["graduated", "volume"]]
    """
    Defines if the tiering price should be `graduated` or `volume` based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.
    """
    transfer_lookup_key: NotRequired[bool]
    """
    If set to true, atomically removes the lookup key from the existing price and assigns it to this price.
    """
    transform_quantity: NotRequired["PriceCreateParamsTransformQuantity"]
    """
    Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with `tiers`.
    """
    unit_amount: NotRequired[int]
    """
    The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.
    """
    unit_amount_decimal: NotRequired[str]
    """
    The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.
    """


class PriceCreateParamsCurrencyOptions(TypedDict):
    custom_unit_amount: NotRequired["PriceCreateParamsCurrencyOptionsCustomUnitAmount"]
    """
    When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    tiers: NotRequired[List["PriceCreateParamsCurrencyOptionsTier"]]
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


class PriceCreateParamsCurrencyOptionsCustomUnitAmount(TypedDict):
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


class PriceCreateParamsCurrencyOptionsTier(TypedDict):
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


class PriceCreateParamsCustomUnitAmount(TypedDict):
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


class PriceCreateParamsProductData(TypedDict):
    active: NotRequired[bool]
    """
    Whether the product is currently available for purchase. Defaults to `true`.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name: str
    """
    The product's name, meant to be displayable to the customer.
    """
    statement_descriptor: NotRequired[str]
    """
    An arbitrary string to appear on your customer's statements.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    tax_details: NotRequired["PriceCreateParamsProductDataTaxDetails"]
    """
    Tax details for this product, including the tax code and an optional performance location.
    """
    unit_label: NotRequired[str]
    """
    A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal. The maximum length is 12 characters.
    """


class PriceCreateParamsProductDataTaxDetails(TypedDict):
    performance_location: NotRequired[str]
    """
    A tax location ID. Depending on the tax code, this is required, optional, or not supported.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """


class PriceCreateParamsRecurring(TypedDict):
    interval: Literal["hour", "day", "week", "month", "year"]
    """
    The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month` or `year`.
    """
    interval_count: NotRequired[int]
    """
    The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.
    """
    meter: NotRequired[str]
    """
    The meter tracking the usage of a metered price.
    """
    trial_period_days: NotRequired[int]
    """
    The number of trial days before the customer is charged for the first time.
    """
    usage_type: NotRequired[Literal["metered", "licensed"]]
    """
    Configures how the quantity per period should be determined. `licensed` automatically bills the quantity set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.
    """


class PriceCreateParamsTier(TypedDict):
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


class PriceCreateParamsTransformQuantity(TypedDict):
    divide_by: int
    """
    Divide usage by this number.
    """
    round: Literal["up", "down"]
    """
    After division, either round the result `up` or `down`.
    """
