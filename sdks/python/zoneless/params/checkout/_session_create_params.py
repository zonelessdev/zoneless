# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class SessionCreateParams(TypedDict):
    adaptive_pricing: NotRequired["SessionCreateParamsAdaptivePricing"]
    """
    Settings for price localization with Adaptive Pricing.
    """
    after_completion: NotRequired["SessionCreateParamsAfterCompletion"]
    """
    Behavior after the purchase is complete: a hosted confirmation page or a redirect.
    """
    after_expiration: NotRequired["SessionCreateParamsAfterExpiration"]
    """
    Configuration for actions to take if this Checkout Session expires.
    """
    allow_promotion_codes: NotRequired[bool]
    """
    Enables user redeemable promotion codes.
    
    The page takes codes in `payment` mode. You cannot set this together with `discounts`.
    """
    automatic_tax: NotRequired["SessionCreateParamsAutomaticTax"]
    """
    Settings for automatic tax lookup for this session.
    """
    billing_address_collection: NotRequired[Literal["auto", "required"]]
    """
    Describes whether Checkout should collect the customer's billing address. Defaults to `auto`.
    """
    branding_settings: NotRequired["SessionCreateParamsBrandingSettings"]
    """
    Settings for branding the Checkout Session.
    """
    cancel_url: NotRequired[str]
    """
    If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment. Not allowed when `ui_mode` is `embedded_page` or `elements`.
    """
    client_reference_id: NotRequired[str]
    """
    A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.
    """
    consent_collection: NotRequired["SessionCreateParamsConsentCollection"]
    """
    Configuration for the Checkout Session to gather active consent from customers.
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Defaults to `usdc`.
    """
    custom_fields: NotRequired[List["SessionCreateParamsCustomField"]]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported.
    """
    custom_text: NotRequired["SessionCreateParamsCustomText"]
    """
    Display additional text for your customers using custom text.
    """
    customer: NotRequired[str]
    """
    ID of an existing Customer to attach to this Session. If not provided, Checkout creates a new Customer, subject to `customer_creation`.
    """
    customer_account: NotRequired[str]
    """
    ID of the Account for this Session.
    """
    customer_creation: NotRequired[Literal["always", "if_required"]]
    """
    Configures whether a Checkout Session creates a Customer when it completes.
    """
    customer_email: NotRequired[str]
    """
    If provided, this value is used to prefill the customer's email at Checkout.
    """
    customer_update: NotRequired["SessionCreateParamsCustomerUpdate"]
    """
    Controls what fields on Customer can be updated by the Checkout Session.
    """
    discounts: NotRequired[List["SessionCreateParamsDiscount"]]
    """
    The coupon or promotion code to apply to this Session. Maximum of 1.
    
    It takes an amount off in `payment` mode.
    """
    excluded_payment_method_types: NotRequired[List[str]]
    """
    The list of payment method types to exclude from use with this payment.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    expires_at: NotRequired[int]
    """
    The timestamp at which the Checkout Session expires. Defaults to 24 hours after Session creation.
    """
    integration_identifier: NotRequired[str]
    """
    The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.
    """
    invoice_creation: NotRequired["SessionCreateParamsInvoiceCreation"]
    """
    Generate a post-payment Invoice for one-time payments.
    """
    line_items: NotRequired[List["SessionCreateParamsLineItem"]]
    """
    A list of items the customer is purchasing. Maximum of 100 line items.
    """
    locale: NotRequired[str]
    """
    The IETF language tag of the locale Checkout is displayed in. Defaults to `auto`.
    """
    managed_payments: NotRequired["SessionCreateParamsManagedPayments"]
    """
    Settings for Managed Payments for this Checkout Session and resulting PaymentIntents, Invoices, and Subscriptions.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    mode: NotRequired[Literal["payment", "setup", "subscription"]]
    """
    The mode of the Checkout Session. `payment` accepts a one-time USDC payment. `setup` saves a customer's Solana wallet to charge later, without collecting payment now. `subscription` sets up a recurring USDC subscription.
    """
    name_collection: NotRequired["SessionCreateParamsNameCollection"]
    """
    Controls name collection settings for the session.
    """
    optional_items: NotRequired[List["SessionCreateParamsOptionalItem"]]
    """
    The optional items to present to the customer at checkout. Maximum of 10.
    """
    origin_context: NotRequired[Literal["mobile_app", "web"]]
    """
    Where the user is coming from. This informs the optimizations that are applied to the session.
    """
    payment_intent_data: NotRequired["SessionCreateParamsPaymentIntentData"]
    """
    A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.
    """
    payment_method_collection: NotRequired[Literal["always", "if_required"]]
    """
    Configures whether a Checkout Session should collect a payment method. Defaults to `always`.
    """
    payment_method_options: NotRequired["SessionCreateParamsPaymentMethodOptions"]
    """
    Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types this Checkout Session is allowed to accept. Defaults to `crypto`.
    """
    permissions: NotRequired["SessionCreateParamsPermissions"]
    """
    Sets up permissions for various actions (for example, `update`) on the Checkout Session object.
    """
    phone_number_collection: NotRequired["SessionCreateParamsPhoneNumberCollection"]
    """
    Controls phone number collection settings for the session.
    """
    redirect_on_completion: NotRequired[Literal["always", "if_required", "never"]]
    """
    Applies to `ui_mode: embedded_page`. Defaults to `always`.
    """
    return_url: NotRequired[str]
    """
    Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer to after they authenticate or cancel their payment.
    """
    saved_payment_method_options: NotRequired["SessionCreateParamsSavedPaymentMethodOptions"]
    """
    Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.
    """
    setup_intent_data: NotRequired["SessionCreateParamsSetupIntentData"]
    """
    A subset of parameters passed to SetupIntent creation for Checkout Sessions in `setup` mode.
    """
    shipping_address_collection: NotRequired["SessionCreateParamsShippingAddressCollection"]
    """
    Configuration for Checkout to collect a shipping address from a customer.
    """
    shipping_options: NotRequired[List["SessionCreateParamsShippingOption"]]
    """
    The shipping rate options to apply to this Session. Maximum of 5.
    """
    submit_type: NotRequired[Literal["auto", "book", "donate", "pay", "subscribe"]]
    """
    Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.
    """
    subscription_data: NotRequired["SessionCreateParamsSubscriptionData"]
    """
    A subset of parameters passed to Subscription creation for Checkout Sessions in `subscription` mode.
    """
    success_url: NotRequired[str]
    """
    The URL to redirect your customer to after they complete payment successfully.
    """
    tax_id_collection: NotRequired["SessionCreateParamsTaxIdCollection"]
    """
    Controls tax ID collection settings for the session.
    """
    ui_mode: NotRequired[Literal["elements", "embedded_page", "hosted_page"]]
    """
    The UI mode of the Session. Defaults to `hosted_page`.
    """
    wallet_options: NotRequired["SessionCreateParamsWalletOptions"]
    """
    Wallet-specific configuration for this Checkout Session.
    """


class SessionCreateParamsAdaptivePricing(TypedDict):
    enabled: NotRequired[bool]
    """
    Set to `false` to disable Adaptive Pricing. Defaults to `true`.
    """


class SessionCreateParamsAfterCompletion(TypedDict):
    hosted_confirmation: NotRequired["SessionCreateParamsAfterCompletionHostedConfirmation"]
    """
    Configuration when `type=hosted_confirmation`.
    """
    redirect: NotRequired["SessionCreateParamsAfterCompletionRedirect"]
    """
    Configuration when `type=redirect`.
    """
    type: Literal["hosted_confirmation", "redirect"]
    """
    The behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.
    """


class SessionCreateParamsAfterCompletionHostedConfirmation(TypedDict):
    custom_message: NotRequired[str]
    """
    A custom message to display to the customer after the purchase is complete. Up to 500 characters.
    """


class SessionCreateParamsAfterCompletionRedirect(TypedDict):
    url: str
    """
    The URL the customer is redirected to after the purchase is complete.
    """


class SessionCreateParamsAfterExpiration(TypedDict):
    recovery: NotRequired["SessionCreateParamsAfterExpirationRecovery"]
    """
    Configuration used to recover the Checkout Session on expiry.
    """


class SessionCreateParamsAfterExpirationRecovery(TypedDict):
    allow_promotion_codes: NotRequired[bool]
    """
    Enables user redeemable promotion codes on the recovered Session. Defaults to `false`.
    """
    enabled: bool
    """
    If `true`, a recovery URL is generated to recover this Session if it expires before a transaction completes.
    """


class SessionCreateParamsAutomaticTax(TypedDict):
    enabled: bool
    """
    Whether tax is computed automatically.
    """
    liability: NotRequired["SessionCreateParamsAutomaticTaxLiability"]
    """
    The account that's liable for tax.
    """


class SessionCreateParamsAutomaticTaxLiability(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class SessionCreateParamsBrandingSettings(TypedDict):
    background_color: NotRequired[str]
    """
    A hex color value starting with `#` for the background.
    """
    border_style: NotRequired[Literal["pill", "rectangular", "rounded"]]
    """
    The border style for the Checkout Session.
    """
    button_color: NotRequired[str]
    """
    A hex color value starting with `#` for the button.
    """
    display_name: NotRequired[str]
    """
    The display name shown on the Checkout Session.
    """
    font_family: NotRequired[str]
    """
    The font family for the Checkout Session.
    """
    icon: NotRequired["SessionCreateParamsBrandingSettingsIcon"]
    """
    The icon shown on the Checkout Session. You cannot set both a logo and an icon.
    """
    logo: NotRequired["SessionCreateParamsBrandingSettingsLogo"]
    """
    The logo shown on the Checkout Session. You cannot set both a logo and an icon.
    """


class SessionCreateParamsBrandingSettingsIcon(TypedDict):
    file: NotRequired[str]
    """
    The ID of the uploaded file. Used when `type` is `file`.
    """
    type: Literal["file", "url"]
    """
    The type of image: an uploaded `file` or a `url`.
    """
    url: NotRequired[str]
    """
    The URL of the image. Used when `type` is `url`.
    """


class SessionCreateParamsBrandingSettingsLogo(TypedDict):
    file: NotRequired[str]
    """
    The ID of the uploaded file. Used when `type` is `file`.
    """
    type: Literal["file", "url"]
    """
    The type of image: an uploaded `file` or a `url`.
    """
    url: NotRequired[str]
    """
    The URL of the image. Used when `type` is `url`.
    """


class SessionCreateParamsConsentCollection(TypedDict):
    payment_method_reuse_agreement: NotRequired["SessionCreateParamsConsentCollectionPaymentMethodReuseAgreement"]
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


class SessionCreateParamsConsentCollectionPaymentMethodReuseAgreement(TypedDict):
    position: Literal["auto", "hidden"]
    """
    Determines the position and visibility of the payment method reuse agreement.
    """


class SessionCreateParamsCustomField(TypedDict):
    dropdown: NotRequired["SessionCreateParamsCustomFieldDropdown"]
    """
    Configuration for `type=dropdown` fields.
    """
    key: str
    """
    String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.
    """
    label: "SessionCreateParamsCustomFieldLabel"
    """
    The label for the field, displayed to the customer.
    """
    numeric: NotRequired["SessionCreateParamsCustomFieldNumeric"]
    """
    Configuration for `type=numeric` fields.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can complete the Checkout Session without filling in this field. Defaults to `false`.
    """
    text: NotRequired["SessionCreateParamsCustomFieldText"]
    """
    Configuration for `type=text` fields.
    """
    type: Literal["dropdown", "numeric", "text"]
    """
    The type of the field. One of `dropdown`, `numeric`, or `text`.
    """


class SessionCreateParamsCustomFieldDropdown(TypedDict):
    default_value: NotRequired[str]
    """
    The value that prefills the field on the payment page. Must match a `value` in the `options` array.
    """
    options: List["SessionCreateParamsCustomFieldDropdownOption"]
    """
    The options available for the customer to select. Up to 200 options.
    """


class SessionCreateParamsCustomFieldDropdownOption(TypedDict):
    label: str
    """
    The label for the option, displayed to the customer. Up to 100 characters.
    """
    value: str
    """
    The value for this option, not displayed to the customer. Up to 100 characters.
    """


class SessionCreateParamsCustomFieldLabel(TypedDict):
    custom: str
    """
    Custom text for the label, displayed to the customer. Up to 50 characters.
    """
    type: Literal["custom"]
    """
    The type of the label. Only `custom` is supported.
    """


class SessionCreateParamsCustomFieldNumeric(TypedDict):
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


class SessionCreateParamsCustomFieldText(TypedDict):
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


class SessionCreateParamsCustomText(TypedDict):
    after_submit: NotRequired["SessionCreateParamsCustomTextAfterSubmit"]
    """
    Custom text displayed after the payment confirmation button.
    """
    shipping_address: NotRequired["SessionCreateParamsCustomTextShippingAddress"]
    """
    Custom text displayed alongside shipping address collection.
    """
    submit: NotRequired["SessionCreateParamsCustomTextSubmit"]
    """
    Custom text displayed alongside the payment confirmation button.
    """
    terms_of_service_acceptance: NotRequired["SessionCreateParamsCustomTextTermsOfServiceAcceptance"]
    """
    Custom text displayed in place of the default terms of service agreement text.
    """


class SessionCreateParamsCustomTextAfterSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class SessionCreateParamsCustomTextShippingAddress(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class SessionCreateParamsCustomTextSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class SessionCreateParamsCustomTextTermsOfServiceAcceptance(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class SessionCreateParamsCustomerUpdate(TypedDict):
    address: NotRequired[Literal["auto", "never"]]
    """
    Describes whether Checkout saves the billing address onto the customer.
    """
    name: NotRequired[Literal["auto", "never"]]
    """
    Describes whether Checkout saves the name onto the customer.
    """
    shipping: NotRequired[Literal["auto", "never"]]
    """
    Describes whether Checkout saves shipping information onto the customer.
    """


class SessionCreateParamsDiscount(TypedDict):
    coupon: NotRequired[str]
    """
    The ID of the coupon to apply to this Session.
    """
    promotion_code: NotRequired[str]
    """
    The ID of a promotion code to apply to this Session.
    """


class SessionCreateParamsInvoiceCreation(TypedDict):
    enabled: bool
    """
    Set to `true` to enable invoice creation.
    """
    invoice_data: NotRequired["SessionCreateParamsInvoiceCreationInvoiceData"]
    """
    Parameters passed when creating invoices for this Session.
    """


class SessionCreateParamsInvoiceCreationInvoiceData(TypedDict):
    account_tax_ids: NotRequired[List[str]]
    """
    The account tax IDs associated with the invoice.
    """
    custom_fields: NotRequired[List["SessionCreateParamsInvoiceCreationInvoiceDataCustomField"]]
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
    issuer: NotRequired["SessionCreateParamsInvoiceCreationInvoiceDataIssuer"]
    """
    The connected account that issues the invoice.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    rendering_options: NotRequired["SessionCreateParamsInvoiceCreationInvoiceDataRenderingOptions"]
    """
    Options for invoice PDF rendering.
    """


