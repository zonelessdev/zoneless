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
    The customer's tax IDs, up to 5.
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
    type: Literal["ad_nrt", "ae_trn", "al_tin", "am_tin", "ao_tin", "ar_cuit", "au_abn", "au_acn", "au_arn", "au_wpn", "aw_tin", "az_tin", "ba_tin", "bb_tin", "bd_bin", "bf_ifu", "bg_uic", "bh_vat", "bj_ifu", "bo_tin", "br_cnpj", "br_cpf", "bs_tin", "bw_vat", "by_tin", "ca_bn", "ca_gst_hst", "ca_pst_bc", "ca_pst_mb", "ca_pst_sk", "ca_qst", "cd_nif", "ch_uid", "ch_vat", "ci_vat", "cl_tin", "cm_niu", "cn_tin", "co_nit", "cr_tin", "cv_nif", "cz_dic", "de_stn", "do_rcn", "ec_ruc", "eg_tin", "es_cif", "et_tin", "eu_oss_vat", "eu_vat", "fo_vat", "fr_siren", "fr_siret", "fr_spi", "gb_vat", "ge_vat", "gh_tin", "gi_tin", "gn_nif", "hk_br", "hr_oib", "hu_tin", "ic_nif", "id_npwp", "il_vat", "in_gst", "is_kt", "is_vat", "it_cf", "jp_cn", "jp_rn", "jp_trn", "ke_pin", "kg_tin", "kh_tin", "kr_brn", "kz_bin", "la_tin", "li_uid", "li_vat", "lk_vat", "ma_vat", "md_cf", "md_vat", "me_pib", "mk_vat", "mr_nif", "mu_vat", "mx_rfc", "my_frp", "my_itn", "my_sst", "mz_nuit", "ng_tin", "no_vat", "no_voec", "np_pan", "nz_bn", "nz_gst", "om_vat", "pe_ruc", "ph_tin", "pl_nip", "pt_nif", "py_ruc", "ro_tin", "rs_pib", "ru_inn", "ru_kpp", "sa_vat", "sg_gst", "sg_uen", "si_tin", "sm_coe", "sn_ninea", "sr_fin", "sv_nit", "th_vat", "tj_tin", "tr_tin", "tt_bir", "tt_vat", "tw_vat", "tz_vat", "ua_vat", "ug_tin", "us_ein", "uy_ruc", "uz_tin", "uz_vat", "ve_rif", "vn_tin", "za_vat", "zm_tin", "zw_tin"]
    """
    Type of the tax ID, such as `eu_vat`, `gb_vat` or `us_ein`.
    """
    value: str
    """
    Value of the tax ID. It has to have the format of its type, and can be given with or without spaces and punctuation.
    """
