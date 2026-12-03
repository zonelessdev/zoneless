# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class ExternalWallet(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["wallet"]] = "wallet"
    class FutureRequirements(ZonelessObject):
        class Error(ZonelessObject):
            code: str
            """
            The error code.
            """
            reason: str
            """
            A human-readable description of the error.
            """
            requirement: str
            """
            The field that needs to be fixed.
            """

        currently_due: Optional[List[str]]
        """
        Fields that need to be resolved to keep the wallet enabled.
        """
        errors: Optional[List[Error]]
        """
        Details about validation and verification failures.
        """
        past_due: Optional[List[str]]
        """
        Fields that haven't been resolved by the deadline.
        """
        pending_verification: Optional[List[str]]
        """
        Fields that are being reviewed.
        """
        _inner_class_types = {"errors": Error}

    class Requirements(ZonelessObject):
        class Error(ZonelessObject):
            code: str
            """
            The error code.
            """
            reason: str
            """
            A human-readable description of the error.
            """
            requirement: str
            """
            The field that needs to be fixed.
            """

        currently_due: Optional[List[str]]
        """
        Fields that need to be resolved to keep the wallet enabled.
        """
        errors: Optional[List[Error]]
        """
        Details about validation and verification failures.
        """
        past_due: Optional[List[str]]
        """
        Fields that haven't been resolved by the deadline.
        """
        pending_verification: Optional[List[str]]
        """
        Fields that are being reviewed.
        """
        _inner_class_types = {"errors": Error}

    id: str
    """
    Unique identifier for the object. Zoneless external wallet IDs are prefixed with `wa_z_`.
    """
    object: Literal["wallet"]
    """
    String representing the object's type. Objects of the same type share the same value. Always `wallet`.
    
    **Difference from Stripe:** Stripe returns `bank_account`. Zoneless returns `wallet` for Solana wallets.
    """
    account: Optional[str]
    """
    The Zoneless account this wallet belongs to.
    """
    account_holder_name: Optional[str]
    """
    The name of the person or business that owns the wallet.
    """
    account_holder_type: Optional[Literal["individual", "company"]]
    """
    The type of entity that holds the wallet.
    """
    available_payout_methods: Optional[List[Literal["instant", "standard"]]]
    """
    A set of available payout methods for this wallet. Only values from this set should be passed as the `method` when creating a payout.
    
    **Difference from Stripe:** Solana transactions are inherently fast, so `instant` is always available.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    country: str
    """
    Two-letter ISO code representing the country of the wallet holder.
    """
    currency: str
    """
    Three-letter currency code representing the currency for payouts. For Zoneless, this is typically `usdc`.
    
    **Difference from Stripe:** Stripe uses ISO currency codes like `usd`. Zoneless uses `usdc` for USDC stablecoin.
    """
    customer: Optional[str]
    """
    The ID of the customer that the wallet is associated with, if applicable.
    """
    default_for_currency: Optional[bool]
    """
    Whether this wallet is the default external account for its currency. When creating a payout without specifying a destination, the default wallet is used.
    """
    fingerprint: Optional[str]
    """
    Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same.
    """
    future_requirements: Optional[FutureRequirements]
    """
    Information about upcoming new requirements for the wallet.
    """
    last4: str
    """
    The last four characters of the wallet address.
    
    **Difference from Stripe:** Stripe shows last 4 digits of bank account. Zoneless shows last 4 characters of the Solana wallet address.
    """
    metadata: Optional[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    network: str
    """
    The blockchain network this wallet is on. Currently always `solana`.
    """
    requirements: Optional[Requirements]
    """
    Information about the requirements for the wallet, including what information needs to be collected.
    """
    status: Literal["new", "validated", "verified", "verification_failed", "errored", "archived"]
    """
    The status of the wallet.
    
    **Difference from Stripe:** Stripe has additional statuses like `tokenized_account_number_deactivated` which don't apply to crypto wallets.
    """
    wallet_address: str
    """
    The full Solana wallet address where USDC payouts are sent.
    
    The address takes the place of a bank account's `account_number` and `routing_number`. Solana addresses are typically 32 to 44 characters.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"future_requirements": FutureRequirements, "requirements": Requirements}
