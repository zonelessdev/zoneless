# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SessionUpdateParams(TypedDict):
    collected_information: NotRequired["SessionUpdateParamsCollectedInformation"]
    """
    Information about the customer collected within the Checkout Session.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    line_items: NotRequired[List["SessionUpdateParamsLineItem"]]
    """
    A list of items the customer is purchasing. To retain an existing line item unchanged, specify only its `id`. To update one, specify its `id` along with the fields to change. To add a new line item, omit `id` and specify `price` or `price_data` with a `quantity`. To remove a line item, omit it from the array. Maximum of 100 line items.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    shipping_options: NotRequired[List["SessionUpdateParamsShippingOption"]]
    """
    The shipping rate options to apply to this Session. Maximum of 5.
    """


class SessionUpdateParamsCollectedInformation(TypedDict):
    shipping_details: NotRequired["SessionUpdateParamsCollectedInformationShippingDetails"]
    """
    Shipping information for this Checkout Session.
    """


class SessionUpdateParamsCollectedInformationShippingDetails(TypedDict):
    address: "SessionUpdateParamsCollectedInformationShippingDetailsAddress"
    """
    Customer address.
    """
    name: str
    """
    Customer name.
    """


class SessionUpdateParamsCollectedInformationShippingDetailsAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: str
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: str
    """
    Address line 1, such as the street, PO Box, or company name.
    """
    line2: NotRequired[str]
    """
    Address line 2, such as the apartment, suite, unit, or building.
    """
    postal_code: NotRequired[str]
    """
    ZIP or postal code.
    """
    state: NotRequired[str]
    """
    State, county, province, or region (ISO 3166-2).
    """


class SessionUpdateParamsLineItem(TypedDict):
    adjustable_quantity: NotRequired["SessionUpdateParamsLineItemAdjustableQuantity"]
    """
    When set, provides configuration for the customer to adjust the quantity of the line item at checkout.
    """
    id: NotRequired[str]
    """
    The ID of an existing line item on the Checkout Session. To retain a line item unchanged, specify only its `id`. To update one, specify its `id` along with the fields to change.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    price: NotRequired[str]
    """
    The ID of the price object. Omit `id` when adding a new line item.
    """
    price_data: NotRequired["SessionUpdateParamsLineItemPriceData"]
    """
    Data used to generate a new Price object inline for this line item.
    """
    quantity: NotRequired[int]
    """
    The quantity of the line item being purchased.
    """
    tax_rates: NotRequired[List[str]]
    """
    The tax rate IDs that apply to this line item.
    """


class SessionUpdateParamsLineItemAdjustableQuantity(TypedDict):
    enabled: bool
    """
    Set to `true` to allow the customer to adjust the line item quantity at checkout.
    """
    maximum: NotRequired[int]
    """
    The maximum quantity the customer can purchase. Must be between 1 and 999999.
    """
    minimum: NotRequired[int]
    """
    The minimum quantity the customer can purchase. Must be 0 or greater.
    """


class SessionUpdateParamsLineItemPriceData(TypedDict):
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    product: NotRequired[str]
    """
    The ID of the product this price belongs to. Pass this or `product_data`.
    """
    product_data: NotRequired["SessionUpdateParamsLineItemPriceDataProductData"]
    """
    Data used to generate a new Product object inline.
    """
    recurring: NotRequired["SessionUpdateParamsLineItemPriceDataRecurring"]
    """
    The recurring components of a price used for subscription-mode line items.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the price is considered inclusive of taxes or exclusive of taxes.
    """
    unit_amount: NotRequired[int]
    """
    A non-negative integer in the smallest currency unit representing the amount to charge. For USDC this is cents (100 = 1 USDC).
    """
    unit_amount_decimal: NotRequired[str]
    """
    Same as `unit_amount`, but accepts a decimal string with at most 12 decimal places.
    """


class SessionUpdateParamsLineItemPriceDataProductData(TypedDict):
    description: NotRequired[str]
    """
    The product description, meant to be displayable to the customer.
    """
    images: NotRequired[List[str]]
    """
    A list of up to 8 image URLs, meant to be displayable to the customer.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name: str
    """
    The product name, meant to be displayable to the customer.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    tax_details: NotRequired["SessionUpdateParamsLineItemPriceDataProductDataTaxDetails"]
    """
    Tax details for this product, including the tax code and an optional performance location.
    """
    unit_label: NotRequired[str]
    """
    A label that represents units of this product. The maximum length is 12 characters.
    """


class SessionUpdateParamsLineItemPriceDataProductDataTaxDetails(TypedDict):
    performance_location: NotRequired[str]
    """
    A tax location ID. Depending on the tax code, this is required, optional, or not supported.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """


class SessionUpdateParamsLineItemPriceDataRecurring(TypedDict):
    interval: Literal["hour", "day", "week", "month", "year"]
    """
    The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month`, or `year`.
    """
    interval_count: NotRequired[int]
    """
    The number of intervals between subscription billings. Defaults to 1.
    """


class SessionUpdateParamsShippingOption(TypedDict):
    shipping_rate: NotRequired[str]
    """
    The ID of the ShippingRate to use for this shipping option. Pass this or `shipping_rate_data`.
    """
    shipping_rate_data: NotRequired["SessionUpdateParamsShippingOptionShippingRateData"]
    """
    Data used to generate a new ShippingRate object inline.
    """


class SessionUpdateParamsShippingOptionShippingRateData(TypedDict):
    delivery_estimate: NotRequired["SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimate"]
    """
    The estimated range for how long shipping will take.
    """
    display_name: str
    """
    The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.
    """
    fixed_amount: NotRequired["SessionUpdateParamsShippingOptionShippingRateDataFixedAmount"]
    """
    Describes a fixed amount to charge for shipping.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    type: NotRequired[Literal["fixed_amount"]]
    """
    The type of calculation to use on the shipping rate. Only `fixed_amount` is supported.
    """


class SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimate(TypedDict):
    maximum: NotRequired["SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimateMaximum"]
    """
    The upper bound of the estimated range. If empty, represents no upper bound.
    """
    minimum: NotRequired["SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimateMinimum"]
    """
    The lower bound of the estimated range. If empty, represents no lower bound.
    """


class SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimateMaximum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class SessionUpdateParamsShippingOptionShippingRateDataDeliveryEstimateMinimum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class SessionUpdateParamsShippingOptionShippingRateDataFixedAmount(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing the shipping charge.
    """
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    currency_options: NotRequired[Dict[str, "SessionUpdateParamsShippingOptionShippingRateDataFixedAmountCurrencyOptions"]]
    """
    Shipping rates defined in each available currency option, keyed by currency code.
    """


class SessionUpdateParamsShippingOptionShippingRateDataFixedAmountCurrencyOptions(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing the shipping charge.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.
    """
