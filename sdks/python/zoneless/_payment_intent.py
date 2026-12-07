# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._charge import Charge
    from zoneless._customer import Customer
    from zoneless._payment_intent_amount_details_line_item import PaymentIntentAmountDetailsLineItem


class PaymentIntent(ZonelessObject):
    """
    Stripe-compatible Payment Intent object for Zoneless. Represents a payment intent.
    """
    OBJECT_NAME: ClassVar[Literal["payment_intent"]] = "payment_intent"
    class AutomaticPaymentMethods(ZonelessObject):
        allow_redirects: Optional[Literal["never", "always"]]
        """
        Controls whether this PaymentIntent accepts redirect-based payment methods. Redirect methods may require a `return_url` when confirming.
        """
        enabled: bool
        """
        Whether compatible payment methods are calculated automatically.
        """

    class LastPaymentError(ZonelessObject):
        advice_code: Optional[str]
        """
        A short string indicating how to proceed with the error, when one is available.
        """
        charge: Optional[str]
        """
        The ID of the failed charge, when applicable.
        """
        code: Optional[str]
        """
        For some errors that can be handled programmatically, a short error code.
        """
        decline_code: Optional[str]
        """
        A short string indicating why the payment was declined, when available.
        """
        doc_url: Optional[str]
        """
        A URL with more information about the reported error code.
        """
        message: Optional[str]
        """
        A human-readable message providing more details about the error.
        """
        network_advice_code: Optional[str]
        """
        An advice code from the payment network, when one is available.
        """
        network_decline_code: Optional[str]
        """
        A decline code from the payment network, when one is available.
        """
        param: Optional[str]
        """
        If the error is parameter-specific, the parameter related to the error.
        """
        payment_method: Optional[Dict[str, object]]
        """
        The PaymentMethod object for errors returned on a request involving a PaymentMethod.
        """
        payment_method_type: Optional[str]
        """
        If the error is specific to a payment method type, the type that had a problem.
        """
        source: Optional[Dict[str, object]]
        """
        Legacy Sources API; safe to leave opaque.
        """
        type: Literal["api_error", "card_error", "idempotency_error", "invalid_request_error"]
        """
        The type of error returned.
        """

    class NextAction(ZonelessObject):
        class RedirectToUrl(ZonelessObject):
            return_url: Optional[str]
            """
            If the customer does not exit their browser while authenticating, they are redirected here after completion.
            """
            url: Optional[str]
            """
            The URL you must redirect your customer to in order to authenticate the payment.
            """

        type: str
        """
        Type of the next action to perform. Refer to the other child attributes under `next_action` for available values (for example, `redirect_to_url`).
        """
        redirect_to_url: Optional[RedirectToUrl]
        """
        Contains instructions for authenticating a payment by redirecting your customer to another page or application.
        """
        use_stripe_sdk: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        _inner_class_types = {"redirect_to_url": RedirectToUrl}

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
        Shipping address.
        """
        carrier: Optional[str]
        """
        The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.
        """
        name: str
        """
        Recipient name.
        """
        phone: Optional[str]
        """
        Recipient phone (including extension).
        """
        tracking_number: Optional[str]
        """
        The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.
        """
        _inner_class_types = {"address": Address}

    class AmountDetails(ZonelessObject):
        class Shipping(ZonelessObject):
            amount: int
            """
            The cost of shipping in the smallest currency unit.
            """
            from_postal_code: str
            """
            Postal code of where the good is being shipped from.
            """
            to_postal_code: str
            """
            Postal code of where the good is being shipped to.
            """

        class Tax(ZonelessObject):
            total_tax_amount: int
            """
            The total amount of tax on the transaction in the smallest currency unit.
            """

        tip: Dict[str, object]
        """
        Portion of the amount that corresponds to a tip.
        """
        discount_amount: int
        """
        The total discount applied on the transaction in the smallest currency unit.
        """
        enforce_arithmetic_validation: bool
        """
        Whether arithmetic validation errors fail the request. When `false`, they are returned in the response without failing it.
        """
        line_items: List["PaymentIntentAmountDetailsLineItem"]
        """
        A list of line items for products in the PaymentIntent. Maximum of 200 line items.
        """
        shipping: Shipping
        """
        Contains information about the shipping portion of the amount.
        """
        tax: Tax
        """
        Contains information about the tax portion of the amount.
        """
        _inner_class_types = {"shipping": Shipping, "tax": Tax}

    class Hooks(ZonelessObject):
        class Inputs(ZonelessObject):
            class Tax(ZonelessObject):
                calculation: str
                """
                The TaxCalculation ID.
                """

            tax: Optional[Tax]
            """
            Tax arguments.
            """
            _inner_class_types = {"tax": Tax}

        inputs: Optional[Inputs]
        """
        Arguments passed into automations.
        """
        _inner_class_types = {"inputs": Inputs}

    class ManagedPayments(ZonelessObject):
        enabled: bool
        """
        Whether managed payments is enabled for this transaction.
        """

    class PaymentDetails(ZonelessObject):
        customer_reference: Optional[str]
        """
        A unique value to identify the customer.
        """
        order_reference: Optional[str]
        """
        A unique value assigned by the business to identify the transaction.
        """

    class PaymentMethodConfigurationDetails(ZonelessObject):
        id: str
        """
        ID of the payment method configuration used.
        """
        parent: Optional[str]
        """
        ID of the parent payment method configuration used.
        """

    class PaymentMethodOptions(ZonelessObject):
        class Crypto(ZonelessObject):
            setup_future_usage: Optional[Literal["none"]]
            """
            Indicates that you intend to make future payments with this PaymentIntent's payment method.
            """

        crypto: Optional[Crypto]
        """
        Configuration applied to crypto (USDC wallet) payment attempts.
        """
        _inner_class_types = {"crypto": Crypto}

    class PresentmentDetails(ZonelessObject):
        presentment_amount: int
        """
        Amount intended to be collected, denominated in `presentment_currency`.
        """
        presentment_currency: str
        """
        Currency presented to the customer during payment.
        """

    class Processing(ZonelessObject):
        class Card(ZonelessObject):
            class CustomerNotification(ZonelessObject):
                approval_requested: Optional[bool]
                """
                Whether customer approval has been requested for this payment.
                """
                completes_at: Optional[int]
                """
                If customer approval is required, the time by which the customer must approve.
                """

            customer_notification: Optional[CustomerNotification]
            """
            Details of a notification asking the customer to approve the payment.
            """
            _inner_class_types = {"customer_notification": CustomerNotification}

        card: Optional[Card]
        """
        Card-specific processing details. Retained for API parity.
        """
        type: Literal["card"]
        """
        The type of the payment method for which payment is in the `processing` state.
        """
        _inner_class_types = {"card": Card}

    class TransferData(ZonelessObject):
        class PaymentData(ZonelessObject):
            description: Optional[str]
            """
            An arbitrary string attached to the destination payment.
            """
            metadata: Optional[Dict[str, str]]
            """
            Set of key-value pairs attached to the destination payment.
            """

        amount: Optional[int]
        """
        The amount transferred to the destination account. Defaults to the entire payment amount when omitted.
        """
        description: Optional[str]
        """
        An arbitrary string attached to the transfer.
        """
        destination: Union[str, "Account"]
        """
        The account the payment is attributed to for tax reporting, and where funds are transferred after payment success.
        """
        metadata: Optional[Dict[str, str]]
        """
        Set of key-value pairs attached to the transfer.
        """
        payment_data: Optional[PaymentData]
        """
        Data used to populate the destination payment.
        """
        _inner_class_types = {"payment_data": PaymentData}

    id: str
    """
    Unique identifier for the object. Zoneless PaymentIntent IDs are prefixed with `pi_z_`.
    """
    amount: int
    """
    Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). Supports up to eight digits.
    """
    automatic_payment_methods: Optional[AutomaticPaymentMethods]
    """
    Settings that automatically enable compatible payment methods for this PaymentIntent.
    """
    client_secret: Optional[str]
    """
    The client secret of this PaymentIntent. Used for client-side retrieval with a publishable key. Do not store, log, or expose it to anyone other than the customer. Use TLS on any page that includes the client secret.
    """
    currency: str
    """
    Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
    
    **Difference from Stripe:** Zoneless settles in USDC on Solana rather than fiat currencies.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.
    """
    customer_account: Optional[str]
    """
    ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    last_payment_error: Optional[LastPaymentError]
    """
    The payment error encountered in the previous confirmation attempt. Cleared if the PaymentIntent is later updated.
    """
    latest_charge: Optional[Union[str, "Charge"]]
    """
    ID of the latest Charge created by this PaymentIntent. `null` until confirmation is attempted.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
    """
    next_action: Optional[NextAction]
    """
    If present, describes the actions your customer must take to complete the payment—for example, approving a wallet transfer.
    """
    payment_method: Optional[str]
    """
    ID of the payment method used in this PaymentIntent.
    """
    receipt_email: Optional[str]
    """
    Email address that the receipt for the resulting payment will be sent to.
    """
    setup_future_usage: Optional[Literal["off_session", "on_session"]]
    """
    Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer, the payment method can attach after confirmation.
    """
    shipping: Optional[Shipping]
    """
    Shipping information for this PaymentIntent.
    """
    statement_descriptor: Optional[str]
    """
    Text retained for API compatibility as a statement descriptor. Solana USDC transfers do not display bank statement descriptors.
    """
    statement_descriptor_suffix: Optional[str]
    """
    Suffix retained for API compatibility with statement descriptors. Blockchain transfers do not display bank statement descriptors.
    """
    status: Literal["canceled", "processing", "requires_action", "requires_capture", "requires_confirmation", "requires_payment_method", "succeeded"]
    """
    Status of this PaymentIntent.
    """
    object: Literal["payment_intent"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount_capturable: int
    """
    Amount that can be captured from this PaymentIntent.
    """
    amount_details: Optional[AmountDetails]
    """
    Provides industry-specific information about the amount.
    """
    amount_received: int
    """
    Amount that this PaymentIntent has collected.
    """
    application: Optional[str]
    """
    ID of the Connect application that created the PaymentIntent.
    """
    application_fee_amount: Optional[int]
    """
    The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured.
    """
    canceled_at: Optional[int]
    """
    Populated when `status` is `canceled`. Measured in seconds since the Unix epoch.
    """
    cancellation_reason: Optional[Literal["automatic", "abandoned", "duplicate", "expired", "failed_invoice", "fraudulent", "requested_by_customer", "void_invoice"]]
    """
    Reason for cancellation of this PaymentIntent, either user-provided or generated internally.
    """
    capture_method: Literal["manual", "automatic", "automatic_async"]
    """
    Controls when funds are captured from the customer's account.
    """
    confirmation_method: Literal["manual", "automatic"]
    """
    Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    excluded_payment_method_types: Optional[List[str]]
    """
    The list of payment method types to exclude from use with this payment.
    """
    hooks: Optional[Hooks]
    """
    Automations to run during the PaymentIntent lifecycle.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.
    """
    managed_payments: Optional[ManagedPayments]
    """
    Settings for managed payments.
    """
    on_behalf_of: Optional[Union[str, "Account"]]
    """
    The connected account that is the settlement merchant for this payment, when using Connect.
    """
    payment_details: Optional[PaymentDetails]
    """
    Payment details for this PaymentIntent.
    """
    payment_method_configuration_details: Optional[PaymentMethodConfigurationDetails]
    """
    Information about the payment method configuration used for this PaymentIntent.
    """
    payment_method_options: Optional[PaymentMethodOptions]
    """
    Payment-method-specific configuration for this PaymentIntent.
    
    **Difference from Stripe:** Zoneless exposes only the `crypto` options bag for USDC wallet payments.
    """
    payment_method_types: List[str]
    """
    The list of payment method types that this PaymentIntent is allowed to use. For Zoneless, this is typically `crypto`.
    
    **Difference from Stripe:** Zoneless currently accepts `crypto` (USDC on Solana) rather than cards or other fiat rails.
    """
    presentment_details: Optional[PresentmentDetails]
    """
    Information about the currency presentation to the customer, including the displayed currency and amount.
    """
    processing: Optional[Processing]
    """
    If present, describes the processing state of the payment.
    """
    review: Optional[str]
    """
    ID of the review associated with this PaymentIntent, if any.
    """
    shared_payment_granted_token: Optional[str]
    """
    ID of the shared payment token granted for use with this PaymentIntent.
    """
    transfer_data: Optional[TransferData]
    """
    The data that automatically creates a Transfer after the payment finalizes. Used with connected accounts.
    """
    transfer_group: Optional[str]
    """
    A string that identifies the resulting payment as part of a group.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    _inner_class_types = {"automatic_payment_methods": AutomaticPaymentMethods, "last_payment_error": LastPaymentError, "next_action": NextAction, "shipping": Shipping, "amount_details": AmountDetails, "hooks": Hooks, "managed_payments": ManagedPayments, "payment_details": PaymentDetails, "payment_method_configuration_details": PaymentMethodConfigurationDetails, "payment_method_options": PaymentMethodOptions, "presentment_details": PresentmentDetails, "processing": Processing, "transfer_data": TransferData}
