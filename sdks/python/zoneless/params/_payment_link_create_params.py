# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PaymentLinkCreateParams(TypedDict):
    after_completion: NotRequired["PaymentLinkCreateParamsAfterCompletion"]
    """
    Behavior after the purchase is complete.
    """
    allow_promotion_codes: NotRequired[bool]
    """
    Enables user redeemable promotion codes.
    
    The page takes codes when the link is for a one-time payment.
    """
    application_fee_amount: NotRequired[int]
    """
    The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account. Can only be applied when there are no line items with recurring prices.
    """
    application_fee_percent: NotRequired[float]
    """
    A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account. There must be at least 1 line item with a recurring price to use this field.
    """
    automatic_tax: NotRequired["PaymentLinkCreateParamsAutomaticTax"]
    """
    Configuration for automatic tax collection.
    """
    billing_address_collection: NotRequired[Literal["auto", "required"]]
    """
    Configuration for collecting the customer's billing address. Defaults to `auto`.
    """
    consent_collection: NotRequired["PaymentLinkCreateParamsConsentCollection"]
    """
    Configure fields to gather active consent from customers.
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Must be supported by each line item's price. Defaults to `usdc`.
    """
    custom_fields: NotRequired[List["PaymentLinkCreateParamsCustomField"]]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported.
    """
    custom_text: NotRequired["PaymentLinkCreateParamsCustomText"]
    """
    Display additional text for your customers using custom text.
    """
    customer_creation: NotRequired[Literal["always", "if_required"]]
    """
    Configures whether Checkout Sessions created by this payment link create a Customer.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    inactive_message: NotRequired[str]
    """
    The custom message displayed to a customer when a payment link is no longer active. Up to 500 characters.
    """
    invoice_creation: NotRequired["PaymentLinkCreateParamsInvoiceCreation"]
    """
    Generate a post-purchase Invoice for one-time payments.
    """
    line_items: List["PaymentLinkCreateParamsLineItem"]
    """
    The line items representing what is being sold. Up to 20 line items are supported.
    """
    managed_payments: NotRequired["PaymentLinkCreateParamsManagedPayments"]
    """
    Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name_collection: NotRequired["PaymentLinkCreateParamsNameCollection"]
    """
    Controls settings applied for collecting the customer's name.
    """
    on_behalf_of: NotRequired[str]
    """
    The account on behalf of which to charge.
    """
    optional_items: NotRequired[List["PaymentLinkCreateParamsOptionalItem"]]
    """
    A list of optional items the customer can add to their order at checkout. Maximum of 10 optional items, and a maximum of 20 combined line items and optional items.
    """
    payment_intent_data: NotRequired["PaymentLinkCreateParamsPaymentIntentData"]
    """
    A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.
    """
    payment_method_collection: NotRequired[Literal["always", "if_required"]]
    """
    Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout does not collect a payment method when the total due is 0. Can only be set in subscription mode. Defaults to `always`.
    """
    payment_method_options: NotRequired["PaymentLinkCreateParamsPaymentMethodOptions"]
    """
    Payment-method-specific configuration.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types that customers can use. Defaults to your payment method settings when omitted.
    """
    phone_number_collection: NotRequired["PaymentLinkCreateParamsPhoneNumberCollection"]
    """
    Controls phone number collection settings during checkout.
    """
    restrictions: NotRequired["PaymentLinkCreateParamsRestrictions"]
    """
    Settings that restrict the usage of a payment link.
    """
    shipping_address_collection: NotRequired["PaymentLinkCreateParamsShippingAddressCollection"]
    """
    Configuration for collecting the customer's shipping address.
    """
    shipping_options: NotRequired[List["PaymentLinkCreateParamsShippingOption"]]
    """
    The shipping rate options to apply to Checkout Sessions created by this payment link.
    """
    submit_type: NotRequired[Literal["auto", "book", "donate", "pay", "subscribe"]]
    """
    Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button.
    """
    subscription_data: NotRequired["PaymentLinkCreateParamsSubscriptionData"]
    """
    When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use `subscription_data`.
    """
    tax_id_collection: NotRequired["PaymentLinkCreateParamsTaxIdCollection"]
    """
    Controls tax ID collection during checkout.
    """
    transfer_data: NotRequired["PaymentLinkCreateParamsTransferData"]
    """
    The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.
    """


class PaymentLinkCreateParamsAfterCompletion(TypedDict):
    hosted_confirmation: NotRequired["PaymentLinkCreateParamsAfterCompletionHostedConfirmation"]
    """
    Configuration when `type=hosted_confirmation`.
    """
    redirect: NotRequired["PaymentLinkCreateParamsAfterCompletionRedirect"]
    """
    Configuration when `type=redirect`.
    """
    type: Literal["hosted_confirmation", "redirect"]
    """
    The behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.
    """


class PaymentLinkCreateParamsAfterCompletionHostedConfirmation(TypedDict):
    custom_message: NotRequired[str]
    """
    A custom message to display to the customer after the purchase is complete. Up to 500 characters.
    """


class PaymentLinkCreateParamsAfterCompletionRedirect(TypedDict):
    url: str
    """
    The URL the customer is redirected to after the purchase is complete.
    """


class PaymentLinkCreateParamsAutomaticTax(TypedDict):
    enabled: bool
    """
    Whether tax is computed automatically.
    """
    liability: NotRequired["PaymentLinkCreateParamsAutomaticTaxLiability"]
    """
    The account that's liable for tax.
    """


class PaymentLinkCreateParamsAutomaticTaxLiability(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkCreateParamsConsentCollection(TypedDict):
    payment_method_reuse_agreement: NotRequired["PaymentLinkCreateParamsConsentCollectionPaymentMethodReuseAgreement"]
    """
    If set to `hidden`, hides legal text related to the reuse of a payment method.
    """
    promotions: NotRequired[Literal["auto", "none"]]
    """
    If set to `auto`, enables collection of customer consent for promotional communications.
    """
    terms_of_service: NotRequired[Literal["none", "required"]]
    """
    If set to `required`, customers must accept the terms of service before paying.
    """


class PaymentLinkCreateParamsConsentCollectionPaymentMethodReuseAgreement(TypedDict):
    position: Literal["auto", "hidden"]
    """
    Determines the position and visibility of the payment method reuse agreement.
    """


class PaymentLinkCreateParamsCustomField(TypedDict):
    dropdown: NotRequired["PaymentLinkCreateParamsCustomFieldDropdown"]
    """
    Configuration for `type=dropdown` fields.
    """
    key: str
    """
    String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.
    """
    label: "PaymentLinkCreateParamsCustomFieldLabel"
    """
    The label for the field, displayed to the customer.
    """
    numeric: NotRequired["PaymentLinkCreateParamsCustomFieldNumeric"]
    """
    Configuration for `type=numeric` fields.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can complete the Checkout Session without filling in this field. Defaults to `false`.
    """
    text: NotRequired["PaymentLinkCreateParamsCustomFieldText"]
    """
    Configuration for `type=text` fields.
    """
    type: Literal["dropdown", "numeric", "text"]
    """
    The type of the field. One of `dropdown`, `numeric`, or `text`.
    """


class PaymentLinkCreateParamsCustomFieldDropdown(TypedDict):
    default_value: NotRequired[str]
    """
    The value that prefills the field on the payment page. Must match a `value` in the `options` array.
    """
    options: List["PaymentLinkCreateParamsCustomFieldDropdownOption"]
    """
    The options available for the customer to select. Up to 200 options.
    """


class PaymentLinkCreateParamsCustomFieldDropdownOption(TypedDict):
    label: str
    """
    The label for the option, displayed to the customer. Up to 100 characters.
    """
    value: str
    """
    The value for this option, not displayed to the customer. Up to 100 characters.
    """


class PaymentLinkCreateParamsCustomFieldLabel(TypedDict):
    custom: str
    """
    Custom text for the label, displayed to the customer. Up to 50 characters.
    """
    type: Literal["custom"]
    """
    The type of the label. Only `custom` is supported.
    """


class PaymentLinkCreateParamsCustomFieldNumeric(TypedDict):
    default_value: NotRequired[str]
    """
    The value that prefills the field on the payment page.
    """
    maximum_length: NotRequired[int]
    """
    The maximum character length constraint for the customer's input.
    """
    minimum_length: NotRequired[int]
    """
    The minimum character length requirement for the customer's input.
    """


class PaymentLinkCreateParamsCustomFieldText(TypedDict):
    default_value: NotRequired[str]
    """
    The value that prefills the field on the payment page.
    """
    maximum_length: NotRequired[int]
    """
    The maximum character length constraint for the customer's input.
    """
    minimum_length: NotRequired[int]
    """
    The minimum character length requirement for the customer's input.
    """


class PaymentLinkCreateParamsCustomText(TypedDict):
    after_submit: NotRequired["PaymentLinkCreateParamsCustomTextAfterSubmit"]
    """
    Custom text displayed after the payment confirmation button.
    """
    shipping_address: NotRequired["PaymentLinkCreateParamsCustomTextShippingAddress"]
    """
    Custom text displayed alongside shipping address collection.
    """
    submit: NotRequired["PaymentLinkCreateParamsCustomTextSubmit"]
    """
    Custom text displayed alongside the payment confirmation button.
    """
    terms_of_service_acceptance: NotRequired["PaymentLinkCreateParamsCustomTextTermsOfServiceAcceptance"]
    """
    Custom text displayed in place of the default terms of service agreement text.
    """


class PaymentLinkCreateParamsCustomTextAfterSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkCreateParamsCustomTextShippingAddress(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkCreateParamsCustomTextSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkCreateParamsCustomTextTermsOfServiceAcceptance(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkCreateParamsInvoiceCreation(TypedDict):
    enabled: bool
    """
    Set to `true` to enable invoice creation.
    """
    invoice_data: NotRequired["PaymentLinkCreateParamsInvoiceCreationInvoiceData"]
    """
    Parameters passed when creating invoices for this Session.
    """


class PaymentLinkCreateParamsInvoiceCreationInvoiceData(TypedDict):
    account_tax_ids: NotRequired[List[str]]
    """
    The account tax IDs associated with the invoice.
    """
    custom_fields: NotRequired[List["PaymentLinkCreateParamsInvoiceCreationInvoiceDataCustomField"]]
    """
    Custom fields to be displayed on the invoice.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the invoice.
    """
    footer: NotRequired[str]
    """
    Footer displayed on the invoice.
    """
    issuer: NotRequired["PaymentLinkCreateParamsInvoiceCreationInvoiceDataIssuer"]
    """
    The connected account that issues the invoice.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    rendering_options: NotRequired["PaymentLinkCreateParamsInvoiceCreationInvoiceDataRenderingOptions"]
    """
    Options for invoice PDF rendering.
    """


