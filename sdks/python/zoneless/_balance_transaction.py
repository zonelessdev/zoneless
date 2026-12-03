# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class BalanceTransaction(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["balance_transaction"]] = "balance_transaction"
    class FeeDetail(ZonelessObject):
        amount: float
        """
        Amount of the fee, in cents
        """
        application: Optional[str]
        """
        ID of the Connect application that earned the fee (nullable)
        """
        currency: str
        """
        Three-letter ISO currency code, in lowercase
        """
        description: Optional[str]
        """
        Description of the fee (nullable)
        """
        type: Literal["application_fee", "payment_method_passthrough_fee", "stripe_fee", "tax"]
        """
        Type of the fee: application_fee, payment_method_passthrough_fee, stripe_fee, or tax
        """

    id: str
    """
    Unique identifier for the object
    """
    object: Literal["balance_transaction"]
    """
    String representing the object's type. Always "balance_transaction"
    """
    amount: float
    """
    Gross amount of this transaction (in cents). A positive value represents funds charged to another party, and a negative value represents funds sent to another party
    """
    available_on: float
    """
    The date that the transaction's net funds become available in the balance
    """
    balance_type: Literal["issuing", "payments", "refund_and_dispute_prefunding"]
    """
    The balance that this transaction impacts
    """
    created: float
    """
    Unix timestamp in seconds when the transaction was created
    """
    currency: str
    """
    Three-letter ISO currency code, in lowercase
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users (nullable)
    """
    fee: float
    """
    Fees (in cents) paid for this transaction. Represented as a positive integer when assessed
    """
    fee_details: List[FeeDetail]
    """
    Detailed breakdown of fees (in cents) paid for this transaction
    """
    net: float
    """
    Net impact to the account balance (in cents). A positive value represents incrementing the balance, and a negative value decrementing it. Calculated as amount - fee
    """
    reporting_category: str
    """
    Learn more about how reporting categories can help you understand balance transactions from an accounting perspective
    """
    source: Optional[str]
    """
    The ID of the source object for this transaction (nullable)
    """
    status: Literal["pending", "available"]
    """
    The transaction's net funds status, which is either available or pending
    """
    type: Literal["application_fee", "stripe_fee", "adjustment", "advance", "advance_funding", "anticipation_repayment", "application_fee_refund", "charge", "connect_collection_transfer", "contribution", "payment", "payment_failure_refund", "payment_refund", "payment_reversal", "payout", "payout_cancel", "payout_failure", "refund", "refund_failure", "reserve_transaction", "reserved_funds", "stripe_fx_fee", "tax_fee", "topup", "topup_reversal", "transfer", "transfer_cancel", "transfer_failure", "transfer_refund"]
    """
    Transaction type
    """
    account: str
    """
    The account ID this balance transaction belongs to.
    
    - Not in Stripe API, used for internal storage.
    """
    metadata: Dict[str, str]
    """
    Metadata key-value pairs.
    
    - Not in Stripe API, used for internal storage.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For platform's own resources, this equals the account field (self-referential).
    """
    _inner_class_types = {"fee_details": FeeDetail}
