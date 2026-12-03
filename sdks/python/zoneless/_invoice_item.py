# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._customer import Customer
    from zoneless._price import Price


class InvoiceItem(ZonelessObject):
    """
    Stripe-compatible Invoice Item object for Zoneless. Represents an item to be added to an invoice, covering one-off charges and prorations.
    """
    OBJECT_NAME: ClassVar[Literal["invoiceitem"]] = "invoiceitem"
    class Parent(ZonelessObject):
        class SubscriptionDetails(ZonelessObject):
            subscription: str
            """
            The subscription that generated this invoice item.
            """
            subscription_item: Optional[str]
            """
            The subscription item that generated this invoice item.
            """

        subscription_details: Optional[SubscriptionDetails]
        """
        Details about the subscription that generated this invoice item. Present when type is subscription_details.
        """
        type: Literal["subscription_details"]
        """
        The type of parent that generated this invoice item.
        """
        _inner_class_types = {"subscription_details": SubscriptionDetails}

    class Period(ZonelessObject):
        end: float
        """
        The end of the period, which must be greater than or equal to the start. This value is inclusive.
        """
        start: float
        """
        The start of the period. This value is inclusive.
        """

    class Pricing(ZonelessObject):
        class PriceDetails(ZonelessObject):
            price: Union[str, "Price"]
            """
            The ID of the price this item is associated with. Expandable.
            """
            product: str
            """
            The ID of the product this item is associated with.
            """

        price_details: Optional[PriceDetails]
        """
        Additional details about the price this item is associated with. Present when type is price_details.
        """
        type: Literal["price_details"]
        """
        The type of the pricing details.
        """
        unit_amount_decimal: Optional[str]
        """
        The unit amount (in the currency specified) of the item which contains a decimal value with at most 12 decimal places.
        """
        _inner_class_types = {"price_details": PriceDetails}

    class ProrationDetails(ZonelessObject):
        class CreditedItems(ZonelessObject):
            class InvoiceLineItemDetails(ZonelessObject):
                invoice: str
                """
                The invoice id for the debited line item(s).
                """
                invoice_line_items: List[str]
                """
                IDs of the debited invoice line item(s) on the invoice that correspond to the credit proration.
                """

            invoice_item: Optional[str]
            """
            When type is invoice_item, the invoice item id for the debited invoice item corresponding to this credit proration.
            """
            invoice_line_item_details: Optional[InvoiceLineItemDetails]
            """
            When type is invoice_line_items, the invoice and the debited invoice line item(s) on that invoice corresponding to this credit proration.
            """
            type: Literal["invoice_item", "invoice_line_items"]
            """
            Whether the credit references a pending invoice item or one or more invoice line items on an invoice.
            """
            _inner_class_types = {"invoice_line_item_details": InvoiceLineItemDetails}

        class DiscountAmount(ZonelessObject):
            amount: float
            """
            The amount, in the smallest currency unit, of the discount.
            """
            discount: Union[str, ZonelessObject]
            """
            The discount that was applied to get this discount amount. Expandable.
            """

        credited_items: Optional[CreditedItems]
        """
        For a credit proration, links to the debit invoice line items or invoice item that the credit applies to.
        """
        discount_amounts: List[DiscountAmount]
        """
        Discount amounts applied when the proration was created.
        """
        _inner_class_types = {"credited_items": CreditedItems, "discount_amounts": DiscountAmount}

    id: str
    """
    Unique identifier for the object.
    """
    object: Literal["invoiceitem"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: float
    """
    Amount (in the currency specified) of the invoice item. This should always be equal to unit_amount * quantity.
    """
    currency: Literal["usdc"]
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    The ID of the customer to bill for this invoice item. Expandable. Null when using customer_account.
    """
    customer_account: Optional[str]
    """
    The ID of the account to bill for this invoice item.
    """
    date: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    created: float
    """
    Creation timestamp used for list ordering and `created` filters. Mirrors `date`. Stripe’s invoice item object exposes `date` only.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    discountable: bool
    """
    If true, discounts will apply to this invoice item. Always false for prorations.
    """
    discounts: Optional[List[Union[str, ZonelessObject]]]
    """
    The discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.
    """
    invoice: Optional[str]
    """
    The ID of the invoice this invoice item belongs to. Expandable.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    net_amount: Optional[float]
    """
    The amount after discounts, but before credits and taxes. This field is null for discountable=true items.
    """
    parent: Optional[Parent]
    """
    The parent that generated this invoice item.
    """
    period: Period
    """
    The period associated with this invoice item. When set to different values, the period will be rendered on the invoice.
    """
    pricing: Optional[Pricing]
    """
    The pricing information of the invoice item.
    """
    proration: bool
    """
    Whether the invoice item was created automatically as a proration adjustment when the customer switched plans.
    """
    proration_details: Optional[ProrationDetails]
    """
    Contains information about proration items. This field is only populated for prorations created from subscriptions with billing_mode=flexible.
    """
    quantity: float
    """
    Quantity of units for the invoice item in integer format, with any decimal precision truncated. For the item's full-precision decimal quantity, use quantity_decimal. This field will be deprecated in favor of quantity_decimal in a future version. If the invoice item is a proration, the quantity of the subscription that the proration was computed for.
    """
    quantity_decimal: str
    """
    Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
    """
    tax_rates: Optional[List[Union[str, ZonelessObject]]]
    """
    The tax rates which apply to the invoice item. When set, the default_tax_rates on the invoice do not apply to this invoice item. Use `expand[]=tax_rates` to expand each tax rate.
    """
    test_clock: Optional[str]
    """
    ID of the test clock this invoice item belongs to. Expandable.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"parent": Parent, "period": Period, "pricing": Pricing, "proration_details": ProrationDetails}
