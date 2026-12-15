# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._charge import Charge
    from zoneless._customer import Customer
    from zoneless._payment_intent import PaymentIntent


class Refund(ZonelessObject):
    """
    Represents money on its way back to the wallet that paid a charge.
    """
    OBJECT_NAME: ClassVar[Literal["refund"]] = "refund"
    class DestinationDetails(ZonelessObject):
        class Crypto(ZonelessObject):
            reference: Optional[str]
            """
            The signature of the Solana transaction that sends the refund. It is `null` until you broadcast the transaction.
            """
            wallet_address: str
            """
            The address of the wallet the refund is sent to, which is the wallet that paid.
            """

        type: Literal["crypto"]
        """
        The type of destination. For Zoneless, this is `crypto`.
        """
        crypto: Crypto
        """
        The details of a refund sent to a wallet.
        """
        _inner_class_types = {"crypto": Crypto}

    class NextAction(ZonelessObject):
        type: Literal["sign_transaction"]
        """
        The type of action. For Zoneless, this is `sign_transaction`.
        """

    id: str
    """
    Unique identifier for the object. Zoneless refund IDs are prefixed with `re_z_`.
    """
    object: Literal["refund"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    amount: int
    """
    The amount of the refund, in cents.
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    The balance transaction that took the amount of the refund off your balance.
    """
    charge: Union[str, "Charge"]
    """
    The ID of the charge that is refunded.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Currency code, in lowercase. For Zoneless, this is `usdc`.
    """
    customer: Optional[Union[str, "Customer"]]
    """
    The ID of the customer whose payment is refunded, if the charge has one.
    """
    destination_details: DestinationDetails
    """
    Where the refund is sent, and the transaction that sends it.
    """
    failure_balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    The balance transaction that put the amount back on your balance, after the refund failed or was canceled.
    """
    failure_reason: Optional[Literal["declined", "merchant_request"]]
    """
    Why the refund did not reach the customer, if it failed or was canceled.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    next_action: Optional[NextAction]
    """
    What you have to do for the refund to be sent, while its status is `requires_action`.
    """
    payment_intent: Optional[Union[str, "PaymentIntent"]]
    """
    The ID of the PaymentIntent that is refunded, if the charge has one.
    """
    payment_method: Optional[str]
    """
    The ID of the payment method that paid the charge, if it has one.
    """
    pending_reason: Optional[Literal["processing"]]
    """
    Why the refund is `pending`.
    """
    reason: Optional[Literal["duplicate", "fraudulent", "requested_by_customer"]]
    """
    Why the payment was refunded, if you gave a reason.
    """
    receipt_number: Optional[str]
    """
    The number of the refund on the receipts that are emailed for it.
    """
    source_transfer_reversal: Optional[str]
    """
    The transfer reversal that goes with the refund, if the charge came from another account.
    """
    status: Literal["canceled", "failed", "pending", "requires_action", "succeeded"]
    """
    The status of the refund.
    """
    transfer_reversal: Optional[str]
    """
    The transfer reversal that goes with the refund, if it took a transfer back.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    _inner_class_types = {"destination_details": DestinationDetails, "next_action": NextAction}
