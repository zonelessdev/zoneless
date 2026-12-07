# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class CustomerCreateParams(TypedDict):
    address: NotRequired["CustomerCreateParamsAddress"]
    """
    The customer's address. Recommended if you plan to calculate tax for this customer.
    """
    balance: NotRequired[int]
    """
    An integer amount in the smallest currency unit that represents the customer's current balance, which affects the customer's future invoices. A negative amount is a credit that decreases the amount due on an invoice; a positive amount increases it. For USDC this is cents (100 = 1 USDC).
    """
    business_name: NotRequired[str]
    """
    The customer's business name. The maximum length is 150 characters.
    """
    cash_balance: NotRequired["CustomerCreateParamsCashBalance"]
    """
    Balance information and default balance settings for this customer.
    """
    description: NotRequired[str]
    """
    An arbitrary string that you can attach to a customer object. It's displayed alongside the customer in the dashboard.
    """
    email: NotRequired[str]
    """
    Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. The maximum length is 512 characters.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    individual_name: NotRequired[str]
    """
    The customer's full name. The maximum length is 150 characters.
    """
    invoice_prefix: NotRequired[str]
    """
    The prefix for the customer used to generate unique invoice numbers. Must be 3–12 uppercase letters or numbers.
    """
    invoice_settings: NotRequired["CustomerCreateParamsInvoiceSettings"]
    """
    Default invoice settings for this customer.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name: NotRequired[str]
    """
    The customer's full name or business name. The maximum length is 256 characters.
    """
    next_invoice_sequence: NotRequired[int]
    """
    The sequence to be used on the customer's next invoice. Defaults to 1.
    """
    payment_method: NotRequired[str]
    """
    The ID of the payment method to attach to the customer.
    """
    phone: NotRequired[str]
    """
    The customer's phone number. The maximum length is 20 characters.
    """
    preferred_locales: NotRequired[List[str]]
    """
    Customer's preferred languages, ordered by preference.
    """
    shipping: NotRequired["CustomerCreateParamsShipping"]
    """
    The customer's shipping information. Appears on invoices emailed to this customer.
    """
    source: NotRequired[str]
    """
    Creates a new source object, makes it the customer default source, and deletes the old default if one exists. To add sources without replacing the default, use the External Wallets API.
    """
    tax: NotRequired["CustomerCreateParamsTax"]
    """
    Tax details about the customer.
    """
    tax_exempt: NotRequired[Literal["exempt", "none", "reverse"]]
    """
    The customer's tax exemption. One of `none`, `exempt`, or `reverse`.
    """
    tax_id_data: NotRequired[List["CustomerCreateParamsTaxIdDatum"]]
    """
    The customer's tax IDs.
    """
    test_clock: NotRequired[str]
    """
    ID of the test clock to attach to the customer.
    """


class CustomerCreateParamsAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).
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


class CustomerCreateParamsCashBalance(TypedDict):
    settings: NotRequired["CustomerCreateParamsCashBalanceSettings"]
    """
    Settings controlling the behavior of the customer's cash balance, such as reconciliation of funds received.
    """


class CustomerCreateParamsCashBalanceSettings(TypedDict):
    reconciliation_mode: NotRequired[Literal["automatic", "manual", "merchant_default"]]
    """
    Controls how funds transferred by the customer are applied to payment intents and invoices. A request that leaves it out keeps the mode the customer has.
    """


class CustomerCreateParamsInvoiceSettings(TypedDict):
    custom_fields: NotRequired[List["CustomerCreateParamsInvoiceSettingsCustomField"]]
    """
    The list of up to 4 default custom fields to be displayed on invoices for this customer.
    """
    default_payment_method: NotRequired[str]
    """
    ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.
    """
    footer: NotRequired[str]
    """
    Default footer to be displayed on invoices for this customer.
    """
    rendering_options: NotRequired["CustomerCreateParamsInvoiceSettingsRenderingOptions"]
    """
    Default options for invoice PDF rendering for this customer.
    """


class CustomerCreateParamsInvoiceSettingsCustomField(TypedDict):
    name: str
    """
    The name of the custom field. The maximum length is 40 characters.
    """
    value: str
    """
    The value of the custom field. The maximum length is 140 characters.
    """


class CustomerCreateParamsInvoiceSettingsRenderingOptions(TypedDict):
    amount_tax_display: NotRequired[Literal["exclude_tax", "include_inclusive_tax"]]
    """
    How line-item prices and amounts are displayed with respect to tax on invoice PDFs.
    """
    template: NotRequired[str]
    """
    ID of the invoice rendering template to use for future invoices.
    """


class CustomerCreateParamsShipping(TypedDict):
    address: "CustomerCreateParamsShippingAddress"
    """
    Customer shipping address.
    """
    name: str
    """
    Customer name.
    """
    phone: NotRequired[str]
    """
    Customer phone (including extension).
    """


class CustomerCreateParamsShippingAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).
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


class CustomerCreateParamsTax(TypedDict):
    ip_address: NotRequired[str]
    """
    A recent IP address of the customer used for tax reporting and tax location inference. Update it when a new payment method is attached or the `address` field on the customer changes.
    """
    validate_location: NotRequired[Literal["deferred", "immediately"]]
    """
    When to validate the customer's tax location. Defaults to `deferred`.
    """


class CustomerCreateParamsTaxIdDatum(TypedDict):
    type: str
    """
    Type of the tax ID, for example `us_ein`, `eu_vat`, `gb_vat`, or `jp_trn`.
    
    **Difference from Stripe:** Stripe supports 100+ country-specific values. Zoneless keeps this as a free-form string for maintainability.
    """
    value: str
    """
    Value of the tax ID.
    """
