# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._customer import Customer
    from zoneless._subscription import Subscription


class Invoice(ZonelessObject):
    """
    Represents a statement of amounts owed by a customer, covering one-off charges and subscription billing cycles. Settled in USDC on Solana.
    """
    OBJECT_NAME: ClassVar[Literal["invoice"]] = "invoice"
    class AutomaticTax(ZonelessObject):
        class Liability(ZonelessObject):
            account: Optional[Union[str, "Account"]]
            """
            The connected account being referenced when `type` is `account`.
            """
            type: Literal["account", "self"]
            """
            Type of the account referenced.
            """

        disabled_reason: Optional[Literal["finalization_requires_location_inputs", "finalization_system_error"]]
        """
        If Zoneless disabled automatic tax, this enum describes why.
        """
        enabled: bool
        """
        Whether Zoneless automatically computes tax on this invoice.
        """
        liability: Optional[Liability]
        """
        The account that's liable for tax.
        """
        provider: Optional[str]
        """
        The tax provider powering automatic tax.
        """
        status: Optional[Literal["complete", "failed", "requires_location_inputs"]]
        """
        The status of the most recent automated tax calculation for this invoice.
        """
        _inner_class_types = {"liability": Liability}

    class ConfirmationSecret(ZonelessObject):
        client_secret: str
        """
        The client secret of the payment created for the invoice after finalization.
        """
        type: Literal["payment_intent"]
        """
        The type of client secret. Currently always `payment_intent`.
        """

    class CustomField(ZonelessObject):
        name: str
        """
        The name of the custom field.
        """
        value: str
        """
        The value of the custom field.
        """

    class CustomerAddress(ZonelessObject):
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

    class CustomerShipping(ZonelessObject):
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
        Customer shipping address.
        """
        name: Optional[str]
        """
        Customer name.
        """
        phone: Optional[str]
        """
        Customer phone (including extension).
        """
        _inner_class_types = {"address": Address}

    class CustomerTaxId(ZonelessObject):
        type: Literal["ad_nrt", "ae_trn", "al_tin", "am_tin", "ao_tin", "ar_cuit", "au_abn", "au_acn", "au_arn", "au_wpn", "aw_tin", "az_tin", "ba_tin", "bb_tin", "bd_bin", "bf_ifu", "bg_uic", "bh_vat", "bj_ifu", "bo_tin", "br_cnpj", "br_cpf", "bs_tin", "bw_vat", "by_tin", "ca_bn", "ca_gst_hst", "ca_pst_bc", "ca_pst_mb", "ca_pst_sk", "ca_qst", "cd_nif", "ch_uid", "ch_vat", "ci_vat", "cl_tin", "cm_niu", "cn_tin", "co_nit", "cr_tin", "cv_nif", "cz_dic", "de_stn", "do_rcn", "ec_ruc", "eg_tin", "es_cif", "et_tin", "eu_oss_vat", "eu_vat", "fo_vat", "fr_siren", "fr_siret", "fr_spi", "gb_vat", "ge_vat", "gh_tin", "gi_tin", "gn_nif", "hk_br", "hr_oib", "hu_tin", "ic_nif", "id_npwp", "il_vat", "in_gst", "is_kt", "is_vat", "it_cf", "jp_cn", "jp_rn", "jp_trn", "ke_pin", "kg_tin", "kh_tin", "kr_brn", "kz_bin", "la_tin", "li_uid", "li_vat", "lk_vat", "ma_vat", "md_cf", "md_vat", "me_pib", "mk_vat", "mr_nif", "mu_vat", "mx_rfc", "my_frp", "my_itn", "my_sst", "mz_nuit", "ng_tin", "no_vat", "no_voec", "np_pan", "nz_bn", "nz_gst", "om_vat", "pe_ruc", "ph_tin", "pl_nip", "pt_nif", "py_ruc", "ro_tin", "rs_pib", "ru_inn", "ru_kpp", "sa_vat", "sg_gst", "sg_uen", "si_tin", "sm_coe", "sn_ninea", "sr_fin", "sv_nit", "th_vat", "tj_tin", "tr_tin", "tt_bir", "tt_vat", "tw_vat", "tz_vat", "ua_vat", "ug_tin", "us_ein", "uy_ruc", "uz_tin", "uz_vat", "ve_rif", "vn_tin", "za_vat", "zm_tin", "zw_tin", "unknown"]
        """
        The type of the tax ID, such as `us_ein` or `eu_vat`.
        """
        value: Optional[str]
        """
        The value of the tax ID.
        """

    class FromInvoice(ZonelessObject):
        action: str
        """
        The relation between this invoice and the cloned invoice.
        """
        invoice: Union[str, "Invoice"]
        """
        The invoice that was cloned.
        """

    class Issuer(ZonelessObject):
        account: Optional[Union[str, "Account"]]
        """
        The connected account being referenced when `type` is `account`.
        """
        type: Literal["account", "self"]
        """
        Type of the account referenced.
        """

    class LastFinalizationError(ZonelessObject):
        advice_code: Optional[str]
        """
        For card errors resulting from a card issuer decline, a short string indicating how to proceed with an error if they provide one.
        """
        code: Optional[str]
        """
        For some errors that could be handled programmatically, a short string indicating the error code reported.
        """
        doc_url: Optional[str]
        """
        A URL to more information about the error code reported.
        """
        message: Optional[str]
        """
        A human-readable message providing more details about the error.
        """
        network_advice_code: Optional[str]
        """
        For card errors resulting from a card issuer decline, a 2 digit code which indicates the advice given to merchant by the card network on how to proceed with an error.
        """
        network_decline_code: Optional[str]
        """
        For payments declined by the network, an alphanumeric code which indicates the reason the payment failed.
        """
        param: Optional[str]
        """
        If the error is parameter-specific, the parameter related to the error.
        """
        payment_method_type: Optional[str]
        """
        If the error is specific to the type of payment method, the payment method type that had a problem. Only populated for invoice-related errors.
        """
        type: Literal["api_error", "card_error", "idempotency_error", "invalid_request_error"]
        """
        The type of error returned.
        """

    class Parent(ZonelessObject):
        class QuoteDetails(ZonelessObject):
            quote: str
            """
            The quote that generated this invoice.
            """

        class SubscriptionDetails(ZonelessObject):
            metadata: Optional[Dict[str, str]]
            """
            Subscription metadata snapshotted when the invoice is created. Becomes immutable at finalization.
            """
            subscription: Union[str, "Subscription"]
            """
            The subscription that generated this invoice.
            """
            subscription_proration_date: Optional[int]
            """
            Only set for upcoming invoices that preview prorations. The time used to calculate prorations.
            """

        quote_details: Optional[QuoteDetails]
        """
        Details about the quote that generated this invoice.
        """
        subscription_details: Optional[SubscriptionDetails]
        """
        Details about the subscription that generated this invoice.
        """
        type: Literal["quote_details", "subscription_details"]
        """
        The type of parent that generated this invoice.
        """
        _inner_class_types = {"quote_details": QuoteDetails, "subscription_details": SubscriptionDetails}

    class PaymentSettings(ZonelessObject):
        default_mandate: Optional[str]
        """
        ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's `default_payment_method` or `default_source`, if set.
        """
        payment_method_options: Optional[Dict[str, object]]
        """
        Payment-method-specific configuration to provide when collecting payment for the invoice.
        """
        payment_method_types: Optional[List[str]]
        """
        The list of payment method types to provide when collecting payment for the invoice. If not set, Zoneless attempts to determine the types to use automatically.
        
        **Difference from Stripe:** Zoneless only supports `crypto`. Card and other fiat payment method types are not available.
        """

    class Rendering(ZonelessObject):
        class Pdf(ZonelessObject):
            page_size: Optional[Literal["a4", "auto", "letter"]]
            """
            Page size of the invoice PDF. If set to `auto`, page size switches to `a4` or `letter` based on customer locale.
            """

        amount_tax_display: Optional[str]
        """
        How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`.
        """
        pdf: Optional[Pdf]
        """
        Invoice PDF rendering options.
        """
        template: Optional[str]
        """
        ID of the rendering template that the invoice is formatted by.
        """
        template_version: Optional[int]
        """
        Version of the rendering template that the invoice is using.
        """
        _inner_class_types = {"pdf": Pdf}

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
            taxability_reason: Optional[Literal["customer_exempt", "not_available", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated"]]
            """
            The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
            """
            taxable_amount: Optional[int]
            """
            The amount on which tax is calculated, in the smallest currency unit.
            """

        amount_subtotal: int
        """
        Total shipping cost before any taxes are applied.
        """
        amount_tax: int
        """
        Total tax amount applied due to shipping costs. Defaults to 0 if no tax was applied.
        """
        amount_total: int
        """
        Total shipping cost after taxes are applied.
        """
        shipping_rate: Optional[str]
        """
        The ID of the shipping rate for this invoice.
        """
        taxes: Optional[List[Tax]]
        """
        The taxes applied to the shipping rate. Expandable.
        """
        _inner_class_types = {"taxes": Tax}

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
        Customer shipping address.
        """
        name: Optional[str]
        """
        Customer name.
        """
        phone: Optional[str]
        """
        Customer phone (including extension).
        """
        _inner_class_types = {"address": Address}

    class StatusTransitions(ZonelessObject):
        finalized_at: Optional[int]
        """
        The time that the invoice draft was finalized.
        """
        marked_uncollectible_at: Optional[int]
        """
        The time that the invoice was marked uncollectible.
        """
        paid_at: Optional[int]
        """
        The time that the invoice was paid.
        """
        voided_at: Optional[int]
        """
        The time that the invoice was voided.
        """

    class ThresholdReason(ZonelessObject):
        class ItemReason(ZonelessObject):
            line_item_ids: List[str]
            """
            The IDs of the line items that triggered the threshold invoice.
            """
            usage_gte: int
            """
            The quantity threshold boundary that applied to the given line item.
            """

        amount_gte: Optional[int]
        """
        The total invoice amount threshold boundary if it triggered the threshold invoice.
        """
        item_reasons: List[ItemReason]
        """
        Indicates which line items triggered a threshold invoice.
        """
        _inner_class_types = {"item_reasons": ItemReason}

    class TotalDiscountAmount(ZonelessObject):
        amount: int
        """
        The amount, in the smallest currency unit, of the discount.
        """
        discount: Union[str, ZonelessObject]
        """
        The discount that was applied to get this discount amount.
        """

    class TotalPretaxCreditAmount(ZonelessObject):
        amount: int
        """
        The amount, in the smallest currency unit, of the pretax credit amount.
        """
        credit_balance_transaction: Optional[str]
        """
        The credit balance transaction that was applied to get this pretax credit amount. Present when type is credit_balance_transaction. Expandable.
        """
        discount: Optional[Union[str, ZonelessObject]]
        """
        The discount that was applied to get this pretax credit amount. Present when type is discount. Expandable.
        """
        type: Literal["credit_balance_transaction", "discount"]
        """
        Type of the pretax credit amount referenced.
        """

    class TotalTax(ZonelessObject):
        class TaxRateDetails(ZonelessObject):
            tax_rate: Union[str, ZonelessObject]
            """
            ID of the tax rate. Expandable.
            """

        amount: int
        """
        The amount of the tax, in the smallest currency unit.
        """
        tax_behavior: Literal["exclusive", "inclusive"]
        """
        Whether this tax is inclusive or exclusive.
        """
        tax_rate_details: Optional[TaxRateDetails]
        """
        Additional details about the tax rate. Only present when type is tax_rate_details.
        """
        taxability_reason: Literal["customer_exempt", "not_available", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated"]
        """
        The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
        """
        taxable_amount: Optional[int]
        """
        The amount on which tax is calculated, in the smallest currency unit.
        """
        type: Literal["tax_rate_details"]
        """
        The type of tax information.
        """
        _inner_class_types = {"tax_rate_details": TaxRateDetails}

    class TransferData(ZonelessObject):
        amount: Optional[int]
        """
        The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.
        """
        destination: Union[str, "Account"]
        """
        The account where funds from the payment will be transferred upon payment success.
        """

    id: str
    """
    Unique identifier for the object. Zoneless invoice IDs are prefixed with `in_z_`.
    """
    object: Literal["invoice"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    account_country: Optional[str]
    """
    The country of the business associated with this invoice, most often the business creating the invoice.
    """
    account_name: Optional[str]
    """
    The public name of the business associated with this invoice, most often the business creating the invoice.
    """
    account_tax_ids: Optional[List[str]]
    """
    The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
    """
    amount_due: int
    """
    Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, or if there is account credit that can be applied, `amount_due` may be 0. The payment collected for the invoice is for this amount. For USDC, this is cents (e.g., 100 = $1 USDC).
    """
    amount_overpaid: int
    """
    Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.
    """
    amount_paid: int
    """
    The amount, in the smallest currency unit, that was paid.
    """
    amount_paid_off_stripe: int
    """
    Amount, in the smallest currency unit, that was paid on the invoice outside of Zoneless.
    
    **Difference from Stripe:** Field name is retained for API parity; the value represents amounts paid outside of Zoneless.
    """
    amount_remaining: int
    """
    The difference between amount_due and amount_paid, in the smallest currency unit.
    """
    amount_shipping: int
    """
    The sum of all shipping amounts on the invoice.
    """
    application: Optional[str]
    """
    ID of the Connect application that created the invoice.
    """
    attempt_count: int
    """
    Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count.
    """
    attempted: bool
    """
    Whether an attempt has been made to pay the invoice. An invoice is not attempted until after the `invoice.created` webhook is delivered, so you might not want to display that invoice as unpaid to your users yet.
    """
    auto_advance: bool
    """
    Controls whether Zoneless performs automatic collection of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.
    """
    automatic_tax: AutomaticTax
    """
    Settings and latest results for automatic tax lookup for this invoice.
    """
    automatically_finalizes_at: Optional[int]
    """
    The time when this invoice is currently scheduled to be automatically finalized. `null` if the invoice is not scheduled to finalize, or if it is no longer in draft.
    """
    billing_reason: Optional[Literal["automatic_pending_invoice_item_invoice", "manual", "quote_accept", "subscription", "subscription_create", "subscription_cycle", "subscription_threshold", "subscription_update", "upcoming"]]
    """
    Indicates the reason why the invoice was created.
    """
    collection_method: Literal["charge_automatically", "send_invoice"]
    """
    Either `charge_automatically` or `send_invoice`. When charging automatically, Zoneless attempts to pay this invoice using the default payment method attached to the customer. When sending an invoice, Zoneless emails the customer with payment instructions.
    """
    confirmation_secret: Optional[ConfirmationSecret]
    """
    The confirmation secret associated with this invoice. Contains the `client_secret` of the PaymentIntent created during invoice finalization.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Literal["usdc"]
    """
    Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
    
    **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
    """
    custom_fields: Optional[List[CustomField]]
    """
    Custom fields displayed on the invoice.
    """
    customer: Union[str, "Customer"]
    """
    The ID of the customer to bill.
    """
    customer_account: Optional[str]
    """
    The ID of the account representing the customer to bill.
    """
    customer_address: Optional[CustomerAddress]
    """
    The customer's address. Until the invoice is finalized, this field equals `customer.address`. Once finalized, it is no longer updated.
    """
    customer_email: Optional[str]
    """
    The customer's email. Until the invoice is finalized, this field equals `customer.email`. Once finalized, it is no longer updated.
    """
    customer_name: Optional[str]
    """
    The customer's name. Until the invoice is finalized, this field equals `customer.name`. Once finalized, it is no longer updated.
    """
    customer_phone: Optional[str]
    """
    The customer's phone number. Until the invoice is finalized, this field equals `customer.phone`. Once finalized, it is no longer updated.
    """
    customer_shipping: Optional[CustomerShipping]
    """
    The customer's shipping information. Until the invoice is finalized, this field equals `customer.shipping`. Once finalized, it is no longer updated.
    """
    customer_tax_exempt: Optional[Literal["exempt", "none", "reverse"]]
    """
    The customer's tax exempt status. Until the invoice is finalized, this field equals `customer.tax_exempt`. Once finalized, it is no longer updated.
    """
    customer_tax_ids: Optional[List[CustomerTaxId]]
    """
    The customer's tax IDs. Until the invoice is finalized, this field contains the same tax IDs as `customer.tax_ids`. Once finalized, it is no longer updated.
    """
    default_payment_method: Optional[str]
    """
    ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.
    """
    default_source: Optional[str]
    """
    ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.
    """
    default_tax_rates: List[ZonelessObject]
    """
    The tax rates applied to this invoice, if any.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the Dashboard.
    """
    discounts: List[str]
    """
    The discounts applied to the invoice. Line item discounts are applied before invoice discounts.
    """
    due_date: Optional[int]
    """
    The date on which payment for this invoice is due. This value is `null` for invoices where `collection_method=charge_automatically`.
    """
    effective_at: Optional[int]
    """
    The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.
    """
    ending_balance: Optional[int]
    """
    Ending customer balance after the invoice is finalized. `null` if the invoice has not been finalized yet.
    """
    footer: Optional[str]
    """
    Footer displayed on the invoice.
    """
    from_invoice: Optional[FromInvoice]
    """
    Details of the invoice that was cloned for a revision.
    """
    hosted_invoice_url: Optional[str]
    """
    The URL for the hosted invoice page, which allows customers to view and pay an invoice. `null` if the invoice has not been finalized yet.
    """
    invoice_pdf: Optional[str]
    """
    The link to download the PDF for the invoice. `null` if the invoice has not been finalized yet.
    """
    issuer: Issuer
    """
    The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
    """
    last_finalization_error: Optional[LastFinalizationError]
    """
    The error encountered during the previous attempt to finalize the invoice. Cleared when the invoice is successfully finalized.
    """
    latest_revision: Optional[Union[str, "Invoice"]]
    """
    The ID of the most recent non-draft revision of this invoice.
    """
    lines: ListObject[ZonelessObject]
    """
    The individual line items that make up the invoice. Sorted as: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    next_payment_attempt: Optional[int]
    """
    The time at which payment will next be attempted. `null` for invoices where `collection_method=send_invoice`.
    """
    number: Optional[str]
    """
    A unique, identifying string that appears on emails sent to the customer for this invoice. Starts with the customer's unique `invoice_prefix` if it is specified.
    """
    on_behalf_of: Optional[Union[str, "Account"]]
    """
    The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.
    """
    parent: Optional[Parent]
    """
    The parent that generated this invoice.
    """
    payment_settings: PaymentSettings
    """
    Configuration settings for payment collection when the invoice is finalized.
    
    **Difference from Stripe:** Zoneless only accepts USDC wallet payments, so only the `crypto` payment method options bag is exposed.
    """
    payments: ListObject[ZonelessObject]
    """
    Payments for this invoice.
    """
    period_end: int
    """
    The latest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
    """
    period_start: int
    """
    The earliest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
    """
    post_payment_credit_notes_amount: int
    """
    Total amount of all post-payment credit notes issued for this invoice.
    """
    pre_payment_credit_notes_amount: int
    """
    Total amount of all pre-payment credit notes issued for this invoice.
    """
    receipt_number: Optional[str]
    """
    The transaction number that appears on email receipts sent for this invoice.
    """
    rendering: Optional[Rendering]
    """
    The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as PDF and Hosted Invoice Page.
    """
    shipping_cost: Optional[ShippingCost]
    """
    The details of the cost of shipping, including the shipping rate applied on the invoice.
    """
    shipping_details: Optional[ShippingDetails]
    """
    Shipping details for the invoice. The invoice PDF uses `shipping_details` if set; otherwise it renders the shipping address from the customer.
    """
    starting_balance: int
    """
    Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this is the current customer balance.
    """
    statement_descriptor: Optional[str]
    """
    Extra information about an invoice shown on the customer's payment statement or receipt.
    """
    status: Optional[Literal["draft", "open", "paid", "uncollectible", "void"]]
    """
    The status of the invoice, one of draft, open, paid, uncollectible, or void.
    """
    status_transitions: StatusTransitions
    """
    The timestamps at which the invoice status was updated.
    """
    subtotal: int
    """
    Total of all subscriptions, invoice items, and prorations on the invoice before any invoice-level discount or exclusive tax is applied. Item discounts are already incorporated.
    """
    subtotal_excluding_tax: Optional[int]
    """
    The integer amount in the smallest currency unit representing the subtotal of the invoice before any invoice-level discount or tax is applied. Item discounts are already incorporated.
    """
    test_clock: Optional[str]
    """
    ID of the test clock this invoice belongs to.
    """
    threshold_reason: Optional[ThresholdReason]
    """
    If `billing_reason` is `subscription_threshold`, this returns more information on which threshold rules triggered the invoice.
    """
    total: int
    """
    Total after discounts and taxes.
    """
    total_discount_amounts: Optional[List[TotalDiscountAmount]]
    """
    The aggregate amounts calculated per discount across all line items.
    """
    total_excluding_tax: Optional[int]
    """
    The integer amount in the smallest currency unit representing the total amount of the invoice including all discounts but excluding all tax.
    """
    total_pretax_credit_amounts: Optional[List[TotalPretaxCreditAmount]]
    """
    Pretax credit amounts (for example discounts or credit grants) that apply to this invoice, combined across all invoice line items.
    """
    total_taxes: Optional[List[TotalTax]]
    """
    The aggregate tax information of all line items.
    """
    transfer_data: Optional[TransferData]
    """
    The account (if any) the payment will be attributed to for tax reporting, and where funds from the payment will be transferred to.
    """
    webhooks_delivered_at: Optional[int]
    """
    Invoices are automatically paid or sent after webhooks are delivered, or until all webhook delivery attempts have been exhausted. This field tracks when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this is set while the invoice is being created.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"automatic_tax": AutomaticTax, "confirmation_secret": ConfirmationSecret, "custom_fields": CustomField, "customer_address": CustomerAddress, "customer_shipping": CustomerShipping, "customer_tax_ids": CustomerTaxId, "from_invoice": FromInvoice, "issuer": Issuer, "last_finalization_error": LastFinalizationError, "parent": Parent, "payment_settings": PaymentSettings, "rendering": Rendering, "shipping_cost": ShippingCost, "shipping_details": ShippingDetails, "status_transitions": StatusTransitions, "threshold_reason": ThresholdReason, "total_discount_amounts": TotalDiscountAmount, "total_pretax_credit_amounts": TotalPretaxCreditAmount, "total_taxes": TotalTax, "transfer_data": TransferData}
