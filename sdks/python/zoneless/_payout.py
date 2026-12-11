# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._external_wallet import ExternalWallet


class Payout(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["payout"]] = "payout"
    class Metadata(ZonelessObject):
        blockchain_tx: str
        """
        Signature of the on-chain transaction that paid the payout.
        """
        network: str
        """
        The blockchain network the payout was sent on.
        """
        viewer_url: str
        """
        URL of the transaction in a block explorer.
        """
        gas_fee: float
        """
        The network fee paid for the transaction.
        """
        gas_fee_currency: str
        """
        The currency the network fee was paid in.
        """

    id: str
    """
    Unique identifier for the object. Zoneless payout IDs are prefixed with `po_z_`.
    """
    object: Literal["payout"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    account: str
    """
    The connected account ID this payout belongs to.
    """
    amount: int
    """
    The amount (in cents) that transfers to the connected account's wallet.
    """
    arrival_date: int
    """
    Date when the payout arrived at the destination wallet. Until the payout is paid, this is the time it was created.
    
    **Difference from Stripe:** Stripe payouts can take days to arrive at a bank account. Zoneless payouts on Solana typically complete within seconds.
    """
    automatic: bool
    """
    Returns `true` if the payout is created by an automated payout schedule and `false` if it's requested manually via the API.
    """
    balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    ID of the balance transaction that describes the impact of this payout on the connected account's balance.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: str
    """
    Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
    
    **Difference from Stripe:** Stripe uses ISO currency codes like `usd`. Zoneless uses `usdc` for USDC stablecoin payouts.
    """
    description: Optional[str]
    """
    An arbitrary string attached to the object. Often useful for displaying to users.
    """
    destination: Union[str, "ExternalWallet"]
    """
    ID of the external wallet the payout is sent to.
    
    **Difference from Stripe:** Stripe's destination is a bank account or card ID. Zoneless uses an external wallet ID (`wa_z_` prefix) representing a Solana wallet address.
    """
    failure_balance_transaction: Optional[Union[str, "BalanceTransaction"]]
    """
    ID of the balance transaction that returns the amount of this payout to the balance, if the payout failed or was canceled.
    """
    failure_code: Optional[Literal["account_closed", "account_frozen", "could_not_process", "declined", "insufficient_funds", "invalid_account_number", "invalid_currency", "wallet_not_found", "sanctioned_address", "blockchain_error"]]
    """
    Error code that provides a reason for a payout failure, if available.
    """
    failure_message: Optional[str]
    """
    Message that provides the reason for a payout failure, if available.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    metadata: Metadata
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    After a successful payout, this object also holds the details of the blockchain transaction: `network`, `blockchain_tx`, `viewer_url`, `gas_fee` and `gas_fee_currency`.
    """
    method: Literal["standard", "instant"]
    """
    The method used to send this payout.
    
    **Difference from Stripe:** Zoneless defaults to `instant` since Solana transactions settle in seconds. Stripe defaults to `standard` for bank transfers.
    """
    source_type: Literal["wallet"]
    """
    The source balance this payout came from. Always `wallet` for Zoneless.
    
    **Difference from Stripe:** Stripe uses `card`, `bank_account`, or `fpx`. Zoneless uses `wallet` representing the USDC balance.
    """
    statement_descriptor: Optional[str]
    """
    Extra information about the payout for internal reference. This is stored for record-keeping but does not appear on blockchain transactions.
    
    **Difference from Stripe:** Bank statement descriptors don't apply to blockchain transactions. This field is retained for API compatibility.
    """
    status: Literal["pending", "processing", "in_transit", "paid", "failed", "canceled"]
    """
    Current status of the payout.
    """
    type: Literal["wallet"]
    """
    The destination type. Always `wallet` for Zoneless USDC payouts.
    
    **Difference from Stripe:** Stripe uses `bank_account` or `card`. Zoneless uses `wallet` for Solana wallets.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
    _inner_class_types = {"metadata": Metadata}
