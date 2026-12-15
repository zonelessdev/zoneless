# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._coupon import Coupon
    from zoneless._customer import Customer
    from zoneless._invoice import Invoice
    from zoneless._line_item import LineItem
    from zoneless._payment_intent import PaymentIntent
    from zoneless._payment_link import PaymentLink
    from zoneless._promotion_code import PromotionCode
    from zoneless._subscription import Subscription


class Session(ZonelessObject):
    """
    Represents a checkout session for a customer to purchase a product, paid for in USDC.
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
            Enables user redeemable promotion codes on the recovered Session. Defaults to false.
            """
            enabled: bool
            """
            If true, a recovery URL is generated to recover this Session if it expires before a transaction completes.
            """
            expires_at: Optional[int]
            """
            The timestamp at which the recovery URL expires.
            """
            url: Optional[str]
            """
            URL that creates a new Checkout Session, a copy of this expired one, when clicked.
            """

        recovery: Optional[Recovery]
        """
        Configuration used to recover the Checkout Session on expiry.
        """
        _inner_class_types = {"recovery": Recovery}

    class AutomaticTax(ZonelessObject):
        class Liability(ZonelessObject):
            account: Optional[Union[str, "Account"]]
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
        The account liable for tax. If set, the business address and tax registrations used for calculation are loaded from this account.
        """
        provider: Optional[str]
        """
        The tax provider powering automatic tax.
        """
        status: Optional[Literal["complete", "failed", "requires_location_inputs"]]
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
        A hex color value representing the background color for the Checkout Session.
        """
        border_style: Literal["pill", "rectangular", "rounded"]
        """
        The border style for the Checkout Session.
        """
        button_color: str
        """
        A hex color value representing the button color for the Checkout Session.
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
        The icon shown on the Checkout Session. You cannot set both a logo and an icon.
        """
        logo: Optional[Logo]
        """
        The logo shown on the Checkout Session. You cannot set both a logo and an icon.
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
        If `opt_in`, the customer consents to receiving promotional communications from the merchant about this session.
        """
        terms_of_service: Optional[Literal["accepted"]]
        """
        If `accepted`, the customer has agreed to the merchant's terms of service.
        """

    class ConsentCollection(ZonelessObject):
        class PaymentMethodReuseAgreement(ZonelessObject):
            position: Literal["auto", "hidden"]
            """
            Determines the position and visibility of the payment method reuse agreement in the UI.
            """

        payment_method_reuse_agreement: Optional[PaymentMethodReuseAgreement]
        """
        If set to `hidden`, hides legal text related to the reuse of a payment method.
        """
        promotions: Optional[Literal["auto", "none"]]
        """
        If set to `auto`, enables collection of customer consent for promotional communications.
        """
        terms_of_service: Optional[Literal["none", "required"]]
        """
        If set to `required`, customers must accept the terms of service before paying.
        """
        _inner_class_types = {"payment_method_reuse_agreement": PaymentMethodReuseAgreement}

    class CurrencyConversion(ZonelessObject):
        amount_subtotal: int
        """
        Total of all items in source currency before discounts or taxes are applied.
        """
        amount_total: int
        """
        Total of all items in source currency after discounts and taxes are applied.
        """
        fx_rate: str
        """
        Exchange rate used to convert source currency amounts to customer currency amounts.
        """
        source_currency: str
        """
        Creation currency of the Checkout Session before localization.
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
            maximum_length: Optional[int]
            """
            The maximum character length constraint for the customer's input.
            """
            minimum_length: Optional[int]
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
            maximum_length: Optional[int]
            """
            The maximum character length constraint for the customer's input.
            """
            minimum_length: Optional[int]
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
        Custom text displayed after the payment confirmation button.
        """
        shipping_address: Optional[ShippingAddress]
        """
        Custom text displayed alongside shipping address collection.
        """
        submit: Optional[Submit]
        """
        Custom text displayed alongside the payment confirmation button.
        """
        terms_of_service_acceptance: Optional[TermsOfServiceAcceptance]
        """
        Custom text displayed in place of the default terms of service agreement text.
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
            type: Literal["ad_nrt", "ae_trn", "al_tin", "am_tin", "ao_tin", "ar_cuit", "au_abn", "au_acn", "au_arn", "au_wpn", "aw_tin", "az_tin", "ba_tin", "bb_tin", "bd_bin", "bf_ifu", "bg_uic", "bh_vat", "bj_ifu", "bo_tin", "br_cnpj", "br_cpf", "bs_tin", "bw_vat", "by_tin", "ca_bn", "ca_gst_hst", "ca_pst_bc", "ca_pst_mb", "ca_pst_sk", "ca_qst", "cd_nif", "ch_uid", "ch_vat", "ci_vat", "cl_tin", "cm_niu", "cn_tin", "co_nit", "cr_tin", "cv_nif", "cz_dic", "de_stn", "do_rcn", "ec_ruc", "eg_tin", "es_cif", "et_tin", "eu_oss_vat", "eu_vat", "fo_vat", "fr_siren", "fr_siret", "fr_spi", "gb_vat", "ge_vat", "gh_tin", "gi_tin", "gn_nif", "hk_br", "hr_oib", "hu_tin", "ic_nif", "id_npwp", "il_vat", "in_gst", "is_kt", "is_vat", "it_cf", "jp_cn", "jp_rn", "jp_trn", "ke_pin", "kg_tin", "kh_tin", "kr_brn", "kz_bin", "la_tin", "li_uid", "li_vat", "lk_vat", "ma_vat", "md_cf", "md_vat", "me_pib", "mk_vat", "mr_nif", "mu_vat", "mx_rfc", "my_frp", "my_itn", "my_sst", "mz_nuit", "ng_tin", "no_vat", "no_voec", "np_pan", "nz_bn", "nz_gst", "om_vat", "pe_ruc", "ph_tin", "pl_nip", "pt_nif", "py_ruc", "ro_tin", "rs_pib", "ru_inn", "ru_kpp", "sa_vat", "sg_gst", "sg_uen", "si_tin", "sm_coe", "sn_ninea", "sr_fin", "sv_nit", "th_vat", "tj_tin", "tr_tin", "tt_bir", "tt_vat", "tw_vat", "tz_vat", "ua_vat", "ug_tin", "us_ein", "uy_ruc", "uz_tin", "uz_vat", "ve_rif", "vn_tin", "za_vat", "zm_tin", "zw_tin", "unknown"]
            """
            The type of the tax ID. It is `unknown` for one the buyer entered.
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
        The customer's business name after a completed Checkout Session.
        """
        email: Optional[str]
        """
        The email associated with the Customer after a completed Checkout Session.
        """
        individual_name: Optional[str]
        """
        The customer's individual name after a completed Checkout Session.
        """
        name: Optional[str]
        """
        The customer's name after a completed Checkout Session.
        """
        phone: Optional[str]
        """
        The customer's phone number after a completed Checkout Session.
        """
        tax_exempt: Optional[Literal["exempt", "none", "reverse"]]
        """
        The customer's tax exempt status after a completed Checkout Session.
        """
        tax_ids: Optional[List[TaxId]]
        """
        The customer's tax IDs after a completed Checkout Session.
        """
        _inner_class_types = {"address": Address, "tax_ids": TaxId}

    class Discount(ZonelessObject):
        coupon: Optional[Union[str, "Coupon"]]
        """
        Coupon attached to the Checkout Session.
        """
        promotion_code: Optional[Union[str, "PromotionCode"]]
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
                account: Optional[Union[str, "Account"]]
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
            An arbitrary string attached to the object.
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
        Parameters passed when creating invoices for `payment` mode Checkout Sessions.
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
            Whether the customer is required to complete the field. Defaults to false.
            """

        class Individual(ZonelessObject):
            enabled: bool
            """
            Indicates whether individual name collection is enabled for the session.
            """
            optional: bool
            """
            Whether the customer is required to complete the field. Defaults to false.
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
        presentment_amount: int
        """
        Amount intended to be collected, denominated in `presentment_currency`.
        """
        presentment_currency: str
        """
        Currency presented to the customer during payment.
        """

    class SavedPaymentMethodOptions(ZonelessObject):
        allow_redisplay_filters: Optional[List[Literal["always", "limited", "unspecified"]]]
        """
        Filters the saved payment methods presented to a returning customer by their `allow_redisplay` value.
        """
        payment_method_remove: Optional[Literal["disabled", "enabled"]]
        """
        Enables customers to choose whether to remove their saved payment methods. Disabled by default.
        """
        payment_method_save: Optional[Literal["disabled", "enabled"]]
        """
        Enables customers to choose whether to save their payment method for future use. Disabled by default.
        """

    class ShippingAddressCollection(ZonelessObject):
        allowed_countries: List[str]
        """
        Two-letter country codes representing which countries Checkout should offer as shipping locations.
        
        **Difference from Stripe:** Stripe lists about 240 country codes. Zoneless types this as an array of plain strings.
        """

    class ShippingCost(ZonelessObject):
        class Tax(ZonelessObject):
            amount: int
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
            taxable_amount: Optional[int]
            """
            The amount on which tax is calculated, in the smallest currency unit.
            """

        amount_subtotal: int
        """
        Total shipping cost before any discounts or taxes are applied.
        """
        amount_tax: int
        """
        Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.
        """
        amount_total: int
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
        shipping_amount: int
        """
        A non-negative integer in the smallest currency unit representing how much to charge.
        """
        shipping_rate: str
        """
        The shipping rate.
        """

    class AfterCompletion(ZonelessObject):
        class HostedConfirmation(ZonelessObject):
            custom_message: Optional[str]
            """
            The custom message displayed to the customer after the purchase is complete.
            """

        class Redirect(ZonelessObject):
            url: str
            """
            The URL the customer is redirected to after the purchase is complete.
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
        required: Literal["if_supported", "never"]
        """
        Indicates whether a tax ID is required on the payment page.
        """

    class TotalDetails(ZonelessObject):
        class Breakdown(ZonelessObject):
            class Discount(ZonelessObject):
                amount: int
                """
                The amount discounted.
                """
                discount: ZonelessObject
                """
                The discount applied.
                """

            class Tax(ZonelessObject):
                amount: int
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

        amount_discount: int
        """
        This is the sum of all the discounts.
        """
        amount_shipping: Optional[int]
        """
        This is the sum of all the shipping amounts.
        """
        amount_tax: int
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
        Configuration applied to Link, retained for API parity.
        """
        _inner_class_types = {"link": Link}

    class PaymentDetails(ZonelessObject):
        transaction_signature: Optional[str]
        """
        The Solana transaction signature of the payment. `null` until the customer confirms payment.
        """
        payer_wallet: Optional[str]
        """
        The customer wallet address that paid or subscribed.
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
        The merchant's display name.
        """
        terms_url: Optional[str]
        """
        The merchant's terms of service URL.
        """
        privacy_url: Optional[str]
        """
        The merchant's privacy policy URL.
        """
        icon_url: Optional[str]
        """
        The merchant's icon URL.
        """

    class AppliedDiscount(ZonelessObject):
        code: Optional[str]
        """
        The promotion code the buyer entered, or the session was created with.
        """
        name: Optional[str]
        """
        The name of the coupon.
        """
        percent_off: Optional[float]
        """
        Percentage that the coupon takes off. Null if it takes off an amount.
        """

    id: str
    """
    Unique identifier for the object. Zoneless Checkout Session IDs are prefixed with `cs_z_`.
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
    amount_subtotal: Optional[int]
    """
    Total of all items before discounts or taxes are applied, in the smallest currency unit.
    """
    amount_total: Optional[int]
    """
    Total of all items after discounts and taxes are applied, in the smallest currency unit.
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
    If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment.
    """
    client_reference_id: Optional[str]
    """
    A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.
    """
    client_secret: Optional[str]
    """
    The client secret of your Checkout Session. Applies to Sessions with `ui_mode: embedded_page` or `ui_mode: elements`.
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
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Optional[str]
    """
    Three-letter ISO currency code, in lowercase. For Zoneless, this is `usdc`.
    
    **Difference from Stripe:** Zoneless settles in USDC on Solana rather than fiat currencies.
    """
    currency_conversion: Optional[CurrencyConversion]
    """
    Currency conversion details for Adaptive Pricing sessions.
    """
    custom_fields: List[CustomField]
    """
    Collect additional information from your customer using custom fields. Up to 3 fields are supported.
    """
    custom_text: CustomText
    """
    Display additional text for your customers using custom text.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    The ID of the Customer for this Session. For Checkout Sessions in `subscription` mode, or in `payment` mode with `customer_creation` set to `always`, Checkout creates a new Customer unless an existing one was provided.
    """
    customer_account: Optional[str]
    """
    The ID of the Account for this Session.
    """
    customer_creation: Optional[Literal["always", "if_required"]]
    """
    Configures whether a Checkout Session creates a Customer when it completes.
    """
    customer_details: Optional[CustomerDetails]
    """
    The customer details, including tax exempt status and tax IDs. Not present on Sessions in `setup` mode.
    """
    customer_email: Optional[str]
    """
    If provided, this value is used to prefill the customer's email at Checkout. Use this if you already have an email on file.
    """
    discounts: Optional[List[Discount]]
    """
    List of coupons and promotion codes attached to the Checkout Session.
    """
    excluded_payment_method_types: Optional[List[str]]
    """
    The list of payment method types to exclude from use with this payment.
    """
    expires_at: int
    """
    The timestamp at which the Checkout Session expires.
    """
    integration_identifier: Optional[str]
    """
    The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.
    """
    invoice: Optional[Union[str, "Invoice"]]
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
    
    **Difference from Stripe:** Stripe lists about 40 locales. Zoneless types this as a plain string.
    """
    managed_payments: Optional[ManagedPayments]
    """
    Settings for Managed Payments for this Checkout Session and the resulting PaymentIntents, Invoices, and Subscriptions.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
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
    """
    origin_context: Optional[Literal["mobile_app", "web"]]
    """
    Where the user is coming from. This informs the optimizations that are applied to the session.
    """
    payment_intent: Optional[Union[str, "PaymentIntent"]]
    """
    The ID of the PaymentIntent for Checkout Sessions in `payment` mode. You can't confirm or cancel the PaymentIntent for a Checkout Session directly; expire the Checkout Session instead.
    """
    payment_link: Optional[Union[str, "PaymentLink"]]
    """
    The ID of the Payment Link that created this Session.
    """
    payment_method_collection: Optional[Literal["always", "if_required"]]
    """
    Configures whether a Checkout Session should collect a payment method. Defaults to `always`.
    """
    payment_method_configuration_details: Optional[PaymentMethodConfigurationDetails]
    """
    Information about the payment method configuration used for this Checkout Session, if using dynamic payment methods.
    """
    payment_method_options: Dict[str, object]
    """
    Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.
    
    **Difference from Stripe:** Zoneless exposes only the `crypto` options bag for USDC wallet payments.
    """
    payment_method_types: List[str]
    """
    The list of payment method types this Checkout Session is allowed to accept.
    
    **Difference from Stripe:** Zoneless currently accepts `crypto` (USDC on Solana) rather than cards or other fiat rails.
    """
    payment_status: Literal["no_payment_required", "paid", "unpaid"]
    """
    The payment status of the Checkout Session. Use this value to decide when to fulfill your customer's order.
    """
    permissions: Optional[Permissions]
    """
    Used to set up permissions for various actions (for example, `update`) on the Checkout Session object.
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
    Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer to after they authenticate or cancel their payment.
    """
    saved_payment_method_options: Optional[SavedPaymentMethodOptions]
    """
    Controls saved payment method settings for the session. Only available in payment and subscription mode.
    """
    setup_intent: Optional[str]
    """
    The ID of the SetupIntent for Checkout Sessions in `setup` mode. You can't confirm or cancel the SetupIntent for a Checkout Session directly; expire the Checkout Session instead.
    """
    shipping_address_collection: Optional[ShippingAddressCollection]
    """
    When set, provides configuration for Checkout to collect a shipping address from a customer.
    """
    shipping_cost: Optional[ShippingCost]
    """
    The details of the customer cost of shipping, including the customer chosen shipping rate.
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
    Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.
    """
    subscription: Optional[Union[str, "Subscription"]]
    """
    The ID of the Subscription for Checkout Sessions in `subscription` mode. You can't confirm or cancel the Subscription for a Checkout Session directly; expire the Checkout Session instead.
    """
    success_url: Optional[str]
    """
    The URL the customer is directed to after the payment or subscription creation is successful.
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
    The UI mode of the Session. Defaults to `hosted_page`.
    """
    url: Optional[str]
    """
    The URL to the Checkout Session. Applies to Sessions with `ui_mode: hosted_page`. Redirect customers to this URL to take them to Checkout. Only present while the session is `open`.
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
    Opaque slug used in the hosted checkout URL (`/c/{url_slug}`). Distinct from `id` so shareable links do not expose the API object ID.
    """
    payment_details: Optional[PaymentDetails]
    """
    On-chain payment details recorded when the session is completed.
    """
    merchant_wallet: Optional[MerchantWallet]
    """
    The merchant wallet that receives the payment, used to build the on-chain payment transaction.
    
    Only populated on the public response that renders the hosted checkout page.
    """
    merchant: Optional[Merchant]
    """
    Merchant display details for the hosted checkout page, resolved from the platform account that owns the session.
    
    Only populated on the public response that renders the hosted checkout page.
    """
    applied_discount: Optional[AppliedDiscount]
    """
    The discount of the session, as the hosted checkout page shows it to the buyer.
    
    Only populated on the public response that renders the hosted checkout page.
    """
    _inner_class_types = {"adaptive_pricing": AdaptivePricing, "after_expiration": AfterExpiration, "automatic_tax": AutomaticTax, "branding_settings": BrandingSettings, "collected_information": CollectedInformation, "consent": Consent, "consent_collection": ConsentCollection, "currency_conversion": CurrencyConversion, "custom_fields": CustomField, "custom_text": CustomText, "customer_details": CustomerDetails, "discounts": Discount, "invoice_creation": InvoiceCreation, "managed_payments": ManagedPayments, "name_collection": NameCollection, "payment_method_configuration_details": PaymentMethodConfigurationDetails, "permissions": Permissions, "phone_number_collection": PhoneNumberCollection, "presentment_details": PresentmentDetails, "saved_payment_method_options": SavedPaymentMethodOptions, "shipping_address_collection": ShippingAddressCollection, "shipping_cost": ShippingCost, "shipping_options": ShippingOption, "after_completion": AfterCompletion, "tax_id_collection": TaxIdCollection, "total_details": TotalDetails, "wallet_options": WalletOptions, "payment_details": PaymentDetails, "merchant_wallet": MerchantWallet, "merchant": Merchant, "applied_discount": AppliedDiscount}
