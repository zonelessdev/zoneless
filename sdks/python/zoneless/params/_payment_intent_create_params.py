# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PaymentIntentCreateParams(TypedDict):
    amount: int
    """
    Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.
    """
    amount_details: NotRequired["PaymentIntentCreateParamsAmountDetails"]
    """
    Provides industry-specific information about the amount.
    """
    application_fee_amount: NotRequired[int]
    """
    The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.
    """
    automatic_payment_methods: NotRequired["PaymentIntentCreateParamsAutomaticPaymentMethods"]
    """
    When enabled, this PaymentIntent accepts payment methods that are compatible with its other parameters.
    """
    capture_method: NotRequired[Literal["automatic", "automatic_async", "manual"]]
    """
    Controls when funds are captured from the customer's account. `automatic` captures when the customer authorizes the payment. `automatic_async` (the default) captures asynchronously on authorization. `manual` places a hold and captures later.
    """
    confirm: NotRequired[bool]
    """
    Set to `true` to attempt to confirm this PaymentIntent immediately. Defaults to `false`.
    
    Confirming at creation is not yet supported, and a request that sets this to `true` is rejected. Create the PaymentIntent, then complete payment through your checkout or wallet flow.
    """
    confirmation_method: NotRequired[Literal["automatic", "manual"]]
    """
    Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation. `automatic` (the default) is confirmable with a publishable key. `manual` requires secret-key confirmation for each attempt.
    """
    confirmation_token: NotRequired[str]
    """
    ID of the ConfirmationToken used to confirm this PaymentIntent.
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Defaults to `usdc`, the only currency accepted.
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
    error_on_requires_action: NotRequired[bool]
    """
    Set to `true` to fail the payment attempt if the PaymentIntent transitions into `requires_action`. Accepted for API compatibility; it currently has no effect.
    """
    excluded_payment_method_types: NotRequired[List[str]]
    """
    The list of payment method types to exclude from use with this payment.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    hooks: NotRequired["PaymentIntentCreateParamsHooks"]
    """
    Automations to run during the PaymentIntent lifecycle.
    """
    mandate: NotRequired[str]
    """
    ID of the mandate to be used for this payment. Accepted for API compatibility; it currently has no effect.
    """
    mandate_data: NotRequired["PaymentIntentCreateParamsMandateData"]
    """
    Details about the mandate to create. Accepted for API compatibility; it currently has no effect.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    off_session: NotRequired[Union[bool, str]]
    """
    Set to `true` to indicate that the customer isn't in your checkout flow during this payment attempt. Accepted for API compatibility; it currently has no effect.
    """
    on_behalf_of: NotRequired[str]
    """
    The connected account ID for which these funds are intended.
    """
    payment_details: NotRequired["PaymentIntentCreateParamsPaymentDetails"]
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
    payment_method_data: NotRequired["PaymentIntentCreateParamsPaymentMethodData"]
    """
    If provided, this hash is used to create a PaymentMethod, which is set as the `payment_method` of this PaymentIntent.
    
    Creating a PaymentMethod this way is not yet supported, and a request that includes this hash is rejected. Pass the ID of an existing PaymentMethod in `payment_method` instead.
    """
    payment_method_options: NotRequired["PaymentIntentCreateParamsPaymentMethodOptions"]
    """
    Payment-method-specific configuration for this PaymentIntent.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types that this PaymentIntent can use. Pass `crypto`.
    """
    radar_options: NotRequired["PaymentIntentCreateParamsRadarOptions"]
    """
    Options to configure risk assessment.
    """
    receipt_email: NotRequired[str]
    """
    Email address to send the receipt to.
    """
    return_url: NotRequired[str]
    """
    The URL to redirect your customer back to after they authenticate or cancel their payment.
    """
    setup_future_usage: NotRequired[Literal["off_session", "on_session"]]
    """
    Indicates that you intend to make future payments with this PaymentIntent's payment method.
    """
    shipping: NotRequired["PaymentIntentCreateParamsShipping"]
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
    transfer_data: NotRequired["PaymentIntentCreateParamsTransferData"]
    """
    Parameters used to automatically create a Transfer when the payment succeeds. Used with connected accounts.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies the resulting payment as part of a group.
    """
    use_stripe_sdk: NotRequired[bool]
    """
    Accepted for API compatibility; it currently has no effect.
    """


class PaymentIntentCreateParamsAmountDetails(TypedDict):
    discount_amount: NotRequired[int]
    """
    The total discount applied on the transaction, in the smallest currency unit. An integer greater than 0. Mutually exclusive with per-line-item `discount_amount`.
    """
    enforce_arithmetic_validation: NotRequired[bool]
    """
    Set to `false` to return arithmetic validation errors in the response without failing the request. Omit or set to `true` to return a 400 error when validation fails.
    """
    line_items: NotRequired[List["PaymentIntentCreateParamsAmountDetailsLineItem"]]
    """
    A list of line items for the PaymentIntent. Maximum of 200 line items.
    """
    shipping: NotRequired["PaymentIntentCreateParamsAmountDetailsShipping"]
    """
    Contains information about the shipping portion of the amount.
    """
    tax: NotRequired["PaymentIntentCreateParamsAmountDetailsTax"]
    """
    Contains information about the tax portion of the amount.
    """


class PaymentIntentCreateParamsAmountDetailsLineItem(TypedDict):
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
    tax: NotRequired["PaymentIntentCreateParamsAmountDetailsLineItemTax"]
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


class PaymentIntentCreateParamsAmountDetailsLineItemTax(TypedDict):
    total_tax_amount: int
    """
    The total amount of tax on this line item in the smallest currency unit. Mutually exclusive with top-level `amount_details.tax.total_tax_amount`.
    """


class PaymentIntentCreateParamsAmountDetailsShipping(TypedDict):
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


class PaymentIntentCreateParamsAmountDetailsTax(TypedDict):
    total_tax_amount: int
    """
    The total amount of tax on the transaction in the smallest currency unit. Mutually exclusive with per-line-item tax amounts.
    """


class PaymentIntentCreateParamsAutomaticPaymentMethods(TypedDict):
    allow_redirects: NotRequired[Literal["always", "never"]]
    """
    Controls whether this PaymentIntent accepts redirect-based payment methods. Defaults to `always`.
    """
    enabled: bool
    """
    Whether this feature is enabled.
    """


class PaymentIntentCreateParamsHooks(TypedDict):
    inputs: NotRequired["PaymentIntentCreateParamsHooksInputs"]
    """
    Arguments passed into automations.
    """


class PaymentIntentCreateParamsHooksInputs(TypedDict):
    tax: NotRequired["PaymentIntentCreateParamsHooksInputsTax"]
    """
    Tax arguments for automations.
    """


class PaymentIntentCreateParamsHooksInputsTax(TypedDict):
    calculation: str
    """
    The TaxCalculation ID.
    """


class PaymentIntentCreateParamsMandateData(TypedDict):
    customer_acceptance: "PaymentIntentCreateParamsMandateDataCustomerAcceptance"
    """
    Details about the customer's acceptance of the mandate.
    """


class PaymentIntentCreateParamsMandateDataCustomerAcceptance(TypedDict):
    accepted_at: NotRequired[int]
    """
    The time at which the customer accepted the mandate.
    """
    offline: NotRequired[Dict[str, object]]
    """
    Details of a mandate accepted offline. Takes no fields.
    """
    online: NotRequired["PaymentIntentCreateParamsMandateDataCustomerAcceptanceOnline"]
    """
    Details of a mandate accepted online.
    """
    type: Literal["online", "offline"]
    """
    The type of customer acceptance information included with the mandate. One of `online` or `offline`.
    """


class PaymentIntentCreateParamsMandateDataCustomerAcceptanceOnline(TypedDict):
    ip_address: str
    """
    The IP address from which the mandate was accepted by the customer.
    """
    user_agent: str
    """
    The user agent of the browser from which the mandate was accepted by the customer.
    """


class PaymentIntentCreateParamsPaymentDetails(TypedDict):
    customer_reference: NotRequired[str]
    """
    A unique value to identify the customer.
    """
    order_reference: NotRequired[str]
    """
    A unique value assigned by the business to identify the transaction.
    """


class PaymentIntentCreateParamsPaymentMethodData(TypedDict):
    allow_redisplay: NotRequired[Literal["always", "limited", "unspecified"]]
    """
    Indicates whether this payment method can be shown again to its customer in a checkout flow. Accepted for API compatibility; it currently has no effect.
    """
    billing_details: NotRequired["PaymentIntentCreateParamsPaymentMethodDataBillingDetails"]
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


class PaymentIntentCreateParamsPaymentMethodDataBillingDetails(TypedDict):
    address: NotRequired["PaymentIntentCreateParamsPaymentMethodDataBillingDetailsAddress"]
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


class PaymentIntentCreateParamsPaymentMethodDataBillingDetailsAddress(TypedDict):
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


class PaymentIntentCreateParamsPaymentMethodOptions(TypedDict):
    crypto: NotRequired["PaymentIntentCreateParamsPaymentMethodOptionsCrypto"]
    """
    If this PaymentIntent's `payment_method_types` includes `crypto`, this hash contains configuration applied to each payment attempt of that type.
    """


class PaymentIntentCreateParamsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this PaymentIntent's payment method. Use `none` to override a top-level `setup_future_usage` value for this payment method.
    """


class PaymentIntentCreateParamsRadarOptions(TypedDict):
    session: NotRequired[str]
    """
    A session snapshot of browser and device details used for risk assessment.
    """


class PaymentIntentCreateParamsShipping(TypedDict):
    address: "PaymentIntentCreateParamsShippingAddress"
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


class PaymentIntentCreateParamsShippingAddress(TypedDict):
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


class PaymentIntentCreateParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount transferred automatically when the payment succeeds. Capped at the total transaction amount. If omitted, the full amount is transferred.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the transfer.
    """
    destination: str
    """
    If specified, successful payments are attributed to the destination account for tax reporting, and funds are transferred to that account after payment success.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs attached to the transfer.
    """
    payment_data: NotRequired["PaymentIntentCreateParamsTransferDataPaymentData"]
    """
    Data used to populate the destination payment.
    """


class PaymentIntentCreateParamsTransferDataPaymentData(TypedDict):
    description: NotRequired[str]
    """
    An arbitrary string attached to the destination payment.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs attached to the destination payment.
    """
