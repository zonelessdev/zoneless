# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class InvoicePayParams(TypedDict):
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    forgive: NotRequired[bool]
    """
    When the source used to pay the invoice has insufficient funds, `forgive=true` attempts a charge for the full amount available on the source, up to the amount needed to fully pay the invoice. `forgive=false` fails the charge if the source hasn't been pre-funded with the right amount. Defaults to `false`.
    """
    mandate: NotRequired[str]
    """
    ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the `payment_method` param or the invoice's `default_payment_method` or `default_source`, if set.
    """
    off_session: NotRequired[bool]
    """
    Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `true` (off-session).
    """
    paid_out_of_band: NotRequired[bool]
    """
    Whether the invoice is paid outside of Zoneless. This results in no on-chain collection being made. Defaults to `false`.
    """
    payment_method: NotRequired[str]
    """
    A PaymentMethod to be charged. The PaymentMethod must belong to the customer associated with the invoice being paid.
    """
    settlement_signature: NotRequired[str]
    """
    When set, skips on-chain collection and records settlement with this Solana transaction signature (for example, when checkout already collected the first period).
    """
    source: NotRequired[str]
    """
    A payment source to be charged. The source must belong to the customer associated with the invoice being paid.
    """
