<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * Gives out the services of the client.
 *
 * @property AccountLinkService $accountLinks
 * @property AccountService $accounts
 * @property BalanceService $balance
 * @property BalanceTransactionService $balanceTransactions
 * @property BillingService $billing
 * @property ChargeService $charges
 * @property Checkout\CheckoutServiceFactory $checkout
 * @property CouponService $coupons
 * @property CustomerService $customers
 * @property EventService $events
 * @property Identity\IdentityServiceFactory $identity
 * @property InvoiceItemService $invoiceItems
 * @property InvoiceService $invoices
 * @property PaymentIntentService $paymentIntents
 * @property PaymentLinkService $paymentLinks
 * @property PayoutService $payouts
 * @property PriceService $prices
 * @property ProductService $products
 * @property PromotionCodeService $promotionCodes
 * @property RefundService $refunds
 * @property SubscriptionItemService $subscriptionItems
 * @property SubscriptionService $subscriptions
 * @property TopupService $topups
 * @property TransferService $transfers
 * @property WebhookEndpointService $webhookEndpoints
 */
class CoreServiceFactory extends AbstractServiceFactory
{
    private const CLASS_MAP = [
        'accountLinks' => AccountLinkService::class,
        'accounts' => AccountService::class,
        'balance' => BalanceService::class,
        'balanceTransactions' => BalanceTransactionService::class,
        'billing' => BillingService::class,
        'charges' => ChargeService::class,
        'checkout' => Checkout\CheckoutServiceFactory::class,
        'coupons' => CouponService::class,
        'customers' => CustomerService::class,
        'events' => EventService::class,
        'identity' => Identity\IdentityServiceFactory::class,
        'invoiceItems' => InvoiceItemService::class,
        'invoices' => InvoiceService::class,
        'paymentIntents' => PaymentIntentService::class,
        'paymentLinks' => PaymentLinkService::class,
        'payouts' => PayoutService::class,
        'prices' => PriceService::class,
        'products' => ProductService::class,
        'promotionCodes' => PromotionCodeService::class,
        'refunds' => RefundService::class,
        'subscriptionItems' => SubscriptionItemService::class,
        'subscriptions' => SubscriptionService::class,
        'topups' => TopupService::class,
        'transfers' => TransferService::class,
        'webhookEndpoints' => WebhookEndpointService::class,
    ];

    protected function getServiceClass($name)
    {
        return self::CLASS_MAP[$name] ?? null;
    }
}
