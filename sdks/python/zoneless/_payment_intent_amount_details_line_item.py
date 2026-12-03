# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class PaymentIntentAmountDetailsLineItem(ZonelessObject):
    """
    A line item stored under PaymentIntent.amount_details.
    """
    OBJECT_NAME: ClassVar[Literal["payment_intent_amount_details_line_item"]] = "payment_intent_amount_details_line_item"
    class Tax(ZonelessObject):
        total_tax_amount: float
        """
        The total amount of tax on the line item in the smallest currency unit.
        """

    id: str
    """
    Unique identifier for the line item.
    """
    object: Literal["payment_intent_amount_details_line_item"]
    """
    String representing the object's type. Always `payment_intent_amount_details_line_item`.
    """
    discount_amount: Optional[float]
    """
    The discount applied on this line item in the smallest currency unit.
    """
    payment_method_options: Optional[Dict[str, object]]
    """
    Payment method-specific information for the line item.
    """
    product_code: Optional[str]
    """
    The product code of the line item, such as an SKU.
    """
    product_name: str
    """
    The product name of the line item.
    """
    quantity: float
    """
    The quantity of items.
    """
    tax: Optional[Tax]
    """
    Contains information about the tax on the item.
    """
    unit_cost: float
    """
    The unit cost of the line item in the smallest currency unit.
    """
    unit_of_measure: Optional[str]
    """
    A unit of measure for the line item.
    """
    _inner_class_types = {"tax": Tax}
