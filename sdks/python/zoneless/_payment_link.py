# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._line_item import LineItem


class PaymentLink(ZonelessObject):
    """
    Stripe-compatible Payment Link object for Zoneless. A shareable URL that customers can use to pay, creating a Checkout Session when visited.
    """
    OBJECT_NAME: ClassVar[Literal["payment_link"]] = "payment_link"
    class AfterCompletion(ZonelessObject):
        class HostedConfirmation(ZonelessObject):
            custom_message: Optional[str]
            """
            Custom message shown on the confirmation page.
            """

        class Redirect(ZonelessObject):
            url: str
            """
            URL to send the customer to after the purchase completes.
            """

        hosted_confirmation: Optional[HostedConfirmation]
        """
        Configuration when type=hosted_confirmation.
        """
        redirect: Optional[Redirect]
        """
        Configuration when type=redirect.
        """
        type: Literal["hosted_confirmation", "redirect"]
        """
        The specified behavior after the purchase is complete.
        """
        _inner_class_types = {"hosted_confirmation": HostedConfirmation, "redirect": Redirect}

    class AutomaticTax(ZonelessObject):
        class Liability(ZonelessObject):
            account: Optional[str]
            """
            The connected account being referenced when type is account.
            """
            type: Literal["account", "self"]
            """
            Type of the account referenced.
            """

        enabled: bool
        """
        If true, tax will be calculated automatically using the customer's location.
        """
        liability: Optional[Liability]
        """
        The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account.
        """
        _inner_class_types = {"liability": Liability}

    class ConsentCollection(ZonelessObject):
        class PaymentMethodReuseAgreement(ZonelessObject):
            position: Literal["auto", "hidden"]
            """
            Determines the position and visibility of the payment method reuse agreement in the UI.
            """

        payment_method_reuse_agreement: Optional[PaymentMethodReuseAgreement]
        """
        Settings related to the payment method reuse text shown in the Checkout UI.
        """
        promotions: Optional[Literal["none", "auto"]]
        """
        If set to auto, enables the collection of customer consent for promotional communications.
        """
        terms_of_service: Optional[Literal["none", "required"]]
        """
        If set to required, it requires customers to accept the terms of service before being able to pay.
        """
        _inner_class_types = {"payment_method_reuse_agreement": PaymentMethodReuseAgreement}

    class CustomField(ZonelessObject):
        class Dropdown(ZonelessObject):
            class Option(ZonelessObject):
                label: str
                """
                The label for the option, displayed to the customer. Up to 100 characters.
                """
                value: str
                """
                The value for this option, not displayed to the customer. Must be unique, alphanumeric, and up to 100 characters.
                """

            default_value: Optional[str]
            """
            The value that pre-fills on the payment page.
            """
            options: List[Option]
            """
            The options available for the customer to select. Up to 200 options allowed.
            """
            _inner_class_types = {"options": Option}

        class Label(ZonelessObject):
            custom: Optional[str]
            """
            Custom text for the label, displayed to the customer. Up to 50 characters.
            """
            type: Literal["custom"]
            """
            The type of the label.
            """

        class Numeric(ZonelessObject):
            default_value: Optional[str]
            """
            The value that pre-fills the field on the payment page.
            """
            maximum_length: Optional[float]
            """
            The maximum character length constraint for the customer's input.
            """
            minimum_length: Optional[float]
            """
            The minimum character length requirement for the customer's input.
            """

        class Text(ZonelessObject):
            default_value: Optional[str]
            """
            The value that pre-fills the field on the payment page.
            """
            maximum_length: Optional[float]
            """
            The maximum character length constraint for the customer's input.
            """
            minimum_length: Optional[float]
            """
            The minimum character length requirement for the customer's input.
            """

        dropdown: Optional[Dropdown]
        """
        Configuration for type=dropdown fields.
        """
        key: str
        """
        String of your choice that your integration can use to reconcile this field. Must be unique, alphanumeric, and up to 200 characters.
        """
        label: Label
        """
        The label for the field, displayed to the customer.
        """
        numeric: Optional[Numeric]
        """
        Configuration for type=numeric fields.
        """
        optional: bool
        """
        Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.
        """
        text: Optional[Text]
        """
        Configuration for type=text fields.
        """
        type: Literal["dropdown", "numeric", "text"]
        """
        The type of the field.
        """
        _inner_class_types = {"dropdown": Dropdown, "label": Label, "numeric": Numeric, "text": Text}

    class CustomText(ZonelessObject):
        class AfterSubmit(ZonelessObject):
            message: str
            """
            Text to display.
            """

        class ShippingAddress(ZonelessObject):
            message: str
            """
            Text to display.
            """

        class Submit(ZonelessObject):
            message: str
            """
            Text to display.
            """

        class TermsOfServiceAcceptance(ZonelessObject):
            message: str
            """
            Text to display.
            """

        after_submit: Optional[AfterSubmit]
        """
        Custom text that should be displayed after the payment confirmation button.
        """
        shipping_address: Optional[ShippingAddress]
        """
        Custom text that should be displayed alongside shipping address collection.
        """
        submit: Optional[Submit]
        """
        Custom text that should be displayed alongside the payment confirmation button.
        """
        terms_of_service_acceptance: Optional[TermsOfServiceAcceptance]
        """
        Custom text that should be displayed in place of the default terms of service agreement text.
        """
        _inner_class_types = {"after_submit": AfterSubmit, "shipping_address": ShippingAddress, "submit": Submit, "terms_of_service_acceptance": TermsOfServiceAcceptance}

    class InvoiceCreation(ZonelessObject):
        class InvoiceData(ZonelessObject):
            class CustomField(ZonelessObject):
                name: str
                """
                The name of the custom field.
                """
                value: str
                """
                The value of the custom field.
                """

            class Issuer(ZonelessObject):
                account: Optional[str]
                """
                The connected account being referenced when type is account.
                """
                type: Literal["account", "self"]
                """
                Type of the account referenced.
                """

            class RenderingOptions(ZonelessObject):
                amount_tax_display: Optional[str]
                """
                How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
                """
                template: Optional[str]
                """
                ID of the invoice rendering template to be used for the generated invoice.
                """

            account_tax_ids: Optional[List[str]]
            """
            The account tax IDs associated with the invoice.
            """
            custom_fields: Optional[List[CustomField]]
            """
            A list of up to 4 custom fields to be displayed on the invoice.
            """
            description: Optional[str]
            """
            An arbitrary string attached to the object. Often useful for displaying to users.
            """
            footer: Optional[str]
            """
            Footer to be displayed on the invoice.
            """
            issuer: Optional[Issuer]
            """
            The connected account that issues the invoice.
            """
            metadata: Optional[Dict[str, str]]
            """
            Set of key-value pairs that you can attach to an object.
            """
            rendering_options: Optional[RenderingOptions]
            """
            Options for invoice PDF rendering.
            """
            _inner_class_types = {"custom_fields": CustomField, "issuer": Issuer, "rendering_options": RenderingOptions}

        enabled: bool
        """
        Enable creating an invoice on successful payment.
        """
        invoice_data: Optional[InvoiceData]
        """
        Configuration for the invoice. Default invoice values will be used if unspecified.
        """
        _inner_class_types = {"invoice_data": InvoiceData}

    class ManagedPayments(ZonelessObject):
        enabled: bool
        """
        Indicates whether Managed Payments is enabled for this transaction.
        """

    class NameCollection(ZonelessObject):
        class Business(ZonelessObject):
            enabled: bool
            """
            Indicates whether business name collection is enabled for the payment link.
            """
            optional: bool
            """
            Whether the customer is required to complete the field before checking out. Defaults to false.
            """

        class Individual(ZonelessObject):
            enabled: bool
            """
            Indicates whether individual name collection is enabled for the payment link.
            """
            optional: bool
            """
            Whether the customer is required to complete the field before checking out. Defaults to false.
            """

        business: Optional[Business]
        """
        The settings applied for collecting a business's name.
        """
        individual: Optional[Individual]
        """
        The settings applied for collecting an individual's name.
        """
        _inner_class_types = {"business": Business, "individual": Individual}

    class PaymentIntentData(ZonelessObject):
        capture_method: Optional[Literal["manual", "automatic", "automatic_async"]]
        """
        Indicates when the funds will be captured from the customer's account.
        """
        description: Optional[str]
        """
        An arbitrary string attached to the object. Often useful for displaying to users.
        """
        metadata: Dict[str, str]
        """
        Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.
        """
        setup_future_usage: Optional[Literal["off_session", "on_session"]]
        """
        Indicates that you intend to make future payments with the payment method collected during checkout.
        """
        statement_descriptor: Optional[str]
        """
        For a non-card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge.
        """
        statement_descriptor_suffix: Optional[str]
        """
        For a card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge.
        """
        transfer_group: Optional[str]
        """
        A string that identifies the resulting payment as part of a group.
        """

    class PaymentMethodOptions(ZonelessObject):
        class Card(ZonelessObject):
            class Restrictions(ZonelessObject):
                brands_blocked: List[Literal["american_express", "discover_global_network", "mastercard", "visa"]]
                """
                The card brands to block.
                """

            restrictions: Optional[Restrictions]
            """
            Restrictions to apply to the card payment method.
            """
            _inner_class_types = {"restrictions": Restrictions}

        card: Optional[Card]
        """
        Configuration for card payment methods.
        """
        _inner_class_types = {"card": Card}

    class PhoneNumberCollection(ZonelessObject):
        enabled: bool
        """
        If true, a phone number will be collected during checkout.
        """

    class Restrictions(ZonelessObject):
        class CompletedSessions(ZonelessObject):
            count: float
            """
            The current number of checkout sessions that have been completed on the payment link which count towards the completed_sessions restriction to be met.
            """
            limit: float
            """
            The maximum number of checkout sessions that can be completed for the completed_sessions restriction to be met.
            """

        completed_sessions: CompletedSessions
        """
        Configuration for the completed_sessions restriction type.
        """
        _inner_class_types = {"completed_sessions": CompletedSessions}

    class ShippingAddressCollection(ZonelessObject):
        allowed_countries: List[str]
        """
        An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations.
        
        Stripe defines ~240 supported country codes here; kept as a plain string array for maintainability.
        """

    class ShippingOption(ZonelessObject):
        shipping_amount: float
        """
        A non-negative integer in cents representing how much to charge.
        """
        shipping_rate: str
        """
        The ID of the Shipping Rate to use for this shipping option.
        """

    class SubscriptionData(ZonelessObject):
        class InvoiceSettings(ZonelessObject):
            class Issuer(ZonelessObject):
                account: Optional[str]
                """
                The connected account being referenced when type is account.
                """
                type: Literal["account", "self"]
                """
                Type of the account referenced.
                """

            issuer: Issuer
            """
            The connected account that issues the invoice.
            """
            _inner_class_types = {"issuer": Issuer}

        class TrialSettings(ZonelessObject):
            class EndBehavior(ZonelessObject):
                missing_payment_method: Literal["cancel", "create_invoice", "pause"]
                """
                Indicates how the subscription should change when the trial ends if the user did not provide a payment method.
                """

            end_behavior: EndBehavior
            """
            Defines how the subscription should behave when the user's free trial ends.
            """
            _inner_class_types = {"end_behavior": EndBehavior}

        description: Optional[str]
        """
        The subscription's description, meant to be displayable to the customer.
        """
        invoice_settings: InvoiceSettings
        """
        All invoices will be billed using the specified settings.
        """
        metadata: Dict[str, str]
        """
        Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.
        """
        trial_period_days: Optional[float]
        """
        Integer representing the number of trial period days before the customer is charged for the first time.
        """
        trial_settings: Optional[TrialSettings]
        """
        Settings related to subscription trials.
        """
        _inner_class_types = {"invoice_settings": InvoiceSettings, "trial_settings": TrialSettings}

    class TaxIdCollection(ZonelessObject):
        enabled: bool
        """
        Indicates whether tax ID collection is enabled for the session.
        """

    class TransferData(ZonelessObject):
        amount: Optional[float]
        """
        The amount in the smallest currency unit that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
        """
        destination: str
        """
        The connected account receiving the transfer.
        """

    id: str
    """
    Unique identifier for the object.
    """
    object: Literal["payment_link"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    active: bool
    """
    Whether the payment link's url is active. If false, customers visiting the URL will be shown a page saying that the link has been deactivated.
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    
    Not documented on Stripe's Payment Link object; stored for list pagination.
    """
    after_completion: AfterCompletion
    """
    Behavior after the purchase is complete.
    """
    allow_promotion_codes: bool
    """
    Whether user redeemable promotion codes are enabled.
    """
    application: Optional[str]
    """
    The ID of the Connect application that created the Payment Link.
    """
    application_fee_amount: Optional[float]
    """
    The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account.
    """
    application_fee_percent: Optional[float]
    """
    This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account.
    """
    automatic_tax: AutomaticTax
    """
    Configuration details for automatic tax collection.
    """
    billing_address_collection: Literal["auto", "required"]
    """
    Configuration for collecting the customer's billing address. Defaults to auto.
    """
    consent_collection: Optional[ConsentCollection]
    """
    When set, provides configuration to gather active consent from customers.
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    custom_fields: List[CustomField]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported. Reuses the Checkout Session custom field shape; collected `value` fields are null on Payment Links.
    """
    custom_text: CustomText
    """
    Display additional text for your customers using custom text.
    """
    customer_creation: Literal["always", "if_required"]
    """
    Configuration for Customer creation during checkout.
    """
    inactive_message: Optional[str]
    """
    The custom message to be displayed to a customer when a payment link is no longer active.
    """
    invoice_creation: Optional[InvoiceCreation]
    """
    Configuration for creating invoice for payment mode payment links.
    """
    line_items: Optional[ListObject["LineItem"]]
    """
    The line items representing what is being sold.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    managed_payments: Optional[ManagedPayments]
    """
    Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    name_collection: Optional[NameCollection]
    """
    Details on the state of name collection for the payment link.
    """
    on_behalf_of: Optional[str]
    """
    The account on behalf of which to charge.
    """
    optional_items: Optional[List[Dict[str, object]]]
    """
    The optional items presented to the customer at checkout.
    
    Stripe does not publicly document the nested shape of this field.
    """
    payment_intent_data: Optional[PaymentIntentData]
    """
    Indicates the parameters to be passed to PaymentIntent creation during checkout.
    """
    payment_method_collection: Literal["always", "if_required"]
    """
    Configuration for collecting a payment method during checkout. Defaults to always.
    """
    payment_method_options: Optional[PaymentMethodOptions]
    """
    Payment-method-specific configuration.
    
    Stripe defines many per-payment-method-type option bags here that are specific to fiat payment rails. Zoneless only accepts USDC wallet payments; the documented `card` restrictions shape is retained for API parity.
    """
    payment_method_types: Optional[List[str]]
    """
    The list of payment method types that customers can use. When null, relevant payment methods enabled in payment method settings are shown dynamically.
    """
    phone_number_collection: PhoneNumberCollection
    """
    Controls phone number collection settings during checkout.
    """
    restrictions: Optional[Restrictions]
    """
    Settings that restrict the usage of a payment link.
    """
    shipping_address_collection: Optional[ShippingAddressCollection]
    """
    Configuration for collecting the customer's shipping address.
    """
    shipping_options: List[ShippingOption]
    """
    The shipping rate options applied to the session.
    """
    submit_type: Literal["auto", "book", "donate", "pay", "subscribe"]
    """
    Indicates the type of transaction being performed which customizes relevant text on the page, such as the submit button.
    """
    subscription_data: Optional[SubscriptionData]
    """
    When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use subscription_data.
    """
    tax_id_collection: TaxIdCollection
    """
    Details on the state of tax ID collection for the payment link.
    """
    transfer_data: Optional[TransferData]
    """
    The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.
    """
    url: str
    """
    The public URL that can be shared with customers.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    url_slug: str
    """
    Opaque slug used in the public payment link URL (`/b/{url_slug}`). Distinct from `id` so shareable links do not expose the API object id.
    """
    _inner_class_types = {"after_completion": AfterCompletion, "automatic_tax": AutomaticTax, "consent_collection": ConsentCollection, "custom_fields": CustomField, "custom_text": CustomText, "invoice_creation": InvoiceCreation, "managed_payments": ManagedPayments, "name_collection": NameCollection, "payment_intent_data": PaymentIntentData, "payment_method_options": PaymentMethodOptions, "phone_number_collection": PhoneNumberCollection, "restrictions": Restrictions, "shipping_address_collection": ShippingAddressCollection, "shipping_options": ShippingOption, "subscription_data": SubscriptionData, "tax_id_collection": TaxIdCollection, "transfer_data": TransferData}
