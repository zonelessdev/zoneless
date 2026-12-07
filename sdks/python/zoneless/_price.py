# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._product import Product


class Price(ZonelessObject):
    """
    Stripe-compatible Price object for Zoneless. Represents the price of a product.
    """
    OBJECT_NAME: ClassVar[Literal["price"]] = "price"
    class Recurring(ZonelessObject):
        interval: Literal["hour", "day", "week", "month", "year"]
        """
        The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month` or `year`.
        """
        interval_count: int
        """
        The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.
        """
        trial_period_days: Optional[int]
        """
        The number of trial days before the customer is charged for the first time.
        """
        usage_type: Literal["metered", "licensed"]
        """
        Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the quantity set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.
        """
        meter: Optional[str]
        """
        The meter tracking the usage of a metered price
        """

    class CurrencyOptions(ZonelessObject):
        class CustomUnitAmount(ZonelessObject):
            enabled: bool
            """
            Whether the custom unit amount is enabled.
            """
            maximum: Optional[int]
            """
            The maximum unit amount the customer can specify for this item.
            """
            minimum: Optional[int]
            """
            The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
            """
            preset: Optional[int]
            """
            The starting unit amount which can be updated by the customer.
            """

        class Tier(ZonelessObject):
            flat_amount: Optional[int]
            """
            Price for the entire tier.
            """
            flat_amount_decimal: Optional[str]
            """
            Same as flat_amount, but contains a decimal value with at most 12 decimal places.
            """
            unit_amount: Optional[int]
            """
            Per unit price for units relevant to the tier.
            """
            unit_amount_decimal: Optional[str]
            """
            Same as unit_amount, but contains a decimal value with at most 12 decimal places.
            """
            up_to: int
            """
            Up to and including to this quantity will be contained in the tier.
            """

        custom_unit_amount: Optional[CustomUnitAmount]
        """
        When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
        """
        tax_behavior: Optional[Literal["exclusive", "inclusive", "unspecified"]]
        """
        Only required if a default tax behavior was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of inclusive, exclusive, or unspecified. Once specified as either inclusive or exclusive, it cannot be changed.
        """
        tiers: Optional[List[Tier]]
        """
        Each element represents a pricing tier. This parameter requires billing_scheme to be set to tiered. See also the documentation for billing_scheme.
        """
        unit_amount: Optional[int]
        """
        The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if billing_scheme=per_unit.
        """
        unit_amount_decimal: Optional[str]
        """
        The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if billing_scheme=per_unit.
        """
        _inner_class_types = {"custom_unit_amount": CustomUnitAmount, "tiers": Tier}

    class CustomUnitAmount(ZonelessObject):
        enabled: bool
        """
        Whether the custom unit amount is enabled.
        """
        maximum: Optional[int]
        """
        The maximum unit amount the customer can specify for this item.
        """
        minimum: Optional[int]
        """
        The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
        """
        preset: Optional[int]
        """
        The starting unit amount which can be updated by the customer.
        """

    class Tier(ZonelessObject):
        flat_amount: Optional[int]
        """
        Price for the entire tier.
        """
        flat_amount_decimal: Optional[str]
        """
        Same as flat_amount, but contains a decimal value with at most 12 decimal places.
        """
        unit_amount: Optional[int]
        """
        Per unit price for units relevant to the tier.
        """
        unit_amount_decimal: Optional[str]
        """
        Same as unit_amount, but contains a decimal value with at most 12 decimal places.
        """
        up_to: int
        """
        Up to and including to this quantity will be contained in the tier.
        """

    class TransformQuantity(ZonelessObject):
        divide_by: int
        """
        Divide usage by this number.
        """
        round: Literal["up", "down"]
        """
        After division, either round the result `up` or `down`
        """

    id: str
    """
    Unique identifier for the object.
    """
    active: bool
    """
    Whether the price can be used for new purchases.
    """
    currency: Literal["usdc"]
    """
    ISO currency code, in lowercase. Should always be `usdc`.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    nickname: Optional[str]
    """
    A brief description of the price, hidden from customers.
    """
    product: Optional[Union[str, "Product"]]
    """
    The ID of the product this price is associated with.
    """
    recurring: Optional[Recurring]
    """
    The recurring components of a price such as interval and usage_type.
    """
    tax_behavior: Optional[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Only required if a default tax behavior was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
    """
    type: Literal["one_time", "recurring"]
    """
    One of `one_time` or `recurring` depending on whether the price is for a one-time purchase or a recurring (subscription) purchase.
    """
    unit_amount: Optional[int]
    """
    The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if billing_scheme=per_unit.
    """
    object: Literal["price"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    billing_scheme: Literal["per_unit", "tiered"]
    """
    Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency_options: Optional[Dict[str, CurrencyOptions]]
    """
    Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.
    """
    custom_unit_amount: Optional[CustomUnitAmount]
    """
    When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    lookup_key: Optional[str]
    """
    A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
    """
    tiers: Optional[List[Tier]]
    """
    Each element represents a pricing tier. This parameter requires billing_scheme to be set to tiered. See also the documentation for billing_scheme.
    """
    tiers_mode: Optional[Literal["graduated", "volume"]]
    """
    Defines if the tiering price should be `graduated` or `volume` based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.
    """
    transform_quantity: Optional[TransformQuantity]
    """
    Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with tiers.
    """
    unit_amount_decimal: Optional[str]
    """
    The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if billing_scheme=per_unit.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    subscription_plan_pda: Optional[str]
    """
    Solana subscriptions program plan PDA for this recurring price. Set by the API when the on-chain plan is created; not customer-editable. Null for one-time prices or before plan creation succeeds.
    """
    _inner_class_types = {"recurring": Recurring, "custom_unit_amount": CustomUnitAmount, "tiers": Tier, "transform_quantity": TransformQuantity}
