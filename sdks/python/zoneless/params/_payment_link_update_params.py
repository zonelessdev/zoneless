# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class PaymentLinkUpdateParams(TypedDict):
    active: NotRequired[bool]
    """
    Whether the payment link's `url` is active. If `false`, customers visiting the URL see a page saying that the link has been deactivated.
    """
    after_completion: NotRequired["PaymentLinkUpdateParamsAfterCompletion"]
    """
    Behavior after the purchase is complete.
    """
    allow_promotion_codes: NotRequired[bool]
    """
    Enables user redeemable promotion codes.
    
    The page takes codes when the link is for a one-time payment.
    """
    automatic_tax: NotRequired["PaymentLinkUpdateParamsAutomaticTax"]
    """
    Configuration for automatic tax collection.
    """
    billing_address_collection: NotRequired[Literal["auto", "required"]]
    """
    Configuration for collecting the customer's billing address. Defaults to `auto`.
    """
    custom_fields: NotRequired[List["PaymentLinkUpdateParamsCustomField"]]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported.
    """
    custom_text: NotRequired["PaymentLinkUpdateParamsCustomText"]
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
    invoice_creation: NotRequired["PaymentLinkUpdateParamsInvoiceCreation"]
    """
    Generate a post-purchase Invoice for one-time payments.
    """
    line_items: NotRequired[List["PaymentLinkUpdateParamsLineItem"]]
    """
    The line items representing what is being sold. To update an existing line item, specify its `id` along with the fields to change. New line items cannot be added via update. Up to 20 line items are supported.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    name_collection: NotRequired["PaymentLinkUpdateParamsNameCollection"]
    """
    Controls settings applied for collecting the customer's name.
    """
    optional_items: NotRequired[List["PaymentLinkUpdateParamsOptionalItem"]]
    """
    A list of optional items the customer can add to their order at checkout. Maximum of 10 optional items, and a maximum of 20 combined line items and optional items.
    """
    payment_intent_data: NotRequired["PaymentLinkUpdateParamsPaymentIntentData"]
    """
    A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.
    """
    payment_method_collection: NotRequired[Literal["always", "if_required"]]
    """
    Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout does not collect a payment method when the total due is 0. Can only be set in subscription mode. Defaults to `always`.
    """
    payment_method_options: NotRequired["PaymentLinkUpdateParamsPaymentMethodOptions"]
    """
    Payment-method-specific configuration.
    """
    payment_method_types: NotRequired[List[Literal["crypto"]]]
    """
    The list of payment method types that customers can use. Defaults to your payment method settings when omitted.
    """
    phone_number_collection: NotRequired["PaymentLinkUpdateParamsPhoneNumberCollection"]
    """
    Controls phone number collection settings during checkout.
    """
    restrictions: NotRequired["PaymentLinkUpdateParamsRestrictions"]
    """
    Settings that restrict the usage of a payment link.
    """
    shipping_address_collection: NotRequired["PaymentLinkUpdateParamsShippingAddressCollection"]
    """
    Configuration for collecting the customer's shipping address.
    """
    submit_type: NotRequired[Literal["auto", "book", "donate", "pay", "subscribe"]]
    """
    Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button.
    """
    subscription_data: NotRequired["PaymentLinkUpdateParamsSubscriptionData"]
    """
    When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use `subscription_data`.
    """
    tax_id_collection: NotRequired["PaymentLinkUpdateParamsTaxIdCollection"]
    """
    Controls tax ID collection during checkout.
    """


class PaymentLinkUpdateParamsAfterCompletion(TypedDict):
    hosted_confirmation: NotRequired["PaymentLinkUpdateParamsAfterCompletionHostedConfirmation"]
    """
    Configuration when `type=hosted_confirmation`.
    """
    redirect: NotRequired["PaymentLinkUpdateParamsAfterCompletionRedirect"]
    """
    Configuration when `type=redirect`.
    """
    type: Literal["hosted_confirmation", "redirect"]
    """
    The behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.
    """


class PaymentLinkUpdateParamsAfterCompletionHostedConfirmation(TypedDict):
    custom_message: NotRequired[str]
    """
    A custom message to display to the customer after the purchase is complete. Up to 500 characters.
    """


class PaymentLinkUpdateParamsAfterCompletionRedirect(TypedDict):
    url: str
    """
    The URL the customer is redirected to after the purchase is complete.
    """


class PaymentLinkUpdateParamsAutomaticTax(TypedDict):
    enabled: bool
    """
    Whether tax is computed automatically.
    """
    liability: NotRequired["PaymentLinkUpdateParamsAutomaticTaxLiability"]
    """
    The account that's liable for tax.
    """


