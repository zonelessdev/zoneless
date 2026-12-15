# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._balance import Balance
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._charge import Charge
    from zoneless._coupon import Coupon
    from zoneless._customer import Customer
    from zoneless._external_wallet import ExternalWallet
    from zoneless._invoice import Invoice
    from zoneless._invoice_item import InvoiceItem
    from zoneless._payment_intent import PaymentIntent
    from zoneless._payment_link import PaymentLink
    from zoneless._payout import Payout
    from zoneless._person import Person
    from zoneless._price import Price
    from zoneless._product import Product
    from zoneless._promotion_code import PromotionCode
    from zoneless._refund import Refund
    from zoneless._subscription import Subscription
    from zoneless._tax_id import TaxId
    from zoneless._topup import Topup
    from zoneless._transfer import Transfer
    from zoneless._transfer_reversal import TransferReversal
    from zoneless.checkout._session import Session
    from zoneless.identity._verification_session import VerificationSession


class Event(ZonelessObject):
    OBJECT_NAME: ClassVar[Literal["event"]] = "event"
    class Data(ZonelessObject):
        object: Union["Account", "ExternalWallet", "Person", "Balance", "BalanceTransaction", "Charge", "Payout", "Refund", "Topup", "Transfer", "Customer", "Subscription", "Price", "Product", "Invoice", "TaxId", "InvoiceItem", "PaymentIntent", "TransferReversal", "Session", "Coupon", "PromotionCode", "PaymentLink", ZonelessObject, "VerificationSession"]
        """
        Object containing the API resource relevant to the event. For example, an `account.updated` event contains a full [Account object](https://docs.zoneless.com/accounts/object).
        """
        previous_attributes: Optional[Dict[str, object]]
        """
        Object containing the names of the updated attributes and their values prior to the event. Only included in events of type `*.updated`. If an array attribute has any updated elements, this object contains the entire array.
        """

    class Request(ZonelessObject):
        id: Optional[str]
        """
        ID of the API request that caused the event. If null, the event was automatic (e.g., a scheduled payout).
        """
        idempotency_key: Optional[str]
        """
        The idempotency key transmitted during the request, if any.
        """

    id: str
    """
    Unique identifier for the object. Zoneless event IDs are prefixed with `evt_z_`.
    """
    object: Literal["event"]
    """
    String representing the object's type. Objects of the same type share the same value. Always `event`.
    """
    account: Optional[str]
    """
    The connected account that originates the event.
    """
    api_version: Optional[str]
    """
    The API version used to render `data` when the event was created.
    """
    context: Optional[str]
    """
    Authentication context needed to fetch the event or related object.
    """
    created: int
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    livemode: bool
    """
    Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
    """
    data: Data
    """
    Object containing data associated with the event.
    """
    pending_webhooks: int
    """
    Number of webhooks that haven't been successfully delivered (for example, to return a 2xx response) to the URLs you specify.
    """
    request: Optional[Request]
    """
    Information on the API request that triggers the event.
    """
    type: Literal["*", "account.created", "account.updated", "api_key.created", "api_key.updated", "api_key.deleted", "balance.available", "charge.captured", "charge.expired", "charge.failed", "charge.pending", "charge.refund.updated", "charge.refunded", "charge.succeeded", "charge.updated", "checkout.session.async_payment_failed", "checkout.session.async_payment_succeeded", "checkout.session.completed", "checkout.session.expired", "coupon.created", "coupon.deleted", "coupon.updated", "customer.created", "customer.updated", "customer.deleted", "customer.subscription.created", "customer.subscription.deleted", "customer.subscription.paused", "customer.subscription.pending_update_applied", "customer.subscription.pending_update_expired", "customer.subscription.resumed", "customer.subscription.trial_will_end", "customer.subscription.updated", "customer.tax_id.created", "customer.tax_id.deleted", "customer.tax_id.updated", "external_account.created", "external_account.updated", "external_account.deleted", "identity.verification_session.created", "identity.verification_session.processing", "identity.verification_session.verified", "identity.verification_session.requires_input", "identity.verification_session.canceled", "identity.verification_session.redacted", "invoice.created", "invoice.deleted", "invoice.finalized", "invoice.marked_uncollectible", "invoice.paid", "invoice.payment_failed", "invoice.payment_succeeded", "invoice.updated", "invoice.voided", "invoiceitem.created", "invoiceitem.deleted", "payment_intent.created", "payment_intent.updated", "payment_intent.canceled", "payment_intent.payment_failed", "payment_intent.processing", "payment_intent.requires_action", "payment_intent.succeeded", "payment_link.created", "payment_link.updated", "payout.created", "payout.updated", "payout.paid", "payout.failed", "payout.canceled", "person.created", "person.updated", "person.deleted", "product.created", "product.updated", "product.deleted", "price.created", "price.updated", "price.deleted", "promotion_code.created", "promotion_code.updated", "refund.created", "refund.failed", "refund.updated", "topup.created", "topup.canceled", "topup.failed", "topup.reversed", "topup.succeeded", "transfer.created", "transfer.updated", "transfer.reversed"]
    """
    Description of the event (for example, `account.updated` or `payout.paid`). See the [types of events](https://docs.zoneless.com/events/types).
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    _inner_class_types = {"data": Data, "request": Request}
