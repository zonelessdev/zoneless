# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._subscription import Subscription


class Customer(ZonelessObject):
    """
    Stripe-compatible Customer object for Zoneless. Represents a customer of the business.
    """
    OBJECT_NAME: ClassVar[Literal["customer"]] = "customer"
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

    class InvoiceSettings(ZonelessObject):
        class CustomField(ZonelessObject):
            name: str
            """
            The name of the custom field.
            """
            value: str
            """
            The value of the custom field.
            """

        class RenderingOptions(ZonelessObject):
            amount_tax_display: Optional[str]
            """
            How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
            """
            template: Optional[str]
            """
            ID of the invoice rendering template to be used for this customer's invoices. If set, the template will be used on all invoices for this customer unless a template is set directly on the invoice.
            """

        custom_fields: Optional[List[CustomField]]
        """
        Default custom fields to be displayed on invoices for this customer.
        """
        default_payment_method: Optional[str]
        """
        ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.
        """
        footer: Optional[str]
        """
        Default footer to be displayed on invoices for this customer.
        """
        rendering_options: Optional[RenderingOptions]
        """
        Default options for invoice PDF rendering for this customer.
        """
        _inner_class_types = {"custom_fields": CustomField, "rendering_options": RenderingOptions}

    class Shipping(ZonelessObject):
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

    class Tax(ZonelessObject):
        class Location(ZonelessObject):
            country: Optional[str]
            """
            The identified tax country of the customer.
            """
            source: Optional[str]
            """
            The data source used to infer the customer's location.
            """
            state: Optional[str]
            """
            The identified tax state, county, province, or region of the customer.
            """

        automatic_tax: Literal["failed", "not_collecting", "supported", "unrecognized_location"]
        """
        Surfaces if automatic tax computation is possible given the current customer location information.
        """
        ip_address: Optional[str]
        """
        A recent IP address of the customer used for tax reporting and tax location inference.
        """
        location: Optional[Location]
        """
        The identified tax location of the customer.
        """
        provider: Literal["zoneless"]
        """
        The tax calculation provider used for location resolution.
        
        **Difference from Stripe:** Stripe supports third-party tax providers. Zoneless doesn't, so this is always `zoneless`.
        """
        _inner_class_types = {"location": Location}

    id: str
    """
    Unique identifier for the object. Zoneless customer IDs are prefixed with `cus_z_`.
    """
    object: Literal["customer"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    address: Optional[Address]
    """
    The customer's address.
    """
    balance: int
    """
    The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Zoneless hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see `invoice_credit_balance`.
    """
    business_name: Optional[str]
    """
    The customer's business name. The maximum length is 150 characters.
    """
    cash_balance: Optional[ZonelessObject]
    """
    The current funds being held on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The `settings.reconciliation_mode` field describes if these funds apply to these payment intents manually or automatically.
    
    **Difference from Stripe:** Stripe's cash balance can hold any supported fiat currency. Zoneless cash balances are always denominated in USDC.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Optional[str]
    """
    Three-letter ISO code for the currency the customer can be charged in for recurring billing purposes.
    
    **Difference from Stripe:** Zoneless only settles in `usdc`, so this field is either `null` or `usdc`.
    """
    customer_account: Optional[str]
    """
    The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.
    """
    default_source: Optional[str]
    """
    ID of the default payment source for the customer. If you use payment methods created through the PaymentMethods API, see the `invoice_settings.default_payment_method` field instead.
    
    **Difference from Stripe:** Stripe's default source is a bank account or card ID. Zoneless's default source is a linked Solana wallet ID (`src_z_` prefix).
    """
    delinquent: Optional[bool]
    """
    Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the invoice's `due_date` will set this field to true.
    
    If an invoice becomes uncollectible by dunning, `delinquent` doesn't reset to false.
    
    If you care whether the customer has paid their most recent subscription invoice, use `subscription.status` instead.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    discount: Optional[ZonelessObject]
    """
    Describes the current discount active on the customer, if there is one.
    """
    email: Optional[str]
    """
    The customer's email address.
    """
    individual_name: Optional[str]
    """
    The customer's individual name. The maximum length is 150 characters.
    """
    invoice_credit_balance: Dict[str, int]
    """
    The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. Keyed by three-letter currency code.
    """
    invoice_prefix: Optional[str]
    """
    The prefix for the customer used to generate unique invoice numbers.
    """
    invoice_settings: InvoiceSettings
    """
    The customer's default invoice settings.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    name: Optional[str]
    """
    The customer's full name or business name.
    """
    next_invoice_sequence: Optional[int]
    """
    The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.
    """
    phone: Optional[str]
    """
    The customer's phone number.
    """
    preferred_locales: Optional[List[str]]
    """
    The customer's preferred locales (languages), ordered by preference.
    """
    shipping: Optional[Shipping]
    """
    Mailing and shipping address for the customer. Appears on invoices emailed to this customer.
    """
    sources: Optional[ListObject[ZonelessObject]]
    """
    The customer's payment sources, if any.
    
    For Zoneless these represent linked wallets, equivalent to Stripe's bank account sources.
    """
    subscriptions: Optional[ListObject["Subscription"]]
    """
    The customer's current subscriptions, if any.
    """
    tax: Tax
    """
    Tax details for the customer.
    """
    tax_exempt: Optional[Literal["exempt", "none", "reverse"]]
    """
    Describes the customer's tax exemption status, which is none, exempt, or reverse. When set to reverse, invoice and receipt PDFs include the following text: "Reverse charge".
    """
    tax_ids: Optional[ListObject[ZonelessObject]]
    """
    The customer's tax IDs.
    """
    test_clock: Optional[str]
    """
    ID of the test clock that this customer belongs to.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"address": Address, "invoice_settings": InvoiceSettings, "shipping": Shipping, "tax": Tax}
