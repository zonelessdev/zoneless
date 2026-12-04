# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class ProductUpdateParams(TypedDict):
    active: NotRequired[bool]
    """
    Whether the product is currently available for purchase.
    """
    default_price: NotRequired[str]
    """
    The ID of the Price object that is the default price for this product.
    """
    description: NotRequired[str]
    """
    The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    images: NotRequired[List[str]]
    """
    A list of up to 8 URLs of images for this product, meant to be displayable to the customer.
    """
    marketing_features: NotRequired[List["ProductUpdateParamsMarketingFeature"]]
    """
    A list of up to 15 marketing features for this product. These are displayed in pricing tables.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name: NotRequired[str]
    """
    The product's name, meant to be displayable to the customer.
    """
    package_dimensions: NotRequired["ProductUpdateParamsPackageDimensions"]
    """
    The dimensions of this product for shipping purposes.
    """
    shippable: NotRequired[bool]
    """
    Whether this product is shipped (i.e., physical goods).
    """
    statement_descriptor: NotRequired[str]
    """
    Extra information about a product which will appear on your customer's statements. If multiple products are billed at once, the first statement descriptor is used. Only used for subscription payments.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    unit_label: NotRequired[str]
    """
    A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal.
    """
    url: NotRequired[str]
    """
    A URL of a publicly-accessible webpage for this product.
    """


class ProductUpdateParamsMarketingFeature(TypedDict):
    name: NotRequired[str]
    """
    The marketing feature name. Up to 80 characters long.
    """


class ProductUpdateParamsPackageDimensions(TypedDict):
    height: float
    """
    Height, in inches.
    """
    length: float
    """
    Length, in inches.
    """
    weight: float
    """
    Weight, in ounces.
    """
    width: float
    """
    Width, in inches.
    """
