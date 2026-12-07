# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoiceCreateParams(TypedDict):
    account_tax_ids: NotRequired[List[str]]
    """
    The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
    """
    application_fee_amount: NotRequired[int]
    """
    A fee in the smallest currency unit that will be applied to the invoice and transferred to the application owner's account.
    """
    auto_advance: NotRequired[bool]
    """
    Controls whether automatic collection of the invoice is performed. If `false`, the invoice's state doesn't automatically advance without an explicit action.
    """
    automatic_tax: NotRequired["InvoiceCreateParamsAutomaticTax"]
    """
    Settings for automatic tax lookup for this invoice.
    """
    automatically_finalizes_at: NotRequired[int]
    """
    The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.
    """
    collection_method: NotRequired[Literal["charge_automatically", "send_invoice"]]
    """
    Either `charge_automatically` or `send_invoice`. When charging automatically, the invoice is paid using the default payment method attached to the customer. When sending an invoice, the customer is emailed payment instructions. Defaults to `charge_automatically`.
    """
    currency: NotRequired[str]
    """
    The currency to create this invoice in. Defaults to that of `customer` if not specified. Use `usdc`.
    """
    custom_fields: NotRequired[List["InvoiceCreateParamsCustomField"]]
    """
    A list of up to 4 custom fields to be displayed on the invoice.
    """
    customer: NotRequired[str]
    """
    The ID of the customer to bill.
    """
    customer_account: NotRequired[str]
    """
    The ID of the account to bill.
    """
    days_until_due: NotRequired[int]
    """
    The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.
    """
    default_payment_method: NotRequired[str]
    """
    ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.
    """
    default_source: NotRequired[str]
    """
    ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.
    """
    default_tax_rates: NotRequired[List[str]]
    """
    The tax rates that will apply to any line item that does not have `tax_rates` set.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the dashboard.
    """
    discounts: NotRequired[Union[List["InvoiceCreateParamsDiscount"], Literal[""]]]
    """
    The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.
    """
    due_date: NotRequired[int]
    """
    The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.
    """
    effective_at: NotRequired[int]
    """
    The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    footer: NotRequired[str]
    """
    Footer to be displayed on the invoice.
    """
    from_invoice: NotRequired["InvoiceCreateParamsFromInvoice"]
    """
    Revise an existing invoice. The new invoice will be created in `status=draft`.
    """
    issuer: NotRequired["InvoiceCreateParamsIssuer"]
    """
    The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    number: NotRequired[str]
    """
    Set the number for this invoice. If no number is present, one is assigned automatically when the invoice is finalized. Maximum length is 26 characters.
    """
    on_behalf_of: NotRequired[str]
    """
    The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.
    """
    payment_settings: NotRequired["InvoiceCreateParamsPaymentSettings"]
    """
    Configuration settings for payment collection when the invoice is finalized.
    """
    pending_invoice_items_behavior: NotRequired[Literal["exclude", "include"]]
    """
    How to handle pending invoice items on invoice creation. `exclude` always creates an empty invoice draft. `include` adds any pending invoice items, and creates an empty draft if none exist. Defaults to `exclude`.
    """
    rendering: NotRequired["InvoiceCreateParamsRendering"]
    """
    The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as the PDF and hosted invoice page.
    """
    shipping_cost: NotRequired["InvoiceCreateParamsShippingCost"]
    """
    Settings for the cost of shipping for this invoice.
    """
    shipping_details: NotRequired["InvoiceCreateParamsShippingDetails"]
    """
    Shipping details for the invoice. The invoice PDF uses `shipping_details` if set; otherwise it renders the shipping address from the customer.
    """
    statement_descriptor: NotRequired[str]
    """
    Extra information about a charge for the customer's payment statement or receipt. It must contain at least one letter.
    """
    subscription: NotRequired[str]
    """
    The ID of the subscription to invoice, if any. If set, the created invoice only includes pending invoice items for that subscription. The subscription's billing cycle and regular subscription events aren't affected.
    """
    transfer_data: NotRequired["InvoiceCreateParamsTransferData"]
    """
    If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.
    """


class InvoiceCreateParamsAutomaticTax(TypedDict):
    enabled: bool
    """
    Whether tax is computed automatically.
    """
    liability: NotRequired["InvoiceCreateParamsAutomaticTaxLiability"]
    """
    The account that's liable for tax.
    """


