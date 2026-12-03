# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._customer import Customer
    from zoneless._subscription import Subscription


class Invoice(ZonelessObject):
    """
    Stripe-compatible Invoice object for Zoneless. Represents a statement of amounts owed by a customer, covering one-off charges and subscription billing cycles. Settled in USDC on Solana.
    """
    OBJECT_NAME: ClassVar[Literal["invoice"]] = "invoice"
    class AutomaticTax(ZonelessObject):
        class Liability(ZonelessObject):
            account: Optional[str]
            """
            The connected account being referenced when type is account. Expandable.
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
        Whether Zoneless automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified tax rates, negative amounts, or tax_behavior=unspecified) cannot be added to automatic tax invoices.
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
        The status of the most recent automated tax calculation for this invoice.
        """
        _inner_class_types = {"liability": Liability}

    class ConfirmationSecret(ZonelessObject):
        client_secret: str
        """
        The client_secret of the payment that Zoneless creates for the invoice after finalization.
        """
        type: Literal["payment_intent"]
        """
        The type of client_secret. Currently this is always payment_intent, referencing the default PaymentIntent created during invoice finalization.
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
        type: str
        """
        The type of the tax ID (e.g. us_ein, eu_vat).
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
        The invoice that was cloned. Expandable.
        """

    class Issuer(ZonelessObject):
        account: Optional[str]
        """
        The connected account being referenced when type is account. Expandable.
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
            Set of key-value pairs defined as subscription metadata when an invoice is created. Becomes an immutable snapshot of the subscription metadata at the time of invoice finalization.
            """
            subscription: Union[str, "Subscription"]
            """
            The subscription that generated this invoice. Expandable.
            """
            subscription_proration_date: Optional[float]
            """
            Only set for upcoming invoices that preview prorations. The time used to calculate prorations.
            """

        quote_details: Optional[QuoteDetails]
        """
        Details about the quote that generated this invoice. Present when type is quote_details.
        """
        subscription_details: Optional[SubscriptionDetails]
        """
        Details about the subscription that generated this invoice. Present when type is subscription_details.
        """
        type: Literal["subscription_details", "quote_details"]
        """
        The type of parent that generated this invoice.
        """
        _inner_class_types = {"quote_details": QuoteDetails, "subscription_details": SubscriptionDetails}

    class PaymentSettings(ZonelessObject):
        default_mandate: Optional[str]
        """
        ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.
        """
        payment_method_options: Optional[Dict[str, object]]
        """
        Payment-method-specific configuration to provide to the invoice's PaymentIntent. Opaque stub for Stripe API parity; Zoneless settles invoices in USDC.
        """
        payment_method_types: Optional[List[str]]
        """
        The list of payment method types (e.g. crypto) to provide to the invoice's PaymentIntent. If not set, Zoneless attempts to automatically determine the types to use.
        """

    class Rendering(ZonelessObject):
        class Pdf(ZonelessObject):
            page_size: Optional[Literal["auto", "a4", "letter"]]
            """
            Page size of invoice pdf. Options include a4, letter, and auto. If set to auto, page size will be switched to a4 or letter based on customer locale.
            """

        amount_tax_display: Optional[str]
        """
        How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
        """
        pdf: Optional[Pdf]
        """
        Invoice pdf rendering options.
        """
        template: Optional[str]
        """
        ID of the rendering template that the invoice is formatted by.
        """
        template_version: Optional[float]
        """
        Version of the rendering template that the invoice is using.
        """
        _inner_class_types = {"pdf": Pdf}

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
            taxability_reason: Optional[Literal["customer_exempt", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated", "not_available"]]
            """
            The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
            """
            taxable_amount: Optional[float]
            """
            The amount on which tax is calculated, in the smallest currency unit.
            """

        amount_subtotal: float
        """
        Total shipping cost before any taxes are applied.
        """
        amount_tax: float
        """
        Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.
        """
        amount_total: float
        """
        Total shipping cost after taxes are applied.
        """
        shipping_rate: Optional[str]
        """
        The ID of the ShippingRate for this invoice. Expandable.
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
        finalized_at: Optional[float]
        """
        The time that the invoice draft was finalized.
        """
        marked_uncollectible_at: Optional[float]
        """
        The time that the invoice was marked uncollectible.
        """
        paid_at: Optional[float]
        """
        The time that the invoice was paid.
        """
        voided_at: Optional[float]
        """
        The time that the invoice was voided.
        """

    class ThresholdReason(ZonelessObject):
        class ItemReason(ZonelessObject):
            line_item_ids: List[str]
            """
            The IDs of the line items that triggered the threshold invoice.
            """
            usage_gte: float
            """
            The quantity threshold boundary that applied to the given line item.
            """

        amount_gte: Optional[float]
        """
        The total invoice amount threshold boundary if it triggered the threshold invoice.
        """
        item_reasons: List[ItemReason]
        """
        Indicates which line items triggered a threshold invoice.
        """
        _inner_class_types = {"item_reasons": ItemReason}

    class TotalDiscountAmount(ZonelessObject):
        amount: float
        """
        The amount, in the smallest currency unit, of the discount.
        """
        discount: Union[str, ZonelessObject]
        """
        The discount that was applied to get this discount amount. Expandable.
        """

    class TotalPretaxCreditAmount(ZonelessObject):
        amount: float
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
        type: Literal["discount", "credit_balance_transaction"]
        """
        Type of the pretax credit amount referenced.
        """

    class TotalTax(ZonelessObject):
        class TaxRateDetails(ZonelessObject):
            tax_rate: Union[str, ZonelessObject]
            """
            ID of the tax rate. Expandable.
            """

        amount: float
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
        taxability_reason: Literal["customer_exempt", "not_collecting", "not_subject_to_tax", "not_supported", "portion_product_exempt", "portion_reduced_rated", "portion_standard_rated", "product_exempt", "product_exempt_holiday", "proportionally_rated", "reduced_rated", "reverse_charge", "standard_rated", "taxable_basis_reduced", "zero_rated", "not_available"]
        """
        The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
        """
        taxable_amount: Optional[float]
        """
        The amount on which tax is calculated, in the smallest currency unit.
        """
        type: Literal["tax_rate_details"]
        """
        The type of tax information.
        """
        _inner_class_types = {"tax_rate_details": TaxRateDetails}

    class TransferData(ZonelessObject):
        amount: Optional[float]
        """
        The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.
        """
        destination: str
        """
        The account where funds from the payment will be transferred to upon payment success.
        """

    id: str
    """
    Unique identifier for the object. For preview invoices, this id is prefixed with `upcoming_in`.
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
    account_tax_ids: Optional[List[Union[str, ZonelessObject]]]
    """
    The account tax IDs associated with the invoice. Only editable when the invoice is a draft. Expandable.
    """
    amount_due: float
    """
    Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, or if there is account credit that can be applied, amount_due may be 0. The charge generated for the invoice is for this amount.
    """
    amount_overpaid: float
    """
    Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.
    """
    amount_paid: float
    """
    The amount, in the smallest currency unit, that was paid.
    """
    amount_paid_off_stripe: float
    """
    Amount, in the smallest currency unit, that was paid on the invoice outside of Zoneless.
    """
    amount_remaining: float
    """
    The difference between amount_due and amount_paid, in the smallest currency unit.
    """
    amount_shipping: float
    """
    This is the sum of all the shipping amounts.
    """
    application: Optional[str]
    """
    ID of the Connect Application that created the invoice. Expandable.
    """
    attempt_count: float
    """
    Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count.
    """
    attempted: bool
    """
    Whether an attempt has been made to pay the invoice. An invoice is not attempted until 1 hour after the invoice.created webhook, for example.
    """
    auto_advance: bool
    """
    Controls whether Zoneless performs automatic collection of the invoice. If false, the invoice's state doesn't automatically advance without an explicit action.
    """
    automatic_tax: AutomaticTax
    """
    Settings and latest results for automatic tax lookup for this invoice.
    """
    automatically_finalizes_at: Optional[float]
    """
    The time when this invoice is currently scheduled to be automatically finalized. Null if the invoice is not scheduled to finalize, or if it is no longer in draft.
    """
    billing_reason: Optional[Literal["manual", "subscription", "automatic_pending_invoice_item_invoice", "quote_accept", "subscription_create", "subscription_cycle", "subscription_threshold", "subscription_update", "upcoming"]]
    """
    Indicates the reason why the invoice was created.
    """
    collection_method: Literal["charge_automatically", "send_invoice"]
    """
    Either charge_automatically, or send_invoice. When charging automatically, Zoneless will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Zoneless will email this invoice to the customer with payment instructions.
    """
    confirmation_secret: Optional[ConfirmationSecret]
    """
    The confirmation secret associated with this invoice. Contains the client_secret of the PaymentIntent that Zoneless creates during invoice finalization. Expandable.
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Literal["usdc"]
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    custom_fields: Optional[List[CustomField]]
    """
    Custom fields displayed on the invoice.
    """
    customer: Union[str, "Customer"]
    """
    The ID of the customer to bill. Expandable.
    """
    customer_account: Optional[str]
    """
    The ID of the account representing the customer to bill.
    """
    customer_address: Optional[CustomerAddress]
    """
    The customer's address. Until the invoice is finalized, this field will equal customer.address. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_email: Optional[str]
    """
    The customer's email. Until the invoice is finalized, this field will equal customer.email. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_name: Optional[str]
    """
    The customer's name. Until the invoice is finalized, this field will equal customer.name. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_phone: Optional[str]
    """
    The customer's phone number. Until the invoice is finalized, this field will equal customer.phone. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_shipping: Optional[CustomerShipping]
    """
    The customer's shipping information. Until the invoice is finalized, this field will equal customer.shipping. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_tax_exempt: Optional[Literal["none", "exempt", "reverse"]]
    """
    The customer's tax exempt status. Until the invoice is finalized, this field will equal customer.tax_exempt. Once the invoice is finalized, this field will no longer be updated.
    """
    customer_tax_ids: Optional[List[CustomerTaxId]]
    """
    The customer's tax IDs. Until the invoice is finalized, this field will contain the same tax IDs as customer.tax_ids. Once the invoice is finalized, this field will no longer be updated.
    
    Stripe supports 100+ country-specific tax ID types; kept as a plain string here for maintainability, matching CustomerTaxId.type.
    """
    default_payment_method: Optional[str]
    """
    ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. Expandable.
    """
    default_source: Optional[str]
    """
    ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. Expandable.
    """
    default_tax_rates: List[ZonelessObject]
    """
    The tax rates applied to this invoice, if any.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.
    """
    discounts: List[Union[str, ZonelessObject]]
    """
    The discounts applied to the invoice. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.
    """
    due_date: Optional[float]
    """
    The date on which payment for this invoice is due. Null for invoices where collection_method=charge_automatically.
    """
    effective_at: Optional[float]
    """
    The date when this invoice is in effect. Same as finalized_at unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.
    """
    ending_balance: Optional[float]
    """
    Ending customer balance after the invoice is finalized. Null if the invoice has not been finalized yet.
    """
    footer: Optional[str]
    """
    Footer displayed on the invoice.
    """
    from_invoice: Optional[FromInvoice]
    """
    Details of the invoice that was cloned. See invoice revision documentation for more details.
    """
    hosted_invoice_url: Optional[str]
    """
    The URL for the hosted invoice page, which allows customers to view and pay an invoice. Null if the invoice has not been finalized yet.
    """
    invoice_pdf: Optional[str]
    """
    The link to download the PDF for the invoice. Null if the invoice has not been finalized yet.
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
    The ID of the most recent non-draft revision of this invoice. Expandable.
    """
    lines: ListObject[ZonelessObject]
    """
    The individual line items that make up the invoice. Sorted as: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    next_payment_attempt: Optional[float]
    """
    The time at which payment will next be attempted. Null for invoices where collection_method=send_invoice.
    """
    number: Optional[str]
    """
    A unique, identifying string that appears on emails sent to the customer for this invoice. Starts with the customer's unique invoice_prefix if it is specified.
    """
    on_behalf_of: Optional[str]
    """
    The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. Expandable.
    """
    parent: Optional[Parent]
    """
    The parent that generated this invoice.
    """
    payment_settings: PaymentSettings
    """
    Configuration settings for the PaymentIntent that is generated when the invoice is finalized.
    """
    payments: ListObject[ZonelessObject]
    """
    Payments for this invoice. Expandable.
    """
    period_end: float
    """
    The latest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
    """
    period_start: float
    """
    The earliest timestamp at which invoice items can be associated with this invoice. Use the line item period to get the service period for each price.
    """
    post_payment_credit_notes_amount: float
    """
    Total amount of all post-payment credit notes issued for this invoice.
    """
    pre_payment_credit_notes_amount: float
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
    The details of the cost of shipping, including the ShippingRate applied on the invoice.
    """
    shipping_details: Optional[ShippingDetails]
    """
    Shipping details for the invoice. The Invoice PDF will use shipping_details if set, otherwise the PDF will render the shipping address from the customer.
    """
    starting_balance: float
    """
    Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this will be the current customer balance. For revision invoices, this also includes any customer balance that was applied to the original invoice.
    """
    statement_descriptor: Optional[str]
    """
    Extra information about an invoice for the customer's credit card statement.
    """
    status: Optional[Literal["paid", "open", "draft", "uncollectible", "void"]]
    """
    The status of the invoice, one of draft, open, paid, uncollectible, or void.
    """
    status_transitions: StatusTransitions
    """
    The timestamps at which the invoice status was updated.
    """
    subtotal: float
    """
    Total of all subscriptions, invoice items, and prorations on the invoice before any invoice level discount or exclusive tax is applied. Item discounts are already incorporated.
    """
    subtotal_excluding_tax: Optional[float]
    """
    The integer amount in the smallest currency unit representing the subtotal of the invoice before any invoice level discount or tax is applied. Item discounts are already incorporated.
    """
    test_clock: Optional[str]
    """
    ID of the test clock this invoice belongs to. Expandable.
    """
    threshold_reason: Optional[ThresholdReason]
    """
    If billing_reason is set to subscription_threshold, this returns more information on which threshold rules triggered the invoice.
    """
    total: float
    """
    Total after discounts and taxes.
    """
    total_discount_amounts: Optional[List[TotalDiscountAmount]]
    """
    The aggregate amounts calculated per discount across all line items.
    """
    total_excluding_tax: Optional[float]
    """
    The integer amount in the smallest currency unit representing the total amount of the invoice including all discounts but excluding all tax.
    """
    total_pretax_credit_amounts: Optional[List[TotalPretaxCreditAmount]]
    """
    Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this invoice. This is a combined list of pretax credit amounts across all invoice line items.
    """
    total_taxes: Optional[List[TotalTax]]
    """
    The aggregate tax information of all line items.
    """
    transfer_data: Optional[TransferData]
    """
    The account (if any) the payment will be attributed to for tax reporting, and where funds from the payment will be transferred to.
    """
    webhooks_delivered_at: Optional[float]
    """
    Invoices are automatically paid or sent 1 hour after webhooks are delivered, or until all webhook delivery attempts have been exhausted. Tracks the time when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this is set while the invoice is being created.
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
