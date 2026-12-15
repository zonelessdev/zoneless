# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService

if TYPE_CHECKING:
    from zoneless._account_link_service import AccountLinkService
    from zoneless._account_service import AccountService
    from zoneless._balance_service import BalanceService
    from zoneless._balance_transaction_service import BalanceTransactionService
    from zoneless._billing_service import BillingService
    from zoneless._charge_service import ChargeService
    from zoneless._coupon_service import CouponService
    from zoneless._customer_service import CustomerService
    from zoneless._event_service import EventService
    from zoneless._invoice_item_service import InvoiceItemService
    from zoneless._invoice_service import InvoiceService
    from zoneless._payment_intent_service import PaymentIntentService
    from zoneless._payment_link_service import PaymentLinkService
    from zoneless._payout_service import PayoutService
    from zoneless._price_service import PriceService
    from zoneless._product_service import ProductService
    from zoneless._promotion_code_service import PromotionCodeService
    from zoneless._refund_service import RefundService
    from zoneless._subscription_item_service import SubscriptionItemService
    from zoneless._subscription_service import SubscriptionService
    from zoneless._topup_service import TopupService
    from zoneless._transfer_service import TransferService
    from zoneless._webhook_endpoint_service import WebhookEndpointService
    from zoneless._checkout_service import CheckoutService
    from zoneless._identity_service import IdentityService

_subservices = {
    "account_links": ["zoneless._account_link_service", "AccountLinkService"],
    "accounts": ["zoneless._account_service", "AccountService"],
    "balance": ["zoneless._balance_service", "BalanceService"],
    "balance_transactions": ["zoneless._balance_transaction_service", "BalanceTransactionService"],
    "billing": ["zoneless._billing_service", "BillingService"],
    "charges": ["zoneless._charge_service", "ChargeService"],
    "coupons": ["zoneless._coupon_service", "CouponService"],
    "customers": ["zoneless._customer_service", "CustomerService"],
    "events": ["zoneless._event_service", "EventService"],
    "invoice_items": ["zoneless._invoice_item_service", "InvoiceItemService"],
    "invoices": ["zoneless._invoice_service", "InvoiceService"],
    "payment_intents": ["zoneless._payment_intent_service", "PaymentIntentService"],
    "payment_links": ["zoneless._payment_link_service", "PaymentLinkService"],
    "payouts": ["zoneless._payout_service", "PayoutService"],
    "prices": ["zoneless._price_service", "PriceService"],
    "products": ["zoneless._product_service", "ProductService"],
    "promotion_codes": ["zoneless._promotion_code_service", "PromotionCodeService"],
    "refunds": ["zoneless._refund_service", "RefundService"],
    "subscription_items": ["zoneless._subscription_item_service", "SubscriptionItemService"],
    "subscriptions": ["zoneless._subscription_service", "SubscriptionService"],
    "topups": ["zoneless._topup_service", "TopupService"],
    "transfers": ["zoneless._transfer_service", "TransferService"],
    "webhook_endpoints": ["zoneless._webhook_endpoint_service", "WebhookEndpointService"],
    "checkout": ["zoneless._checkout_service", "CheckoutService"],
    "identity": ["zoneless._identity_service", "IdentityService"],
}


class V1Services(ZonelessService):
    account_links: "AccountLinkService"
    accounts: "AccountService"
    balance: "BalanceService"
    balance_transactions: "BalanceTransactionService"
    billing: "BillingService"
    charges: "ChargeService"
    coupons: "CouponService"
    customers: "CustomerService"
    events: "EventService"
    invoice_items: "InvoiceItemService"
    invoices: "InvoiceService"
    payment_intents: "PaymentIntentService"
    payment_links: "PaymentLinkService"
    payouts: "PayoutService"
    prices: "PriceService"
    products: "ProductService"
    promotion_codes: "PromotionCodeService"
    refunds: "RefundService"
    subscription_items: "SubscriptionItemService"
    subscriptions: "SubscriptionService"
    topups: "TopupService"
    transfers: "TransferService"
    webhook_endpoints: "WebhookEndpointService"
    checkout: "CheckoutService"
    identity: "IdentityService"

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