class InvoiceCreateParamsAutomaticTaxLiability(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class InvoiceCreateParamsCustomField(TypedDict):
    name: str
    """
    The name of the custom field. Maximum length is 40 characters.
    """
    value: str
    """
    The value of the custom field. Maximum length is 140 characters.
    """


class InvoiceCreateParamsDiscount(TypedDict):
    coupon: NotRequired[str]
    """
    ID of the coupon to create a new discount for.
    """
    discount: NotRequired[str]
    """
    ID of an existing discount on the object (or one of its ancestors) to reuse.
    """
    promotion_code: NotRequired[str]
    """
    ID of the promotion code to create a new discount for.
    """


class InvoiceCreateParamsFromInvoice(TypedDict):
    action: Literal["revision"]
    """
    The relation between the new invoice and the original invoice. Only `revision` is permitted.
    """
    invoice: str
    """
    The `id` of the invoice that will be cloned.
    """


class InvoiceCreateParamsIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced. `account` is a connected account related to the account making the request; `self` is the account making the request.
    """


class InvoiceCreateParamsPaymentSettings(TypedDict):
    default_mandate: NotRequired[str]
    """
    ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's `default_payment_method` or `default_source`, if set.
    """
    payment_method_options: NotRequired["InvoiceCreateParamsPaymentSettingsPaymentMethodOptions"]
    """
    Payment-method-specific configuration to provide when collecting payment for the invoice.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types to provide when collecting payment for the invoice. If not set, the types to use are determined automatically.
    """


class InvoiceCreateParamsPaymentSettingsPaymentMethodOptions(TypedDict):
    crypto: NotRequired["InvoiceCreateParamsPaymentSettingsPaymentMethodOptionsCrypto"]
    """
    Configuration for USDC wallet payments.
    """


class InvoiceCreateParamsPaymentSettingsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this payment method. `none` uses it for a single payment.
    """


class InvoiceCreateParamsRendering(TypedDict):
    amount_tax_display: NotRequired[Literal["exclude_tax", "include_inclusive_tax"]]
    """
    How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`.
    """
    pdf: NotRequired["InvoiceCreateParamsRenderingPdf"]
    """
    Invoice PDF rendering options.
    """
    template: NotRequired[str]
    """
    ID of the rendering template that the invoice is formatted by.
    """
    template_version: NotRequired[int]
    """
    Version of the rendering template that the invoice is using.
    """


class InvoiceCreateParamsRenderingPdf(TypedDict):
    page_size: NotRequired[Literal["a4", "auto", "letter"]]
    """
    Page size of the invoice PDF. If set to `auto`, page size switches to `a4` or `letter` based on customer locale.
    """


class InvoiceCreateParamsShippingCost(TypedDict):
    shipping_rate: NotRequired[str]
    """
    The ID of the shipping rate to use for this invoice. Pass this or `shipping_rate_data`.
    """
    shipping_rate_data: NotRequired["InvoiceCreateParamsShippingCostShippingRateData"]
    """
    Parameters to create a new ad-hoc shipping rate for this invoice.
    """


class InvoiceCreateParamsShippingCostShippingRateData(TypedDict):
    delivery_estimate: NotRequired["InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimate"]
    """
    The estimated range for how long shipping will take.
    """
    display_name: str
    """
    The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.
    """
    fixed_amount: NotRequired["InvoiceCreateParamsShippingCostShippingRateDataFixedAmount"]
    """
    Describes a fixed amount to charge for shipping. Must be present when `type` is `fixed_amount`.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    type: NotRequired[Literal["fixed_amount"]]
    """
    The type of calculation to use on the shipping rate. Only `fixed_amount` is supported, and it is the default.
    """


class InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimate(TypedDict):
    maximum: NotRequired["InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimateMaximum"]
    """
    The upper bound of the estimated range. If empty, represents no upper bound.
    """
    minimum: NotRequired["InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimateMinimum"]
    """
    The lower bound of the estimated range. If empty, represents no lower bound.
    """


class InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimateMaximum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class InvoiceCreateParamsShippingCostShippingRateDataDeliveryEstimateMinimum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class InvoiceCreateParamsShippingCostShippingRateDataFixedAmount(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing how much to charge.
    """
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    currency_options: NotRequired[Dict[str, "InvoiceCreateParamsShippingCostShippingRateDataFixedAmountCurrencyOptions"]]
    """
    Shipping rates defined in each available currency option, keyed by currency code.
    """


class InvoiceCreateParamsShippingCostShippingRateDataFixedAmountCurrencyOptions(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing how much to charge.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
    """


class InvoiceCreateParamsShippingDetails(TypedDict):
    address: "InvoiceCreateParamsShippingDetailsAddress"
    """
    Shipping address.
    """
    name: str
    """
    Recipient name.
    """
    phone: NotRequired[str]
    """
    Recipient phone (including extension).
    """


class InvoiceCreateParamsShippingDetailsAddress(TypedDict):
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


class InvoiceCreateParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount that will be transferred automatically when the payment succeeds. If no amount is set, the full amount is transferred. For USDC this is cents (100 = 1 USDC).
    """
    destination: str
    """
    ID of an existing connected account where funds from the payment will be transferred.
    """
