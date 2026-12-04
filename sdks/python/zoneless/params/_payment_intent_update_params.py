# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PaymentIntentUpdateParams(TypedDict):
    amount: NotRequired[int]
    """
    Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.
    """
    amount_details: NotRequired["PaymentIntentUpdateParamsAmountDetails"]
    """
    Provides industry-specific information about the amount.
    """
    application_fee_amount: NotRequired[int]
    """
    The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.
    """
    capture_method: NotRequired[Literal["automatic", "automatic_async", "manual"]]
    """
    Controls when funds are captured from the customer's account. `automatic` captures when the customer authorizes the payment. `automatic_async` (the default) captures asynchronously on authorization. `manual` places a hold and captures later.
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Use `usdc`.
    """
    customer: NotRequired[str]
    """
    ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.
    """
    customer_account: NotRequired[str]
    """
    ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    excluded_payment_method_types: NotRequired[List[str]]
    """
    The list of payment method types to exclude from use with this payment.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    hooks: NotRequired["PaymentIntentUpdateParamsHooks"]
    """
    Automations to run during the PaymentIntent lifecycle.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    payment_details: NotRequired["PaymentIntentUpdateParamsPaymentDetails"]
    """
    Provides industry-specific information about the charge.
    """
    payment_method: NotRequired[str]
    """
    ID of the payment method to attach to this PaymentIntent. If the payment method is attached to a Customer, you must also provide that Customer's ID.
    """
    payment_method_configuration: NotRequired[str]
    """
    The ID of the payment method configuration to use with this PaymentIntent.
    """
    payment_method_data: NotRequired["PaymentIntentUpdateParamsPaymentMethodData"]
    """
    If provided, this hash is used to create a PaymentMethod, which is set as the `payment_method` of this PaymentIntent.
    
    Creating a PaymentMethod this way is not yet supported, and a request that includes this hash is rejected. Pass the ID of an existing PaymentMethod in `payment_method` instead.
    """
    payment_method_options: NotRequired["PaymentIntentUpdateParamsPaymentMethodOptions"]
    """
    Payment-method-specific configuration for this PaymentIntent.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types that this PaymentIntent can use. Pass `crypto`.
    """
    receipt_email: NotRequired[str]
    """
    Email address to send the receipt to.
    """
    setup_future_usage: NotRequired[Literal["off_session", "on_session"]]
    """
    Indicates that you intend to make future payments with this PaymentIntent's payment method.
    """
    shipping: NotRequired["PaymentIntentUpdateParamsShipping"]
    """
    Shipping information for this PaymentIntent.
    """
    statement_descriptor: NotRequired[str]
    """
    Text retained for API compatibility as a statement descriptor. Limited to 22 characters. Blockchain transfers do not display bank statement descriptors.
    """
    statement_descriptor_suffix: NotRequired[str]
    """
    Suffix retained for API compatibility with statement descriptors.
    """
    transfer_data: NotRequired["PaymentIntentUpdateParamsTransferData"]
    """
    Updates transfer data when a Transfer will be created after payment success. `destination` can only be set at create time.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies the resulting payment as part of a group.
    """


class PaymentIntentUpdateParamsAmountDetails(TypedDict):
    discount_amount: NotRequired[int]
    """
    The total discount applied on the transaction, in the smallest currency unit. An integer greater than 0. Mutually exclusive with per-line-item `discount_amount`.
    """
    enforce_arithmetic_validation: NotRequired[bool]
    """
    Set to `false` to return arithmetic validation errors in the response without failing the request. Omit or set to `true` to return a 400 error when validation fails.
    """
    line_items: NotRequired[List["PaymentIntentUpdateParamsAmountDetailsLineItem"]]
    """
    A list of line items for the PaymentIntent. Maximum of 200 line items.
    """
    shipping: NotRequired["PaymentIntentUpdateParamsAmountDetailsShipping"]
    """
    Contains information about the shipping portion of the amount.
    """
    tax: NotRequired["PaymentIntentUpdateParamsAmountDetailsTax"]
    """
    Contains information about the tax portion of the amount.
    """


class PaymentIntentUpdateParamsAmountDetailsLineItem(TypedDict):
    discount_amount: NotRequired[int]
    """
    The discount applied on this line item in the smallest currency unit. Mutually exclusive with top-level `amount_details.discount_amount`.
    """
    product_code: NotRequired[str]
    """
    The product code of the line item, such as an SKU. At most 12 characters.
    """
    product_name: str
    """
    The product name of the line item. At most 1024 characters.
    """
    quantity: int
    """
    The quantity of items. An integer greater than 0.
    """
    tax: NotRequired["PaymentIntentUpdateParamsAmountDetailsLineItemTax"]
    """
    Contains information about the tax on the item.
    """
    unit_cost: int
    """
    The unit cost of the line item in the smallest currency unit. An integer greater than or equal to 0.
    """
    unit_of_measure: NotRequired[str]
    """
    A unit of measure for the line item, such as gallons or meters. At most 12 characters.
    """


class PaymentIntentUpdateParamsAmountDetailsLineItemTax(TypedDict):
    total_tax_amount: int
    """
    The total amount of tax on this line item in the smallest currency unit. Mutually exclusive with top-level `amount_details.tax.total_tax_amount`.
    """


class PaymentIntentUpdateParamsAmountDetailsShipping(TypedDict):
    amount: NotRequired[int]
    """
    The cost of shipping in the smallest currency unit.
    """
    from_postal_code: NotRequired[str]
    """
    Postal code of where the good is being shipped from. At most 10 characters.
    """
    to_postal_code: NotRequired[str]
    """
    Postal code of where the good is being shipped to. At most 10 characters.
    """


class PaymentIntentUpdateParamsAmountDetailsTax(TypedDict):
    total_tax_amount: int
    """
    The total amount of tax on the transaction in the smallest currency unit. Mutually exclusive with per-line-item tax amounts.
    """


class PaymentIntentUpdateParamsHooks(TypedDict):
    inputs: NotRequired["PaymentIntentUpdateParamsHooksInputs"]
    """
    Arguments passed into automations.
    """


class PaymentIntentUpdateParamsHooksInputs(TypedDict):
    tax: NotRequired["PaymentIntentUpdateParamsHooksInputsTax"]
    """
    Tax arguments for automations.
    """


class PaymentIntentUpdateParamsHooksInputsTax(TypedDict):
    calculation: str
    """
    The TaxCalculation ID.
    """


class PaymentIntentUpdateParamsPaymentDetails(TypedDict):
    customer_reference: NotRequired[str]
    """
    A unique value to identify the customer.
    """
    order_reference: NotRequired[str]
    """
    A unique value assigned by the business to identify the transaction.
    """


class PaymentIntentUpdateParamsPaymentMethodData(TypedDict):
    allow_redisplay: NotRequired[Literal["always", "limited", "unspecified"]]
    """
    Indicates whether this payment method can be shown again to its customer in a checkout flow. Accepted for API compatibility; it currently has no effect.
    """
    billing_details: NotRequired["PaymentIntentUpdateParamsPaymentMethodDataBillingDetails"]
    """
    Billing information associated with the PaymentMethod.
    """
    crypto: NotRequired[Dict[str, object]]
    """
    Options for a `crypto` PaymentMethod. Takes no fields.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    shared_payment_granted_token: NotRequired[str]
    """
    ID of a granted shared payment token to pay with.
    """
    type: NotRequired[Literal["crypto"]]
    """
    The type of the PaymentMethod. Use `crypto`.
    """


