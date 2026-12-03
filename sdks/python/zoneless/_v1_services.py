# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService

if TYPE_CHECKING:
    from zoneless._balance_service import BalanceService
    from zoneless._balance_transaction_service import BalanceTransactionService
    from zoneless._charge_service import ChargeService
    from zoneless._customer_service import CustomerService
    from zoneless._event_service import EventService
    from zoneless._invoice_item_service import InvoiceItemService
    from zoneless._invoice_service import InvoiceService
    from zoneless._payment_intent_service import PaymentIntentService
    from zoneless._payout_service import PayoutService
    from zoneless._price_service import PriceService
    from zoneless._product_service import ProductService
    from zoneless._subscription_item_service import SubscriptionItemService
    from zoneless._subscription_service import SubscriptionService
    from zoneless._topup_service import TopupService
    from zoneless._transfer_service import TransferService
    from zoneless._webhook_endpoint_service import WebhookEndpointService

_subservices = {
    "balance": ["zoneless._balance_service", "BalanceService"],
    "balance_transactions": ["zoneless._balance_transaction_service", "BalanceTransactionService"],
    "charges": ["zoneless._charge_service", "ChargeService"],
    "customers": ["zoneless._customer_service", "CustomerService"],
    "events": ["zoneless._event_service", "EventService"],
    "invoice_items": ["zoneless._invoice_item_service", "InvoiceItemService"],
    "invoices": ["zoneless._invoice_service", "InvoiceService"],
    "payment_intents": ["zoneless._payment_intent_service", "PaymentIntentService"],
    "payouts": ["zoneless._payout_service", "PayoutService"],
    "prices": ["zoneless._price_service", "PriceService"],
    "products": ["zoneless._product_service", "ProductService"],
    "subscription_items": ["zoneless._subscription_item_service", "SubscriptionItemService"],
    "subscriptions": ["zoneless._subscription_service", "SubscriptionService"],
    "topups": ["zoneless._topup_service", "TopupService"],
    "transfers": ["zoneless._transfer_service", "TransferService"],
    "webhook_endpoints": ["zoneless._webhook_endpoint_service", "WebhookEndpointService"],
}


class V1Services(ZonelessService):
    balance: "BalanceService"
    balance_transactions: "BalanceTransactionService"
    charges: "ChargeService"
    customers: "CustomerService"
    events: "EventService"
    invoice_items: "InvoiceItemService"
    invoices: "InvoiceService"
    payment_intents: "PaymentIntentService"
    payouts: "PayoutService"
    prices: "PriceService"
    products: "ProductService"
    subscription_items: "SubscriptionItemService"
    subscriptions: "SubscriptionService"
    topups: "TopupService"
    transfers: "TransferService"
    webhook_endpoints: "WebhookEndpointService"

    @staticmethod
    def has_service(name: str) -> bool:
        return name in _subservices

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)