class SessionCreateParamsInvoiceCreationInvoiceDataCustomField(TypedDict):
    name: str
    """
    The name of the custom field. Maximum length is 40 characters.
    """
    value: str
    """
    The value of the custom field. Maximum length is 140 characters.
    """


class SessionCreateParamsInvoiceCreationInvoiceDataIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class SessionCreateParamsInvoiceCreationInvoiceDataRenderingOptions(TypedDict):
    amount_tax_display: NotRequired[Literal["exclude_tax", "include_inclusive_tax"]]
    """
    How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
    """
    template: NotRequired[str]
    """
    ID of the invoice rendering template to use for this invoice.
    """


class SessionCreateParamsLineItem(TypedDict):
    adjustable_quantity: NotRequired["SessionCreateParamsLineItemAdjustableQuantity"]
    """
    When set, provides configuration for the customer to adjust the quantity of the line item at checkout.
    """
    dynamic_tax_rates: NotRequired[List[str]]
    """
    The dynamic tax rate IDs that apply to this line item.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    price: NotRequired[str]
    """
    The ID of the price object.
    """
    price_data: NotRequired["SessionCreateParamsLineItemPriceData"]
    """
    Data used to generate a new Price object inline for this line item.
    """
    quantity: NotRequired[int]
    """
    The quantity of the line item being purchased.
    """
    tax_rates: NotRequired[List[str]]
    """
    The tax rate IDs that apply to this line item.
    """


class SessionCreateParamsLineItemAdjustableQuantity(TypedDict):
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


class SessionCreateParamsLineItemPriceData(TypedDict):
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    product: NotRequired[str]
    """
    The ID of the product this price belongs to. Pass this or `product_data`.
    """
    product_data: NotRequired["SessionCreateParamsLineItemPriceDataProductData"]
    """
    Data used to generate a new Product object inline.
    """
    recurring: NotRequired["SessionCreateParamsLineItemPriceDataRecurring"]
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


class SessionCreateParamsLineItemPriceDataProductData(TypedDict):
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
    tax_details: NotRequired["SessionCreateParamsLineItemPriceDataProductDataTaxDetails"]
    """
    Tax details for this product, including the tax code and an optional performance location.
    """
    unit_label: NotRequired[str]
    """
    A label that represents units of this product. The maximum length is 12 characters.
    """


class SessionCreateParamsLineItemPriceDataProductDataTaxDetails(TypedDict):
    performance_location: NotRequired[str]
    """
    A tax location ID. Depending on the tax code, this is required, optional, or not supported.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """


class SessionCreateParamsLineItemPriceDataRecurring(TypedDict):
    interval: Literal["hour", "day", "week", "month", "year"]
    """
    The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month`, or `year`.
    """
    interval_count: NotRequired[int]
    """
    The number of intervals between subscription billings. Defaults to 1.
    """


class SessionCreateParamsManagedPayments(TypedDict):
    enabled: NotRequired[bool]
    """
    Set to `true` to enable Managed Payments.
    """


class SessionCreateParamsNameCollection(TypedDict):
    business: NotRequired["SessionCreateParamsNameCollectionBusiness"]
    """
    Settings for collecting a business's name.
    """
    individual: NotRequired["SessionCreateParamsNameCollectionIndividual"]
    """
    Settings for collecting an individual's name.
    """


class SessionCreateParamsNameCollectionBusiness(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class SessionCreateParamsNameCollectionIndividual(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class SessionCreateParamsOptionalItem(TypedDict):
    adjustable_quantity: NotRequired["SessionCreateParamsOptionalItemAdjustableQuantity"]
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


class SessionCreateParamsOptionalItemAdjustableQuantity(TypedDict):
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


class SessionCreateParamsPaymentIntentData(TypedDict):
    application_fee_amount: NotRequired[int]
    """
    The amount of the application fee (if any) transferred to the application owner's account.
    """
    capture_method: NotRequired[Literal["automatic", "automatic_async", "manual"]]
    """
    Controls when funds are captured from the customer's account.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the resulting PaymentIntent.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    on_behalf_of: NotRequired[str]
    """
    The connected account for which the funds are intended.
    """
    receipt_email: NotRequired[str]
    """
    Email address to send the receipt to.
    """
    setup_future_usage: NotRequired[Literal["off_session", "on_session"]]
    """
    Indicates that you intend to make future payments with this payment method.
    """
    shipping: NotRequired["SessionCreateParamsPaymentIntentDataShipping"]
    """
    Shipping information for the resulting PaymentIntent.
    """
    statement_descriptor: NotRequired[str]
    """
    Text retained for API compatibility as a statement descriptor. Limited to 22 characters.
    """
    statement_descriptor_suffix: NotRequired[str]
    """
    Suffix retained for API compatibility with statement descriptors.
    """
    transfer_data: NotRequired["SessionCreateParamsPaymentIntentDataTransferData"]
    """
    Parameters used to automatically create a Transfer when the payment succeeds.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies the resulting payment as part of a group.
    """


class SessionCreateParamsPaymentIntentDataShipping(TypedDict):
    address: "SessionCreateParamsPaymentIntentDataShippingAddress"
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


class SessionCreateParamsPaymentIntentDataShippingAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: str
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


class SessionCreateParamsPaymentIntentDataTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount that will be transferred automatically when the payment succeeds. If no amount is set, the full amount is transferred. For USDC this is cents (100 = 1 USDC).
    """
    destination: str
    """
    ID of an existing connected account where funds from the payment will be transferred.
    """


class SessionCreateParamsPaymentMethodOptions(TypedDict):
    crypto: NotRequired["SessionCreateParamsPaymentMethodOptionsCrypto"]
    """
    Configuration applied to crypto (USDC wallet) payment attempts.
    """


class SessionCreateParamsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this payment method. `none` uses it for a single payment.
    """


class SessionCreateParamsPermissions(TypedDict):
    update_shipping_details: NotRequired[Literal["client_only", "server_only"]]
    """
    Determines which entity is allowed to update the shipping details. Defaults to `client_only`.
    """


class SessionCreateParamsPhoneNumberCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect the customer's phone number.
    """


class SessionCreateParamsSavedPaymentMethodOptions(TypedDict):
    allow_redisplay_filters: NotRequired[List[Literal["always", "limited", "unspecified"]]]
    """
    Filters the saved payment methods presented to a returning customer by their `allow_redisplay` value.
    """
    payment_method_remove: NotRequired[Literal["disabled", "enabled"]]
    """
    Enables customers to choose whether to remove their saved payment methods. Disabled by default.
    """
    payment_method_save: NotRequired[Literal["disabled", "enabled"]]
    """
    Enables customers to choose whether to save their payment method for future use. Disabled by default.
    """


class SessionCreateParamsSetupIntentData(TypedDict):
    description: NotRequired[str]
    """
    An arbitrary string attached to the resulting SetupIntent.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    on_behalf_of: NotRequired[str]
    """
    The connected account for which the SetupIntent is intended.
    """


class SessionCreateParamsShippingAddressCollection(TypedDict):
    allowed_countries: List[str]
    """
    Two-letter country codes representing which countries Checkout should offer as shipping locations.
    """


class SessionCreateParamsShippingOption(TypedDict):
    shipping_rate: NotRequired[str]
    """
    The ID of the ShippingRate to use for this shipping option. Pass this or `shipping_rate_data`.
    """
    shipping_rate_data: NotRequired["SessionCreateParamsShippingOptionShippingRateData"]
    """
    Data used to generate a new ShippingRate object inline.
    """


class SessionCreateParamsShippingOptionShippingRateData(TypedDict):
    delivery_estimate: NotRequired["SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimate"]
    """
    The estimated range for how long shipping will take.
    """
    display_name: str
    """
    The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.
    """
    fixed_amount: NotRequired["SessionCreateParamsShippingOptionShippingRateDataFixedAmount"]
    """
    Describes a fixed amount to charge for shipping.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.
    """
    tax_code: NotRequired[str]
    """
    A tax code ID.
    """
    type: NotRequired[Literal["fixed_amount"]]
    """
    The type of calculation to use on the shipping rate. Only `fixed_amount` is supported.
    """


class SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimate(TypedDict):
    maximum: NotRequired["SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimateMaximum"]
    """
    The upper bound of the estimated range. If empty, represents no upper bound.
    """
    minimum: NotRequired["SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimateMinimum"]
    """
    The lower bound of the estimated range. If empty, represents no lower bound.
    """


class SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimateMaximum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class SessionCreateParamsShippingOptionShippingRateDataDeliveryEstimateMinimum(TypedDict):
    unit: Literal["business_day", "day", "hour", "month", "week"]
    """
    A unit of time.
    """
    value: int
    """
    Must be greater than 0.
    """


class SessionCreateParamsShippingOptionShippingRateDataFixedAmount(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing the shipping charge.
    """
    currency: str
    """
    Currency code, in lowercase. Use `usdc`.
    """
    currency_options: NotRequired[Dict[str, "SessionCreateParamsShippingOptionShippingRateDataFixedAmountCurrencyOptions"]]
    """
    Shipping rates defined in each available currency option, keyed by currency code.
    """


class SessionCreateParamsShippingOptionShippingRateDataFixedAmountCurrencyOptions(TypedDict):
    amount: int
    """
    A non-negative integer in the smallest currency unit representing the shipping charge.
    """
    tax_behavior: NotRequired[Literal["exclusive", "inclusive", "unspecified"]]
    """
    Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.
    """


class SessionCreateParamsSubscriptionData(TypedDict):
    application_fee_percent: NotRequired[float]
    """
    A non-negative decimal between 0 and 100, with at most two decimal places, representing the percentage of the subscription invoice subtotal collected as an application fee.
    """
    billing_cycle_anchor: NotRequired[int]
    """
    A future timestamp for the subscription to start a new billing period.
    """
    description: NotRequired[str]
    """
    The subscription's description, meant to be displayable to the customer.
    """
    invoice_settings: NotRequired["SessionCreateParamsSubscriptionDataInvoiceSettings"]
    """
    All invoices for this subscription inherit these settings.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    on_behalf_of: NotRequired[str]
    """
    The connected account for which the subscription's payments are intended.
    """
    proration_behavior: NotRequired[Literal["create_prorations", "none"]]
    """
    Determines how to handle prorations when the subscription items change.
    """
    transfer_data: NotRequired["SessionCreateParamsSubscriptionDataTransferData"]
    """
    Parameters used to automatically create a Transfer for each of the subscription's invoices.
    """
    trial_end: NotRequired[int]
    """
    The timestamp at which the trial period ends.
    """
    trial_period_days: NotRequired[int]
    """
    The number of days the trial period lasts.
    """
    trial_settings: NotRequired["SessionCreateParamsSubscriptionDataTrialSettings"]
    """
    Settings related to subscription trials.
    """


class SessionCreateParamsSubscriptionDataInvoiceSettings(TypedDict):
    issuer: NotRequired["SessionCreateParamsSubscriptionDataInvoiceSettingsIssuer"]
    """
    The connected account that issues invoices for this subscription.
    """


class SessionCreateParamsSubscriptionDataInvoiceSettingsIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class SessionCreateParamsSubscriptionDataTransferData(TypedDict):
    amount_percent: NotRequired[float]
    """
    A non-negative decimal between 0 and 100 representing the percentage of the invoice subtotal to transfer.
    """
    destination: str
    """
    The account where funds from the subscription's invoices are transferred to.
    """


class SessionCreateParamsSubscriptionDataTrialSettings(TypedDict):
    end_behavior: "SessionCreateParamsSubscriptionDataTrialSettingsEndBehavior"
    """
    Defines how the subscription behaves when the trial ends.
    """


class SessionCreateParamsSubscriptionDataTrialSettingsEndBehavior(TypedDict):
    missing_payment_method: Literal["cancel", "create_invoice", "pause"]
    """
    Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.
    """


class SessionCreateParamsTaxIdCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect a tax ID.
    """
    required: NotRequired[Literal["if_supported", "never"]]
    """
    Indicates whether a tax ID is required on the payment page.
    """


class SessionCreateParamsWalletOptions(TypedDict):
    link: NotRequired["SessionCreateParamsWalletOptionsLink"]
    """
    Configuration for Link, retained for API parity.
    """


class SessionCreateParamsWalletOptionsLink(TypedDict):
    display: NotRequired[Literal["auto", "never"]]
    """
    Describes whether Checkout should display Link. Defaults to `auto`.
    """