class PaymentLinkCreateParamsInvoiceCreationInvoiceDataCustomField(TypedDict):
    name: str
    """
    The name of the custom field. Maximum length is 40 characters.
    """
    value: str
    """
    The value of the custom field. Maximum length is 140 characters.
    """


class PaymentLinkCreateParamsInvoiceCreationInvoiceDataIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkCreateParamsInvoiceCreationInvoiceDataRenderingOptions(TypedDict):
    amount_tax_display: NotRequired[Literal["exclude_tax", "include_inclusive_tax"]]
    """
    How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
    """
    template: NotRequired[str]
    """
    ID of the invoice rendering template to use for this invoice.
    """


class PaymentLinkCreateParamsLineItem(TypedDict):
    adjustable_quantity: NotRequired["PaymentLinkCreateParamsLineItemAdjustableQuantity"]
    """
    When set, provides configuration for this item's quantity to be adjusted by the customer during checkout.
    """
    price: NotRequired[str]
    """
    The ID of the Price object. One of `price` or `price_data` is required.
    """
    price_data: NotRequired["PaymentLinkCreateParamsLineItemPriceData"]
    """
    Data used to generate a new Price object inline for this line item.
    """
    quantity: int
    """
    The quantity of the line item being purchased.
    """


class PaymentLinkCreateParamsLineItemAdjustableQuantity(TypedDict):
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


