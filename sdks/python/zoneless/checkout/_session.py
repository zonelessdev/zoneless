# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._line_item import LineItem


class Session(ZonelessObject):
    """
    Stripe-compatible Checkout Session object for Zoneless. Represents a checkout session for a customer to purchase a product, paid for in USDC.
    """
    OBJECT_NAME: ClassVar[Literal["checkout.session"]] = "checkout.session"
    class AdaptivePricing(ZonelessObject):
        enabled: bool
        """
        If enabled, Adaptive Pricing is available on eligible sessions.
        """

    class AfterExpiration(ZonelessObject):
        class Recovery(ZonelessObject):
            allow_promotion_codes: bool
            """
            Enables user redeemable promotion codes on the recovered Checkout Sessions. Defaults to false.
            """
            enabled: bool
            """
            If true, a recovery url will be generated to recover this Checkout Session if it expires before a transaction is completed.
            """
            expires_at: Optional[float]
            """
            The timestamp at which the recovery URL will expire.
            """
            url: Optional[str]
            """
            URL that creates a new Checkout Session when clicked that is a copy of this expired Checkout Session.
            """

        recovery: Optional[Recovery]
        """
        When set, configuration used to recover the Checkout Session on expiry.
        """
        _inner_class_types = {"recovery": Recovery}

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
        Indicates whether automatic tax is enabled for the session.
        """
        liability: Optional[Liability]
        """
        The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account.
        """
        provider: Optional[str]
        """
        The tax provider powering automatic tax.
        """
        status: Optional[Literal["failed", "complete", "requires_location_inputs"]]
        """
        The status of the most recent automated tax calculation for this session.
        """
        _inner_class_types = {"liability": Liability}

    class BrandingSettings(ZonelessObject):
        class Icon(ZonelessObject):
            file: Optional[str]
            """
            The ID of a File upload representing the icon. Required if type is file and disallowed otherwise.
            """
            type: Literal["file", "url"]
            """
            The type of image for the icon.
            """
            url: Optional[str]
            """
            The URL of the image. Present when type is url.
            """

        class Logo(ZonelessObject):
            file: Optional[str]
            """
            The ID of a File upload representing the logo. Required if type is file and disallowed otherwise.
            """
            type: Literal["file", "url"]
            """
            The type of image for the logo.
            """
            url: Optional[str]
            """
            The URL of the image. Present when type is url.
            """

        background_color: str
        """
        A hex color value starting with # representing the background color for the Checkout Session.
        """
        border_style: Literal["pill", "rectangular", "rounded"]
        """
        The border style for the Checkout Session.
        """
        button_color: str
        """
        A hex color value starting with # representing the button color for the Checkout Session.
        """
        display_name: str
        """
        The display name shown on the Checkout Session.
        """
        font_family: str
        """
        The font family for the Checkout Session.
        """
        icon: Optional[Icon]
        """
        The icon for the Checkout Session. You cannot set both logo and icon.
        """
        logo: Optional[Logo]
        """
        The logo for the Checkout Session. You cannot set both logo and icon.
        """
        _inner_class_types = {"icon": Icon, "logo": Logo}

    class CollectedInformation(ZonelessObject):
        class ShippingDetails(ZonelessObject):
            class Address(ZonelessObject):
                city: Optional[str]
                """
                City, district, suburb, town, or village.
                """
                country: Optional[str]
                """
                Two-letter country code (ISO 3166-1 alpha-2).
                """
                line1: Optional[str]
                """
                Address line 1, such as the street, PO Box, or company name.
                """
                line2: Optional[str]
                """
                Address line 2, such as the apartment, suite, unit, or building.
                """
                postal_code: Optional[str]
                """
                ZIP or postal code.
                """
                state: Optional[str]
                """
                State, county, province, or region (ISO 3166-2).
                """

            address: Address
            """
            Customer address.
            """
            name: str
            """
            Customer name.
            """
            _inner_class_types = {"address": Address}

        business_name: Optional[str]
        """
        Customer's business name for this Checkout Session.
        """
        individual_name: Optional[str]
        """
        Customer's individual name for this Checkout Session.
        """
        shipping_details: Optional[ShippingDetails]
        """
        Shipping information for this Checkout Session.
        """
        _inner_class_types = {"shipping_details": ShippingDetails}

    class Consent(ZonelessObject):
        promotions: Optional[Literal["opt_in", "opt_out"]]
        """
        If opt_in, the customer consents to receiving promotional communications from the merchant about this Checkout Session.
        """
        terms_of_service: Optional[Literal["accepted"]]
        """
        If accepted, the customer in this Checkout Session has agreed to the merchant's terms of service.
        """

    class ConsentCollection(ZonelessObject):
        class PaymentMethodReuseAgreement(ZonelessObject):
            position: Literal["auto", "hidden"]
            """
            Determines the position and visibility of the payment method reuse agreement in the UI.
            """

        payment_method_reuse_agreement: Optional[PaymentMethodReuseAgreement]
        """
        If set to hidden, it will hide legal text related to the reuse of a payment method.
        """
        promotions: Optional[Literal["none", "auto"]]
        """
        If set to auto, enables the collection of customer consent for promotional communications. Only available to US merchants and US customers.
        """
        terms_of_service: Optional[Literal["none", "required"]]
        """
        If set to required, it requires customers to accept the terms of service before being able to pay.
        """
        _inner_class_types = {"payment_method_reuse_agreement": PaymentMethodReuseAgreement}

    class CurrencyConversion(ZonelessObject):
        amount_subtotal: float
        """
        Total of all items in source currency before discounts or taxes are applied.
        """
        amount_total: float
        """
        Total of all items in source currency after discounts and taxes are applied.
        """
        fx_rate: str
        """
        Exchange rate used to convert source currency amounts to customer currency amounts.
        """
        source_currency: str
        """
        Creation currency of the CheckoutSession before localization.
        """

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
            value: Optional[str]
            """
            The option selected by the customer. This will be the value for the option.
            """
            _inner_class_types = {"options": Option}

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
            value: Optional[str]
            """
            The value entered by the customer, containing only digits.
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
            value: Optional[str]
            """
            The value entered by the customer.
            """

        class Label(ZonelessObject):
            custom: Optional[str]
            """
            Custom text for the label, displayed to the customer. Up to 50 characters.
            """
            type: Literal["custom"]
            """
            The type of the label.
            """

        dropdown: Optional[Dropdown]
        """
        Configuration for type=dropdown fields, including the option selected by the customer.
        """
        numeric: Optional[Numeric]
        """
        Configuration for type=numeric fields, including the value entered by the customer.
        """
        text: Optional[Text]
        """
        Configuration for type=text fields, including the value entered by the customer.
        """
        key: str
        """
        String of your choice that your integration can use to reconcile this field. Must be unique, alphanumeric, and up to 200 characters.
        """
        label: Label
        """
        The label for the field, displayed to the customer.
        """
        optional: bool
        """
        Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.
        """
        type: Literal["dropdown", "numeric", "text"]
        """
        The type of the field.
        """
        _inner_class_types = {"dropdown": Dropdown, "numeric": Numeric, "text": Text, "label": Label}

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

    class CustomerDetails(ZonelessObject):
        class Address(ZonelessObject):
            city: Optional[str]
            """
            City, district, suburb, town, or village.
            """
            country: Optional[str]
            """
            Two-letter country code (ISO 3166-1 alpha-2).
            """
            line1: Optional[str]
            """
            Address line 1, such as the street, PO Box, or company name.
            """
            line2: Optional[str]
            """
            Address line 2, such as the apartment, suite, unit, or building.
            """
            postal_code: Optional[str]
            """
            ZIP or postal code.
            """
            state: Optional[str]
            """
            State, county, province, or region (ISO 3166-2).
            """

        class TaxId(ZonelessObject):
            type: str
            """
            The type of the tax ID.
            """
            value: str
            """
            The value of the tax ID.
            """

        address: Optional[Address]
        """
        The customer's address after a completed Checkout Session.
        """
        business_name: Optional[str]
        """
        The customer's business name after a completed Checkout Session. The maximum length is 150 characters.
        """
        email: Optional[str]
        """
        The email associated with the Customer after a completed Checkout Session.
        """
        individual_name: Optional[str]
        """
        The customer's individual name after a completed Checkout Session. The maximum length is 150 characters.
        """
        name: Optional[str]
        """
        The customer's name after a completed Checkout Session.
        """
        phone: Optional[str]
        """
        The customer's phone number after a completed Checkout Session.
        """
        tax_exempt: Optional[Literal["none", "exempt", "reverse"]]
        """
        The customer's tax exempt status after a completed Checkout Session.
        """
        tax_ids: Optional[List[TaxId]]
        """
        The customer's tax IDs after a completed Checkout Session.
        
        Stripe supports 100+ country-specific tax ID types; kept as a plain string here for maintainability, matching the simplification already used for CustomerTaxId.type.
        """
        _inner_class_types = {"address": Address, "tax_ids": TaxId}

    class Discount(ZonelessObject):
        coupon: Optional[str]
        """
        Coupon attached to the Checkout Session.
        """
        promotion_code: Optional[str]
        """
        Promotion code attached to the Checkout Session.
        """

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
            Custom fields displayed on the invoice.
            """
            description: Optional[str]
            """
            An arbitrary string attached to the object. Often useful for displaying to users.
            """
            footer: Optional[str]
            """
            Footer displayed on the invoice.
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
        Indicates whether invoice creation is enabled for the Checkout Session.
        """
        invoice_data: InvoiceData
        """
        Parameters passed when creating invoices for payment-mode Checkout Sessions.
        """
        _inner_class_types = {"invoice_data": InvoiceData}

    class ManagedPayments(ZonelessObject):
        enabled: bool
        """
        Indicates whether Managed Payments is enabled for this session.
        """

    class NameCollection(ZonelessObject):
        class Business(ZonelessObject):
            enabled: bool
            """
            Indicates whether business name collection is enabled for the session.
            """
            optional: bool
            """
            Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.
            """

        class Individual(ZonelessObject):
            enabled: bool
            """
            Indicates whether individual name collection is enabled for the session.
            """
            optional: bool
            """
            Whether the customer is required to complete the field before completing the Checkout Session. Defaults to false.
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

    class PaymentMethodConfigurationDetails(ZonelessObject):
        id: str
        """
        ID of the payment method configuration used.
        """
        parent: Optional[str]
        """
        ID of the parent payment method configuration used.
        """

    class Permissions(ZonelessObject):
        update_shipping_details: Optional[Literal["client_only", "server_only"]]
        """
        Determines which entity is allowed to update the shipping details. Default is client_only.
        """

    class PhoneNumberCollection(ZonelessObject):
        enabled: bool
        """
        Indicates whether phone number collection is enabled for the session.
        """

    class PresentmentDetails(ZonelessObject):
        presentment_amount: float
        """
        Amount intended to be collected by this payment, denominated in presentment_currency.
        """
        presentment_currency: str
        """
        Currency presented to the customer during payment.
        """

    class SavedPaymentMethodOptions(ZonelessObject):
        allow_redisplay_filters: Optional[List[Literal["always", "unspecified", "limited"]]]
        """
        Uses the allow_redisplay value of each saved payment method to filter the set presented to a returning customer.
        """
        payment_method_remove: Optional[Literal["disabled", "enabled"]]
        """
        Enable customers to choose if they wish to remove their saved payment methods. Disabled by default.
        """
        payment_method_save: Optional[Literal["disabled", "enabled"]]
        """
        Enable customers to choose if they wish to save their payment method for future use. Disabled by default.
        """

    class ShippingAddressCollection(ZonelessObject):
        allowed_countries: List[str]
        """
        An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations.
        
        Stripe defines ~240 supported country codes here; kept as a plain string array for maintainability.
        """

    class ShippingCost(ZonelessObject):
        class Tax(ZonelessObject):
            amount: float
            """
            Amount of tax applied for this rate.
            """
            rate: ZonelessObject
            """
            The tax rate applied.
            """
            taxability_reason: Optional[Literal["customer_exempt", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated"]]
            """
            The reasoning behind this tax, for example, if the product is tax exempt.
            """
            taxable_amount: Optional[float]
            """
            The amount on which tax is calculated, in the smallest currency unit.
            """

        amount_subtotal: float
        """
        Total shipping cost before any discounts or taxes are applied.
        """
        amount_tax: float
        """
        Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.
        """
        amount_total: float
        """
        Total shipping cost after discounts and taxes are applied.
        """
        shipping_rate: Optional[str]
        """
        The ID of the ShippingRate for this order.
        """
        taxes: Optional[List[Tax]]
        """
        The taxes applied to the shipping rate.
        """
        _inner_class_types = {"taxes": Tax}

    class ShippingOption(ZonelessObject):
        shipping_amount: float
        """
        A non-negative integer in cents representing how much to charge.
        """
        shipping_rate: str
        """
        The shipping rate.
        """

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

    class TaxIdCollection(ZonelessObject):
        enabled: bool
        """
        Indicates whether tax ID collection is enabled for the session.
        """
        required: Literal["never", "if_supported"]
        """
        Indicates whether a tax ID is required on the payment page.
        """

    class TotalDetails(ZonelessObject):
        class Breakdown(ZonelessObject):
            class Discount(ZonelessObject):
                amount: float
                """
                The amount discounted.
                """
                discount: ZonelessObject
                """
                The discount applied.
                """

            class Tax(ZonelessObject):
                amount: float
                """
                Amount of tax applied for this rate.
                """
                rate: ZonelessObject
                """
                The tax rate applied.
                """

            discounts: List[Discount]
            """
            The aggregated discounts.
            """
            taxes: List[Tax]
            """
            The aggregated tax amounts by rate.
            """
            _inner_class_types = {"discounts": Discount, "taxes": Tax}

        amount_discount: float
        """
        This is the sum of all the discounts.
        """
        amount_shipping: Optional[float]
        """
        This is the sum of all the shipping amounts.
        """
        amount_tax: float
        """
        This is the sum of all the tax amounts.
        """
        breakdown: Optional[Breakdown]
        """
        Breakdown of individual tax and discount amounts that add up to the totals.
        """
        _inner_class_types = {"breakdown": Breakdown}

    class WalletOptions(ZonelessObject):
        class Link(ZonelessObject):
            display: Literal["auto", "never"]
            """
            Describes whether Checkout should display Link. Defaults to auto.
            """

        link: Optional[Link]
        """
        This hash contains the configurations that will be applied to the wallet of this type.
        """
        _inner_class_types = {"link": Link}

    class PaymentDetails(ZonelessObject):
        transaction_signature: Optional[str]
        """
        The Solana transaction signature of the payment. Null after prepare, before confirm.
        """
        payer_wallet: Optional[str]
        """
        The customer wallet that paid / subscribed.
        """

    class MerchantWallet(ZonelessObject):
        wallet_address: str
        """
        The merchant's receiving wallet address.
        """
        network: str
        """
        The network the wallet is on.
        """
        currency: str
        """
        The currency the wallet receives.
        """
        usdc_mint: str
        """
        The USDC mint address for the active network.
        """

    class Merchant(ZonelessObject):
        display_name: str
        """
        The merchant name shown on the hosted checkout page.
        """
        terms_url: Optional[str]
        """
        URL of the merchant's terms of service.
        """
        privacy_url: Optional[str]
        """
        URL of the merchant's privacy policy.
        """
        icon_url: Optional[str]
        """
        URL of the merchant's icon.
        """

    id: str
    """
    Unique identifier for the object.
    """
    object: Literal["checkout.session"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    adaptive_pricing: Optional[AdaptivePricing]
    """
    Settings for price localization with Adaptive Pricing.
    """
    after_expiration: Optional[AfterExpiration]
    """
    When set, provides configuration for actions to take if this Checkout Session expires.
    """
    allow_promotion_codes: Optional[bool]
    """
    Enables user redeemable promotion codes.
    """
    amount_subtotal: Optional[float]
    """
    Total of all items before discounts or taxes are applied.
    """
    amount_total: Optional[float]
    """
    Total of all items after discounts and taxes are applied.
    """
    automatic_tax: AutomaticTax
    """
    Details on the state of automatic tax for the session, including the status of the latest tax calculation.
    """
    billing_address_collection: Optional[Literal["auto", "required"]]
    """
    Describes whether Checkout should collect the customer's billing address. Defaults to auto.
    """
    branding_settings: Optional[BrandingSettings]
    """
    Details on the state of branding settings for the session.
    """
    cancel_url: Optional[str]
    """
    If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment.
    """
    client_reference_id: Optional[str]
    """
    A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.
    """
    client_secret: Optional[str]
    """
    The client secret of your Checkout Session. Applies to Checkout Sessions with ui_mode: embedded_page or ui_mode: elements.
    """
    collected_information: Optional[CollectedInformation]
    """
    Information about the customer collected within the Checkout Session.
    """
    consent: Optional[Consent]
    """
    Results of consent_collection for this session.
    """
    consent_collection: Optional[ConsentCollection]
    """
    When set, provides configuration for the Checkout Session to gather active consent from customers.
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Optional[str]
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    currency_conversion: Optional[CurrencyConversion]
    """
    Currency conversion details for Adaptive Pricing sessions created before 2025-03-31.
    """
    custom_fields: List[CustomField]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported.
    """
    custom_text: CustomText
    """
    Display additional text for your customers using custom text.
    """
    customer: Optional[str]
    """
    The ID of the customer for this Session. For Checkout Sessions in subscription mode or payment mode with customer_creation set to always, Checkout will create a new customer object unless an existing customer was provided when the Session was created.
    """
    customer_account: Optional[str]
    """
    The ID of the account for this Session.
    """
    customer_creation: Optional[Literal["always", "if_required"]]
    """
    Configure whether a Checkout Session creates a Customer when the Checkout Session completes.
    """
    customer_details: Optional[CustomerDetails]
    """
    The customer details including the customer's tax exempt status and tax IDs. Not present on Sessions in setup mode.
    """
    customer_email: Optional[str]
    """
    If provided, this value will be used when the Customer object is created. Use this to prefill customer data if you already have an email on file.
    """
    discounts: Optional[List[Discount]]
    """
    List of coupons and promotion codes attached to the Checkout Session.
    """
    excluded_payment_method_types: Optional[List[str]]
    """
    A list of the types of payment methods that should be excluded from this Checkout Session. Should only be used when payment methods are managed through the Zoneless Dashboard.
    """
    expires_at: float
    """
    The timestamp at which the Checkout Session will expire.
    """
    integration_identifier: Optional[str]
    """
    The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.
    """
    invoice: Optional[str]
    """
    ID of the invoice created by the Checkout Session, if it exists.
    """
    invoice_creation: Optional[InvoiceCreation]
    """
    Details on the state of invoice creation for the Checkout Session.
    """
    line_items: Optional[ListObject["LineItem"]]
    """
    The line items purchased by the customer.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    locale: Optional[str]
    """
    The IETF language tag of the locale Checkout is displayed in.
    
    Stripe supports ~40 locales; kept as a plain string here for maintainability.
    """
    managed_payments: Optional[ManagedPayments]
    """
    Settings for Managed Payments for this Checkout Session and resulting PaymentIntents, Invoices, and Subscriptions.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    mode: Literal["payment", "setup", "subscription"]
    """
    The mode of the Checkout Session.
    """
    name_collection: Optional[NameCollection]
    """
    Details on the state of name collection for the session.
    """
    optional_items: Optional[List[Dict[str, object]]]
    """
    The optional items presented to the customer at checkout.
    
    Stripe does not publicly document the nested shape of this field.
    """
    origin_context: Optional[Literal["mobile_app", "web"]]
    """
    Where the user is coming from. This informs the optimizations that are applied to the session.
    """
    payment_intent: Optional[str]
    """
    The ID of the PaymentIntent for Checkout Sessions in payment mode. You can't confirm or cancel the PaymentIntent for a Checkout Session; to cancel, expire the Checkout Session instead.
    """
    payment_link: Optional[str]
    """
    The ID of the Payment Link that created this Session.
    """
    payment_method_collection: Optional[Literal["always", "if_required"]]
    """
    Configure whether a Checkout Session should collect a payment method. Defaults to always.
    """
    payment_method_configuration_details: Optional[PaymentMethodConfigurationDetails]
    """
    Information about the payment method configuration used for this Checkout session if using dynamic payment methods.
    """
    payment_method_options: Dict[str, object]
    """
    Payment-method-specific configuration for the PaymentIntent or SetupIntent of this CheckoutSession.
    
    Stripe defines 40+ per-payment-method-type option bags here (acss_debit, card, klarna, wechat_pay, etc.) that are specific to fiat payment rails. Zoneless only accepts USDC wallet payments, so this is kept as an untyped placeholder rather than reproducing Stripe's full fiat payment method matrix.
    """
    payment_method_types: List[str]
    """
    A list of the types of payment methods this Checkout Session is allowed to accept.
    """
    payment_status: Literal["no_payment_required", "paid", "unpaid"]
    """
    The payment status of the Checkout Session. Use this value to decide when to fulfill your customer's order.
    """
    permissions: Optional[Permissions]
    """
    Used to set up permissions for various actions (e.g., update) on the CheckoutSession object.
    """
    phone_number_collection: Optional[PhoneNumberCollection]
    """
    Details on the state of phone number collection for the session.
    """
    presentment_details: Optional[PresentmentDetails]
    """
    A hash containing information about the currency presentation to the customer.
    """
    recovered_from: Optional[str]
    """
    The ID of the original expired Checkout Session that triggered the recovery flow.
    """
    redirect_on_completion: Optional[Literal["always", "if_required", "never"]]
    """
    Applies to ui_mode: embedded_page. Defaults to always.
    """
    return_url: Optional[str]
    """
    Applies to Checkout Sessions with ui_mode: embedded_page or ui_mode: elements. The URL to redirect your customer back to after they authenticate or cancel their payment.
    """
    saved_payment_method_options: Optional[SavedPaymentMethodOptions]
    """
    Controls saved payment method settings for the session. Only available in payment and subscription mode.
    """
    setup_intent: Optional[str]
    """
    The ID of the SetupIntent for Checkout Sessions in setup mode. You can't confirm or cancel the SetupIntent for a Checkout Session; to cancel, expire the Checkout Session instead.
    """
    shipping_address_collection: Optional[ShippingAddressCollection]
    """
    When set, provides configuration for Checkout to collect a shipping address from a customer.
    """
    shipping_cost: Optional[ShippingCost]
    """
    The details of the customer cost of shipping, including the customer chosen ShippingRate.
    """
    shipping_options: List[ShippingOption]
    """
    The shipping rate options applied to this Session.
    """
    status: Optional[Literal["complete", "expired", "open"]]
    """
    The status of the Checkout Session.
    """
    submit_type: Optional[Literal["auto", "book", "donate", "pay", "subscribe"]]
    """
    Describes the type of transaction being performed by Checkout in order to customize relevant text on the page.
    """
    subscription: Optional[str]
    """
    The ID of the Subscription for Checkout Sessions in subscription mode.
    """
    success_url: Optional[str]
    """
    The URL the customer will be directed to after the payment or subscription creation is successful.
    """
    after_completion: Optional[AfterCompletion]
    """
    Behavior after payment completes (hosted confirmation vs redirect).
    """
    tax_id_collection: Optional[TaxIdCollection]
    """
    Details on the state of tax ID collection for the session.
    """
    total_details: Optional[TotalDetails]
    """
    Tax and discount details for the computed total amount.
    """
    ui_mode: Optional[Literal["elements", "embedded_page", "hosted_page"]]
    """
    The UI mode of the Session. Defaults to hosted_page.
    """
    url: Optional[str]
    """
    The URL to the Checkout Session. Applies to Checkout Sessions with ui_mode: hosted_page. Redirect customers to this URL to take them to Checkout. This value is only present when the session is active.
    """
    wallet_options: Optional[WalletOptions]
    """
    Wallet-specific configuration for this Checkout Session.
    
    Stripe's only wallet option here is Link, which has no Zoneless equivalent since Zoneless connects Solana wallets directly rather than a Stripe-hosted wallet product. Retained for API parity.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    url_slug: str
    """
    Opaque slug used in the hosted checkout URL (`/c/{url_slug}`). Distinct from `id` so shareable links do not expose the API object id.
    """
    payment_details: Optional[PaymentDetails]
    """
    On-chain payment details recorded when the session is completed.
    """
    merchant_wallet: Optional[MerchantWallet]
    """
    The merchant wallet that receives the payment. Only populated on the public payment_pages response so the hosted checkout can build the payment transaction.
    """
    merchant: Optional[Merchant]
    """
    Merchant display details for the hosted checkout page. Resolved from the platform account that owns the session (with branding_settings overrides).
    """
    _inner_class_types = {"adaptive_pricing": AdaptivePricing, "after_expiration": AfterExpiration, "automatic_tax": AutomaticTax, "branding_settings": BrandingSettings, "collected_information": CollectedInformation, "consent": Consent, "consent_collection": ConsentCollection, "currency_conversion": CurrencyConversion, "custom_fields": CustomField, "custom_text": CustomText, "customer_details": CustomerDetails, "discounts": Discount, "invoice_creation": InvoiceCreation, "managed_payments": ManagedPayments, "name_collection": NameCollection, "payment_method_configuration_details": PaymentMethodConfigurationDetails, "permissions": Permissions, "phone_number_collection": PhoneNumberCollection, "presentment_details": PresentmentDetails, "saved_payment_method_options": SavedPaymentMethodOptions, "shipping_address_collection": ShippingAddressCollection, "shipping_cost": ShippingCost, "shipping_options": ShippingOption, "after_completion": AfterCompletion, "tax_id_collection": TaxIdCollection, "total_details": TotalDetails, "wallet_options": WalletOptions, "payment_details": PaymentDetails, "merchant_wallet": MerchantWallet, "merchant": Merchant}
