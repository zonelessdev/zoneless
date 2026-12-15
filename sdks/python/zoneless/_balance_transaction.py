# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._charge import Charge
    from zoneless._payout import Payout
    from zoneless._refund import Refund
    from zoneless._topup import Topup
    from zoneless._transfer import Transfer


class BalanceTransaction(ZonelessObject):
    """
    Represents funds moving through an account balance.
    """
    OBJECT_NAME: ClassVar[Literal["balance_transaction"]] = "balance_transaction"
    class FeeDetail(ZonelessObject):
        amount: int
        """
        Amount of the fee, in cents.
        """
        application: Optional[str]
        """
        ID of the platform application that earned the fee.
        """
        currency: str
        """
        Currency code, in lowercase. For Zoneless, this is `usdc`.
        """
        description: Optional[str]
        """
        An arbitrary string attached to the object. Often useful for displaying to users.
        """
        type: Literal["application_fee", "payment_method_passthrough_fee", "stripe_fee", "tax"]
        """
        Type of the fee: `application_fee`, `payment_method_passthrough_fee`, `platform_fee`, or `tax`.
        """

    id: str
    """
    Unique identifier for the object. Zoneless balance transaction IDs are prefixed with `txn_z_`.
    """
    object: Literal["balance_transaction"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: int
    """
    Gross amount of this transaction (in cents). A positive value represents funds received, and a negative value represents funds sent to another party.
    """
    available_on: int
    """
    The date that the transaction's net funds become available in the Zoneless balance.
    """
    balance_type: Literal["issuing", "payments", "refund_and_dispute_prefunding"]
    """
    The balance that this transaction impacts. For most Zoneless transactions, this is `payments`.
    
    **Difference from Stripe:** Zoneless only uses the `payments` balance type. Stripe's `issuing` and `refund_and_dispute_prefunding` types are not applicable.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Currency code, in lowercase. For Zoneless, this is `usdc`.
    
    **Difference from Stripe:** Always `usdc` instead of fiat currency codes like `usd`.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    fee: int
    """
    Fees (in cents) paid for this transaction. Represented as a positive integer when assessed.
    """
    fee_details: List[FeeDetail]
    """
    Detailed breakdown of fees (in cents) paid for this transaction.
    """
    net: int
    """
    Net impact to your Zoneless balance (in cents). A positive value represents incrementing a balance, and a negative value decrementing a balance. You can calculate the net impact of a transaction on a balance by `amount` - `fee`.
    """
    reporting_category: str
    """
    A category that helps you understand balance transactions from an accounting perspective. Common values include `transfer`, `transfer_reversal`, `payout`, and `topup`.
    """
    source: Optional[Union[ZonelessObject, "Charge", "Payout", "Refund", "Topup", "Transfer"]]
    """
    The ID of the object that this transaction relates to (e.g., a Charge, Transfer, Payout, Refund, or TopUp).
    """
    status: Literal["available", "pending"]
    """
    The transaction's net funds status in the Zoneless balance.
    """
    type: Literal["adjustment", "advance", "advance_funding", "anticipation_repayment", "application_fee", "application_fee_refund", "charge", "connect_collection_transfer", "contribution", "payment", "payment_failure_refund", "payment_refund", "payment_reversal", "payout", "payout_cancel", "payout_failure", "refund", "refund_failure", "reserve_transaction", "reserved_funds", "stripe_fee", "stripe_fx_fee", "tax_fee", "topup", "topup_reversal", "transfer", "transfer_cancel", "transfer_failure", "transfer_refund"]
    """
    Transaction type. The most common types for Zoneless are `transfer`, `payout`, and `topup`.
    """
    account: str
    """
    The account ID this balance transaction belongs to.
    """
    metadata: Dict[str, str]
    """
    Metadata key-value pairs.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
    _inner_class_types = {"fee_details": FeeDetail}
