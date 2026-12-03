# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._price import Price


class LineItem(ZonelessObject):
    """
    A single line item purchased within a Checkout Session.
    """
    OBJECT_NAME: ClassVar[Literal["item"]] = "item"
    class Discount(ZonelessObject):
        amount: float
        """
        The amount discounted.
        """
        discount: ZonelessObject
        """
        The discount applied.
        """

    class Tax(ZonelessObject):
        amount: float
        """
        Amount of tax applied for this rate.
        """
        rate: ZonelessObject
        """
        The tax rate applied.
        """
        taxability_reason: Optional[Literal["customer_exempt", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated"]]
        """
        The reasoning behind this tax, for example, if the product is tax exempt.
        """
        taxable_amount: Optional[float]
        """
        The amount on which tax is calculated, in the smallest currency unit.
        """

    id: str
    """
    Unique identifier for the object.
    """
    object: Literal["item"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount_discount: float
    """
    Total discount amount applied. If no discounts were applied, defaults to 0.
    """
    amount_subtotal: float
    """
    Total before any discounts or taxes are applied.
    """
    amount_tax: float
    """
    Total tax amount applied. If no tax was applied, defaults to 0.
    """
    amount_total: float
    """
    Total after discounts and taxes.
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Defaults to product name.
    """
    discounts: Optional[List[Discount]]
    """
    The discounts applied to the line item.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object.
    """
    price: Optional["Price"]
    """
    The price used to generate the line item.
    """
    quantity: Optional[float]
    """
    The quantity of products being purchased.
    """
    taxes: Optional[List[Tax]]
    """
    The taxes applied to the line item.
    """
    _inner_class_types = {"discounts": Discount, "taxes": Tax}