class PaymentLinkCreateParamsLineItemPriceData(TypedDict):
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    product: NotRequired[str]
    """
    The ID of the product this price belongs to. Pass this or `product_data`.
    """
    product_data: NotRequired["PaymentLinkCreateParamsLineItemPriceDataProductData"]
    """
    Data used to generate a new Product object inline.
    """
    recurring: NotRequired["PaymentLinkCreateParamsLineItemPriceDataRecurring"]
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


class PaymentLinkCreateParamsLineItemPriceDataProductData(TypedDict):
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
    tax_details: NotRequired["PaymentLinkCreateParamsLineItemPriceDataProductDataTaxDetails"]
    """
    Tax details for this product, including the tax code and an optional performance location.
    """
    unit_label: NotRequired[str]
    """
    A label that represents units of this product. The maximum length is 12 characters.
    """


class PaymentLinkCreateParamsLineItemPriceDataProductDataTaxDetails(TypedDict):
    performance_location: NotRequired[str]
    """
    A tax location ID. Depending on the tax code, this is required, optional, or not supported.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """


class PaymentLinkCreateParamsLineItemPriceDataRecurring(TypedDict):
    interval: Literal["hour", "day", "week", "month", "year"]
    """
    The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month`, or `year`.
    """
    interval_count: NotRequired[int]
    """
    The number of intervals between subscription billings. Defaults to 1.
    """


