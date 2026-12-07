# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._customer import Customer
    from zoneless._payment_intent import PaymentIntent
    from zoneless._transfer import Transfer


class Charge(ZonelessObject):
    """
    Stripe-compatible Charge object for Zoneless. Represents a charge against a payment method / wallet.
    """
    OBJECT_NAME: ClassVar[Literal["charge"]] = "charge"
    class BillingDetails(ZonelessObject):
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

        address: Optional[Address]
        """
        Billing address.
        """
        email: Optional[str]
        """
        Email address.
        """
        name: Optional[str]
        """
        Full name.
        """
        phone: Optional[str]
        """
        Billing phone number (including extension).
        """
        tax_id: Optional[str]
        """
        Taxpayer identification number, when provided.
        """
        _inner_class_types = {"address": Address}

    class FraudDetails(ZonelessObject):
        stripe_report: Optional[Literal["fraudulent"]]
        """
        Automated fraud assessment value. If set, the value is `fraudulent`.
        
        **Note:** Field name retained for API compatibility. Prefer `user_report` for your own assessments.
        """
        user_report: Optional[Literal["fraudulent", "safe"]]
        """
        Assessment reported by you. Possible values are `safe` and `fraudulent`.
        """

    class Outcome(ZonelessObject):
        advice_code: Optional[Literal["confirm_card_data", "do_not_try_again", "try_again_later"]]
        """
        A more detailed explanation of how to proceed after a declined payment.
        """
        network_advice_code: Optional[str]
        """
        For declined charges, a code indicating advice returned by the network.
        """
        network_decline_code: Optional[str]
        """
        For declined charges, a code indicating why the charge failed.
        """
        network_status: Optional[Literal["approved_by_network", "declined_by_network", "not_sent_to_network", "reversed_after_approval"]]
        """
        Possible values are `approved_by_network`, `declined_by_network`, `not_sent_to_network`, and `reversed_after_approval`.
        """
        reason: Optional[str]
        """
        A more detailed explanation of the outcome's `type`.
        """
        risk_level: Optional[Literal["normal", "elevated", "highest", "not_assessed", "unknown"]]
        """
        Risk evaluation for the payment. Possible values are `normal`, `elevated`, `highest`, `not_assessed`, or `unknown`.
        """
        risk_score: Optional[int]
        """
        Numeric risk score between 0 and 100, when available.
        """
        rule: Optional[str]
        """
        The ID of the risk rule that matched the payment, if applicable.
        """
        seller_message: Optional[str]
        """
        A human-readable description of the outcome, intended for you (the recipient of the payment), not your customer.
        """
        type: Literal["authorized", "manual_review", "issuer_declined", "blocked", "invalid"]
        """
        Outcome type for the charge.
        """

    class PaymentMethodDetails(ZonelessObject):
        class Crypto(ZonelessObject):
            buyer_address: Optional[str]
            """
            The wallet address of the customer.
            """
            fingerprint: Optional[str]
            """
            A unique fingerprint of the crypto wallet used for this payment.
            """
            network: Optional[Literal["base", "ethereum", "polygon", "solana", "sui", "tempo"]]
            """
            The blockchain network that the transaction was sent on.
            
            **Difference from Stripe:** Zoneless settles on Solana. Other networks are accepted for schema compatibility.
            """
            token_currency: Optional[Literal["usdc", "phantom_cash", "usdg", "usdp", "usdsui", "usdt"]]
            """
            The token currency that the transaction was sent with.
            """
            transaction_hash: Optional[str]
            """
            The blockchain transaction hash of the crypto payment.
            """

        type: str
        """
        The type of transaction-specific details. For Zoneless, this is typically `crypto`. An additional hash is included with a name matching this value.
        """
        crypto: Optional[Crypto]
        """
        Snapshot of the crypto payment method used for this charge.
        """
        card: Optional[Dict[str, object]]
        """
        Opaque stub for traditional card charges.
        """
        card_present: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        ach_credit_transfer: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        ach_debit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        acss_debit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        affirm: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        afterpay_clearpay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        alipay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        alma: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        amazon_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        au_becs_debit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        bacs_debit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        bancontact: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        billie: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        bizum: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        blik: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        boleto: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        cashapp: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        customer_balance: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        eps: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        fpx: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        giropay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        grabpay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        ideal: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        interac_present: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        kakao_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        klarna: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        konbini: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        kr_card: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        link: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        mb_way: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        mobilepay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        multibanco: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        naver_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        nz_bank_account: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        oxxo: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        p24: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        pay_by_bank: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        payco: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        paynow: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        paypal: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        paypay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        payto: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        pix: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        promptpay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        revolut_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        samsung_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        satispay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        scalapay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        sepa_debit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        sofort: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        stripe_account: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        sunbit: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        swish: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        twint: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        upi: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        us_bank_account: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        wechat: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        wechat_pay: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
        """
        zip: Optional[Dict[str, object]]
        """
        Opaque stub retained for API parity.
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

    class RadarOptions(ZonelessObject):
        session: Optional[str]
        """
        A session snapshot of browser and device details used for risk assessment.
        """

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

    class TransferData(ZonelessObject):
        amount: Optional[int]
        """
        The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.
        """
        destination: Union[str, "Account"]
        """
        ID of an existing connected account to transfer funds to.
        """

    id: str
    """
    Unique identifier for the object. Zoneless charge IDs are prefixed with `ch_z_`.
    """
    object: Literal["charge"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: int
    """
    Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC). The amount value supports up to eight digits.
    """
    amount_captured: int
    """
    Amount in the smallest currency unit captured (can be less than `amount` if a partial capture was made).
    """
    amount_refunded: int
    """
    Amount in the smallest currency unit refunded (can be less than `amount` if a partial refund was issued).
    """
    application: Optional[str]
    """
    ID of the Connect application that created the charge.
    """
    application_fee: Optional[str]
    """
    The application fee (if any) for the charge.
    """
    application_fee_amount: Optional[int]
    """
    The amount of the application fee (if any) requested for the charge, in the smallest currency unit.
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    ID of the balance transaction that describes the impact of this charge on your account balance (not including refunds or disputes).
    """
    billing_details: BillingDetails
    """
    Billing information associated with the payment method at the time of the transaction.
    """
    calculated_statement_descriptor: Optional[str]
    """
    The full statement descriptor after static and dynamic portions are combined. Retained for API compatibility; USDC transfers on Solana do not display bank statement descriptors.
    
    **Difference from Stripe:** Blockchain payments have no card network statement descriptor. This field is typically `null`.
    """
    captured: bool
    """
    If the charge was created without capturing, this Boolean represents whether it is still uncaptured or has since been captured.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
    
    **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    ID of the customer this charge is for, if one exists.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    disputed: bool
    """
    Whether the charge has been disputed.
    """
    failure_balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    ID of the balance transaction that describes the reversal of the balance on your account due to payment failure.
    """
    failure_code: Optional[str]
    """
    Error code explaining the reason for charge failure, if available.
    """
    failure_message: Optional[str]
    """
    Message further explaining the reason for charge failure, if available.
    """
    fraud_details: Optional[FraudDetails]
    """
    Information on fraud assessments for the charge.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
    """
    on_behalf_of: Optional[Union[str, "Account"]]
    """
    The connected account (if any) the charge was made on behalf of without triggering an automatic transfer.
    """
    outcome: Optional[Outcome]
    """
    Details about whether the payment was accepted, and why.
    """
    paid: bool
    """
    `true` if the charge succeeded, or was successfully authorized for later capture.
    """
    payment_intent: Optional[Union[str, "PaymentIntent"]]
    """
    ID of the PaymentIntent associated with this charge, if one exists.
    """
    payment_method: Optional[str]
    """
    ID of the payment method used in this charge.
    """
    payment_method_details: Optional[PaymentMethodDetails]
    """
    Details about the payment method at the time of the transaction.
    
    **Difference from Stripe:** Zoneless charges typically use `type: "crypto"` with USDC wallet details. Other payment method hashes may appear for API compatibility but are not used for settlement.
    """
    presentment_details: Optional[PresentmentDetails]
    """
    Information about the currency presentation to the customer, including the displayed currency and amount used for conversion.
    """
    radar_options: Optional[RadarOptions]
    """
    Options used for fraud/risk assessment, when provided.
    """
    receipt_email: Optional[str]
    """
    The email address that the receipt for this charge was sent to.
    """
    receipt_number: Optional[str]
    """
    The transaction number that appears on email receipts sent for this charge. This attribute is `null` until a receipt has been sent.
    """
    receipt_url: Optional[str]
    """
    URL to view the receipt for this charge, when available.
    """
    refunded: bool
    """
    Whether the charge has been fully refunded. If the charge is only partially refunded, this attribute remains `false`.
    """
    refunds: Optional[ListObject[ZonelessObject]]
    """
    A list of refunds that have been applied to the charge.
    """
    review: Optional[str]
    """
    ID of the review associated with this charge, if one exists.
    """
    shipping: Optional[Shipping]
    """
    Shipping information for the charge.
    """
    source_transfer: Optional[Union[str, "Transfer"]]
    """
    The transfer ID which created this charge. Only present if the charge came from another Zoneless account.
    """
    statement_descriptor: Optional[str]
    """
    Text that appears as the statement descriptor for non-card charges. Retained for API compatibility; Solana USDC transfers do not display bank statement descriptors.
    """
    statement_descriptor_suffix: Optional[str]
    """
    Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.
    """
    status: Literal["pending", "failed", "succeeded"]
    """
    The status of the payment.
    """
    transfer: Optional[Union[str, "Transfer"]]
    """
    ID of the transfer to the destination account (only applicable if the charge was created using destination / transfer data).
    """
    transfer_data: Optional[TransferData]
    """
    An optional dictionary including the account to automatically transfer to as part of a destination charge.
    """
    transfer_group: Optional[str]
    """
    A string that identifies this transaction as part of a group.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    _inner_class_types = {"billing_details": BillingDetails, "fraud_details": FraudDetails, "outcome": Outcome, "payment_method_details": PaymentMethodDetails, "presentment_details": PresentmentDetails, "radar_options": RadarOptions, "shipping": Shipping, "transfer_data": TransferData}