class PaymentIntentUpdateParamsPaymentMethodDataBillingDetails(TypedDict):
    address: NotRequired["PaymentIntentUpdateParamsPaymentMethodDataBillingDetailsAddress"]
    """
    Billing address.
    """
    email: NotRequired[str]
    """
    Email address.
    """
    name: NotRequired[str]
    """
    Full name.
    """
    phone: NotRequired[str]
    """
    Billing phone number (including extension).
    """
    tax_id: NotRequired[str]
    """
    Taxpayer identification number.
    """


class PaymentIntentUpdateParamsPaymentMethodDataBillingDetailsAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: NotRequired[str]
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


class PaymentIntentUpdateParamsPaymentMethodOptions(TypedDict):
    crypto: NotRequired["PaymentIntentUpdateParamsPaymentMethodOptionsCrypto"]
    """
    If this PaymentIntent's `payment_method_types` includes `crypto`, this hash contains configuration applied to each payment attempt of that type.
    """


class PaymentIntentUpdateParamsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this PaymentIntent's payment method. Use `none` to override a top-level `setup_future_usage` value for this payment method.
    """


class PaymentIntentUpdateParamsShipping(TypedDict):
    address: "PaymentIntentUpdateParamsShippingAddress"
    """
    Shipping address.
    """
    carrier: NotRequired[str]
    """
    The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.
    """
    name: str
    """
    Recipient name.
    """
    phone: NotRequired[str]
    """
    Recipient phone (including extension).
    """
    tracking_number: NotRequired[str]
    """
    The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.
    """


class PaymentIntentUpdateParamsShippingAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: NotRequired[str]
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


class PaymentIntentUpdateParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount transferred automatically when the payment succeeds. Capped at the total transaction amount. If omitted, the full amount is transferred.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the transfer.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs attached to the transfer.
    """
    payment_data: NotRequired["PaymentIntentUpdateParamsTransferDataPaymentData"]
    """
    Data used to populate the destination payment.
    """


class PaymentIntentUpdateParamsTransferDataPaymentData(TypedDict):
    description: NotRequired[str]
    """
    An arbitrary string attached to the destination payment.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs attached to the destination payment.
    """
