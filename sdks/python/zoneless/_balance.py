# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class Balance(ZonelessObject):
    """
    The Balance object represents the current balance of an account.
    
    Note: Stripe's Balance object doesn't have `id`, `account`, or `created` fields. These are Zoneless extensions for internal storage and are marked as such.
    """
    OBJECT_NAME: ClassVar[Literal["balance"]] = "balance"
    class Available(ZonelessObject):
        class SourceTypes(ZonelessObject):
            wallet: int
            """
            Amount from wallet-based payments (USDC transfers).
            
            **Difference from Stripe:** Zoneless uses `wallet` instead of Stripe's `card`, `bank_account`, and `fpx` source types.
            """

        amount: int
        """
        Balance amount in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
        """
        currency: str
        """
        Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
        
        **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
        """
        source_types: SourceTypes
        """
        Breakdown of balance by source types. For Zoneless, funds come from wallet-based USDC transfers.
        """
        _inner_class_types = {"source_types": SourceTypes}

    class Pending(ZonelessObject):
        class SourceTypes(ZonelessObject):
            wallet: int
            """
            Amount from wallet-based payments (USDC transfers).
            
            **Difference from Stripe:** Zoneless uses `wallet` instead of Stripe's `card`, `bank_account`, and `fpx` source types.
            """

        amount: int
        """
        Balance amount in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
        """
        currency: str
        """
        Three-letter currency code, in lowercase. For Zoneless, this is typically `usdc`.
        
        **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
        """
        source_types: SourceTypes
        """
        Breakdown of balance by source types. For Zoneless, funds come from wallet-based USDC transfers.
        """
        _inner_class_types = {"source_types": SourceTypes}

    id: str
    """
    Unique identifier for the balance record.
    """
    object: Literal["balance"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    account: str
    """
    The account ID this balance belongs to.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    available: List[Available]
    """
    Available funds that you can transfer or pay out. You can find the available balance for each currency in this array.
    """
    pending: List[Pending]
    """
    Funds that aren't available in the balance yet. You can find the pending balance for each currency in this array.
    """
    platform_account: str
    """
    The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
    """
    _inner_class_types = {"available": Available, "pending": Pending}