class PaymentLinkUpdateParamsAutomaticTaxLiability(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkUpdateParamsCustomField(TypedDict):
    dropdown: NotRequired["PaymentLinkUpdateParamsCustomFieldDropdown"]
    """
    Configuration for `type=dropdown` fields.
    """
    key: str
    """
    String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.
    """
    label: "PaymentLinkUpdateParamsCustomFieldLabel"
    """
    The label for the field, displayed to the customer.
    """
    numeric: NotRequired["PaymentLinkUpdateParamsCustomFieldNumeric"]
    """
    Configuration for `type=numeric` fields.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can complete the Checkout Session without filling in this field. Defaults to `false`.
    """
    text: NotRequired["PaymentLinkUpdateParamsCustomFieldText"]
    """
    Configuration for `type=text` fields.
    """
    type: Literal["dropdown", "numeric", "text"]
    """
    The type of the field. One of `dropdown`, `numeric`, or `text`.
    """


class PaymentLinkUpdateParamsCustomFieldDropdown(TypedDict):
    default_value: NotRequired[str]
    """
    The value that prefills the field on the payment page. Must match a `value` in the `options` array.
    """
    options: List["PaymentLinkUpdateParamsCustomFieldDropdownOption"]
    """
    The options available for the customer to select. Up to 200 options.
    """


class PaymentLinkUpdateParamsCustomFieldDropdownOption(TypedDict):
    label: str
    """
    The label for the option, displayed to the customer. Up to 100 characters.
    """
    value: str
    """
    The value for this option, not displayed to the customer. Up to 100 characters.
    """


class PaymentLinkUpdateParamsCustomFieldLabel(TypedDict):
    custom: str
    """
    Custom text for the label, displayed to the customer. Up to 50 characters.
    """
    type: Literal["custom"]
    """
    The type of the label. Only `custom` is supported.
    """


class PaymentLinkUpdateParamsCustomFieldNumeric(TypedDict):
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


class PaymentLinkUpdateParamsCustomFieldText(TypedDict):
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


class PaymentLinkUpdateParamsCustomText(TypedDict):
    after_submit: NotRequired["PaymentLinkUpdateParamsCustomTextAfterSubmit"]
    """
    Custom text displayed after the payment confirmation button.
    """
    shipping_address: NotRequired["PaymentLinkUpdateParamsCustomTextShippingAddress"]
    """
    Custom text displayed alongside shipping address collection.
    """
    submit: NotRequired["PaymentLinkUpdateParamsCustomTextSubmit"]
    """
    Custom text displayed alongside the payment confirmation button.
    """
    terms_of_service_acceptance: NotRequired["PaymentLinkUpdateParamsCustomTextTermsOfServiceAcceptance"]
    """
    Custom text displayed in place of the default terms of service agreement text.
    """


class PaymentLinkUpdateParamsCustomTextAfterSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkUpdateParamsCustomTextShippingAddress(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkUpdateParamsCustomTextSubmit(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkUpdateParamsCustomTextTermsOfServiceAcceptance(TypedDict):
    message: str
    """
    Text to display, up to 1200 characters.
    """


class PaymentLinkUpdateParamsInvoiceCreation(TypedDict):
    enabled: bool
    """
    Set to `true` to enable invoice creation.
    """
    invoice_data: NotRequired["PaymentLinkUpdateParamsInvoiceCreationInvoiceData"]
    """
    Parameters passed when creating invoices for this Session.
    """


class PaymentLinkUpdateParamsInvoiceCreationInvoiceData(TypedDict):
    account_tax_ids: NotRequired[List[str]]
    """
    The account tax IDs associated with the invoice.
    """
    custom_fields: NotRequired[List["PaymentLinkUpdateParamsInvoiceCreationInvoiceDataCustomField"]]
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
    issuer: NotRequired["PaymentLinkUpdateParamsInvoiceCreationInvoiceDataIssuer"]
    """
    The connected account that issues the invoice.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    rendering_options: NotRequired["PaymentLinkUpdateParamsInvoiceCreationInvoiceDataRenderingOptions"]
    """
    Options for invoice PDF rendering.
    """


class PaymentLinkUpdateParamsInvoiceCreationInvoiceDataCustomField(TypedDict):
    name: str
    """
    The name of the custom field. Maximum length is 40 characters.
    """
    value: str
    """
    The value of the custom field. Maximum length is 140 characters.
    """


class PaymentLinkUpdateParamsInvoiceCreationInvoiceDataIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkUpdateParamsInvoiceCreationInvoiceDataRenderingOptions(TypedDict):
    amount_tax_display: NotRequired[Literal["exclude_tax", "include_inclusive_tax"]]
    """
    How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
    """
    template: NotRequired[str]
    """
    ID of the invoice rendering template to use for this invoice.
    """


class PaymentLinkUpdateParamsLineItem(TypedDict):
    adjustable_quantity: NotRequired["PaymentLinkUpdateParamsLineItemAdjustableQuantity"]
    """
    When set, provides configuration for this item's quantity to be adjusted by the customer during checkout.
    """
    id: str
    """
    The ID of an existing line item on the payment link.
    """
    quantity: NotRequired[int]
    """
    The quantity of the line item being purchased.
    """


class PaymentLinkUpdateParamsLineItemAdjustableQuantity(TypedDict):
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


class PaymentLinkUpdateParamsNameCollection(TypedDict):
    business: NotRequired["PaymentLinkUpdateParamsNameCollectionBusiness"]
    """
    Settings for collecting a business's name.
    """
    individual: NotRequired["PaymentLinkUpdateParamsNameCollectionIndividual"]
    """
    Settings for collecting an individual's name.
    """


class PaymentLinkUpdateParamsNameCollectionBusiness(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class PaymentLinkUpdateParamsNameCollectionIndividual(TypedDict):
    enabled: bool
    """
    Set to `true` to collect this name.
    """
    optional: NotRequired[bool]
    """
    Whether the customer can leave the field empty. Defaults to `false`.
    """


class PaymentLinkUpdateParamsOptionalItem(TypedDict):
    adjustable_quantity: NotRequired["PaymentLinkUpdateParamsOptionalItemAdjustableQuantity"]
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


class PaymentLinkUpdateParamsOptionalItemAdjustableQuantity(TypedDict):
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


class PaymentLinkUpdateParamsPaymentIntentData(TypedDict):
    description: NotRequired[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.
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


class PaymentLinkUpdateParamsPaymentMethodOptions(TypedDict):
    card: NotRequired["PaymentLinkUpdateParamsPaymentMethodOptionsCard"]
    """
    Configuration for `card` payment methods, retained for API parity.
    """
    crypto: NotRequired["PaymentLinkUpdateParamsPaymentMethodOptionsCrypto"]
    """
    Configuration applied to crypto (USDC wallet) payment attempts.
    """


class PaymentLinkUpdateParamsPaymentMethodOptionsCard(TypedDict):
    restrictions: NotRequired["PaymentLinkUpdateParamsPaymentMethodOptionsCardRestrictions"]
    """
    Restrictions to apply to the card payment method.
    """


class PaymentLinkUpdateParamsPaymentMethodOptionsCardRestrictions(TypedDict):
    brands_blocked: NotRequired[List[Literal["american_express", "discover_global_network", "mastercard", "visa"]]]
    """
    The card brands to block.
    """


class PaymentLinkUpdateParamsPaymentMethodOptionsCrypto(TypedDict):
    setup_future_usage: NotRequired[Literal["none"]]
    """
    Indicates that you intend to make future payments with this payment method. `none` uses it for a single payment.
    """


class PaymentLinkUpdateParamsPhoneNumberCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect the customer's phone number.
    """


class PaymentLinkUpdateParamsRestrictions(TypedDict):
    completed_sessions: "PaymentLinkUpdateParamsRestrictionsCompletedSessions"
    """
    Configuration for the `completed_sessions` restriction type.
    """


class PaymentLinkUpdateParamsRestrictionsCompletedSessions(TypedDict):
    limit: int
    """
    The maximum number of checkout sessions that can be completed for this restriction.
    """


class PaymentLinkUpdateParamsShippingAddressCollection(TypedDict):
    allowed_countries: List[str]
    """
    Two-letter country codes representing which countries Checkout should offer as shipping locations.
    """


class PaymentLinkUpdateParamsSubscriptionData(TypedDict):
    invoice_settings: NotRequired["PaymentLinkUpdateParamsSubscriptionDataInvoiceSettings"]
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
    trial_settings: NotRequired["PaymentLinkUpdateParamsSubscriptionDataTrialSettings"]
    """
    Settings related to subscription trials.
    """


class PaymentLinkUpdateParamsSubscriptionDataInvoiceSettings(TypedDict):
    issuer: NotRequired["PaymentLinkUpdateParamsSubscriptionDataInvoiceSettingsIssuer"]
    """
    The connected account that issues the invoice.
    """


class PaymentLinkUpdateParamsSubscriptionDataInvoiceSettingsIssuer(TypedDict):
    account: NotRequired[str]
    """
    The connected account being referenced when `type` is `account`.
    """
    type: Literal["account", "self"]
    """
    Type of the account referenced.
    """


class PaymentLinkUpdateParamsSubscriptionDataTrialSettings(TypedDict):
    end_behavior: "PaymentLinkUpdateParamsSubscriptionDataTrialSettingsEndBehavior"
    """
    Defines how the subscription behaves when the trial ends.
    """


class PaymentLinkUpdateParamsSubscriptionDataTrialSettingsEndBehavior(TypedDict):
    missing_payment_method: Literal["cancel", "create_invoice", "pause"]
    """
    Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.
    """


class PaymentLinkUpdateParamsTaxIdCollection(TypedDict):
    enabled: bool
    """
    Set to `true` to collect a tax ID.
    """
    required: NotRequired[Literal["if_supported", "never"]]
    """
    Indicates whether a tax ID is required on the payment page.
    """