class PaymentLinkCreateParamsManagedPayments(TypedDict):
    enabled: NotRequired[bool]
    """
    Set to `true` to enable Managed Payments.
    """


class PaymentLinkCreateParamsNameCollection(TypedDict):
    business: NotRequired["PaymentLinkCreateParamsNameCollectionBusiness"]
    """
    Settings for collecting a business's name.
    """
    individual: NotRequired["PaymentLinkCreateParamsNameCollectionIndividual"]
    """
    Settings for collecting an individual's name.
    """


class PaymentLinkCreateParamsNameCollectionBusiness(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class PaymentLinkCreateParamsNameCollectionIndividual(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class PaymentLinkCreateParamsOptionalItem(TypedDict):
    adjustable_quantity: NotRequired["PaymentLinkCreateParamsOptionalItemAdjustableQuantity"]
    """
    When set, provides configuration for the customer to adjust the quantity of the item.
    """
    price: str
    """
    The ID of the price object.
    """
    quantity: int
    """
    The initial quantity of the line item created when the item is checked out.
    """


class PaymentLinkCreateParamsOptionalItemAdjustableQuantity(TypedDict):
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


class PaymentLinkCreateParamsPaymentIntentData(TypedDict):
    capture_method: NotRequired[Literal["automatic", "automatic_async", "manual"]]
    """
    Controls when funds are captured from the customer's account.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.
    """
    setup_future_usage: NotRequired[Literal["off_session", "on_session"]]
    """
    Indicates that you intend to make future payments with the payment method collected during checkout.
    """
    statement_descriptor: NotRequired[str]
    """
    Text retained for API compatibility as a statement descriptor. Limited to 22 characters.
    """
    statement_descriptor_suffix: NotRequired[str]
    """
    Suffix retained for API compatibility with statement descriptors.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies the resulting payment as part of a group.
    """


class PaymentLinkCreateParamsPaymentMethodOptions(TypedDict):
    card: NotRequired["PaymentLinkCreateParamsPaymentMethodOptionsCard"]
    """
    Configuration for `card` payment methods, retained for API parity.
    """
    crypto: NotRequired["PaymentLinkCreateParamsPaymentMethodOptionsCrypto"]
    """
    Configuration applied to crypto (USDC wallet) payment attempts.
    """


class PaymentLinkCreateParamsPaymentMethodOptionsCard(TypedDict):
    restrictions: NotRequired["PaymentLinkCreateParamsPaymentMethodOptionsCardRestrictions"]
    """
    Restrictions to apply to the card payment method.
    """


class PaymentLinkCreateParamsPaymentMethodOptionsCardRestrictions(TypedDict):
    brands_blocked: NotRequired[List[Literal["american_express", "discover_global_network", "mastercard", "visa"]]]
    """
    The card brands to block.
    """


class PaymentLinkCreateParamsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this payment method. `none` uses it for a single payment.
    """


class PaymentLinkCreateParamsPhoneNumberCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect the customer's phone number.
    """


class PaymentLinkCreateParamsRestrictions(TypedDict):
    completed_sessions: "PaymentLinkCreateParamsRestrictionsCompletedSessions"
    """
    Configuration for the `completed_sessions` restriction type.
    """


class PaymentLinkCreateParamsRestrictionsCompletedSessions(TypedDict):
    limit: int
    """
    The maximum number of checkout sessions that can be completed for this restriction.
    """


class PaymentLinkCreateParamsShippingAddressCollection(TypedDict):
    allowed_countries: List[str]
    """
    Two-letter country codes representing which countries Checkout should offer as shipping locations.
    """


class PaymentLinkCreateParamsShippingOption(TypedDict):
    shipping_rate: NotRequired[str]
    """
    The ID of the Shipping Rate to use for this shipping option.
    """


class PaymentLinkCreateParamsSubscriptionData(TypedDict):
    description: NotRequired[str]
    """
    The subscription's description, meant to be displayable to the customer. Up to 500 characters.
    """
    invoice_settings: NotRequired["PaymentLinkCreateParamsSubscriptionDataInvoiceSettings"]
    """
    All invoices will be billed using the specified settings.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.
    """
    trial_period_days: NotRequired[int]
    """
    Integer representing the number of trial period days before the customer is charged for the first time. Must be at least 1.
    """
    trial_settings: NotRequired["PaymentLinkCreateParamsSubscriptionDataTrialSettings"]
    """
    Settings related to subscription trials.
    """


class PaymentLinkCreateParamsSubscriptionDataInvoiceSettings(TypedDict):
    issuer: NotRequired["PaymentLinkCreateParamsSubscriptionDataInvoiceSettingsIssuer"]
    """
    The connected account that issues the invoice.
    """


class PaymentLinkCreateParamsSubscriptionDataInvoiceSettingsIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkCreateParamsSubscriptionDataTrialSettings(TypedDict):
    end_behavior: "PaymentLinkCreateParamsSubscriptionDataTrialSettingsEndBehavior"
    """
    Defines how the subscription behaves when the trial ends.
    """


class PaymentLinkCreateParamsSubscriptionDataTrialSettingsEndBehavior(TypedDict):
    missing_payment_method: Literal["cancel", "create_invoice", "pause"]
    """
    Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.
    """


class PaymentLinkCreateParamsTaxIdCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect a tax ID.
    """
    required: NotRequired[Literal["if_supported", "never"]]
    """
    Indicates whether a tax ID is required on the payment page.
    """


class PaymentLinkCreateParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount that will be transferred automatically when the payment succeeds. If no amount is set, the full amount is transferred. For USDC this is cents (100 = 1 USDC).
    """
    destination: str
    """
    ID of an existing connected account where funds from the payment will be transferred.
    """
