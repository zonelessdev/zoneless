# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional

# Which class to build for each value of an object's `object` field.
_OBJECT_CLASSES = {
    "list": ("zoneless._list_object", "ListObject"),
    "account_link": ("zoneless._account_link", "AccountLink"),
    "account": ("zoneless._account", "Account"),
    "balance": ("zoneless._balance", "Balance"),
    "balance_transaction": ("zoneless._balance_transaction", "BalanceTransaction"),
    "billing.run": ("zoneless._billing_run", "BillingRun"),
    "billing.monitor_status": ("zoneless._billing_monitor_status", "BillingMonitorStatus"),
    "charge": ("zoneless._charge", "Charge"),
    "coupon": ("zoneless._coupon", "Coupon"),
    "customer": ("zoneless._customer", "Customer"),
    "event": ("zoneless._event", "Event"),
    "invoiceitem": ("zoneless._invoice_item", "InvoiceItem"),
    "invoice": ("zoneless._invoice", "Invoice"),
    "payment_intent": ("zoneless._payment_intent", "PaymentIntent"),
    "payment_intent_amount_details_line_item": ("zoneless._payment_intent_amount_details_line_item", "PaymentIntentAmountDetailsLineItem"),
    "payment_link": ("zoneless._payment_link", "PaymentLink"),
    "item": ("zoneless._line_item", "LineItem"),
    "payout": ("zoneless._payout", "Payout"),
    "payout_batch_build": ("zoneless._payout_batch_build_response", "PayoutBatchBuildResponse"),
    "payout_batch_broadcast": ("zoneless._payout_batch_broadcast_response", "PayoutBatchBroadcastResponse"),
    "price": ("zoneless._price", "Price"),
    "product": ("zoneless._product", "Product"),
    "promotion_code": ("zoneless._promotion_code", "PromotionCode"),
    "refund": ("zoneless._refund", "Refund"),
    "refund_batch_build": ("zoneless._refund_batch_build_response", "RefundBatchBuildResponse"),
    "refund_batch_broadcast": ("zoneless._refund_batch_broadcast_response", "RefundBatchBroadcastResponse"),
    "subscription_item": ("zoneless._subscription_item", "SubscriptionItem"),
    "subscription": ("zoneless._subscription", "Subscription"),
    "topup": ("zoneless._topup", "Topup"),
    "check_deposits_result": ("zoneless._check_deposits_response", "CheckDepositsResponse"),
    "transfer": ("zoneless._transfer", "Transfer"),
    "webhook_endpoint": ("zoneless._webhook_endpoint", "WebhookEndpoint"),
    "checkout.session": ("zoneless.checkout._session", "Session"),
    "identity.verification_session": ("zoneless.identity._verification_session", "VerificationSession"),
    "wallet": ("zoneless._external_wallet", "ExternalWallet"),
    "login_link": ("zoneless._login_link", "LoginLink"),
    "person": ("zoneless._person", "Person"),
    "tax_id": ("zoneless._tax_id", "TaxId"),
    "transfer_reversal": ("zoneless._transfer_reversal", "TransferReversal"),
}


def get_object_class(name: str) -> Optional[type]:
    entry = _OBJECT_CLASSES.get(name)
    return getattr(import_module(entry[0]), entry[1]) if entry else None
