<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * The client of the Zoneless API. Each of its properties is a service:
 * `$client->customers->create([...])`.
 *
 * @property \Zoneless\Service\AccountLinkService $accountLinks
 * @property \Zoneless\Service\AccountService $accounts
 * @property \Zoneless\Service\BalanceService $balance
 * @property \Zoneless\Service\BalanceTransactionService $balanceTransactions
 * @property \Zoneless\Service\BillingService $billing
 * @property \Zoneless\Service\ChargeService $charges
 * @property \Zoneless\Service\Checkout\CheckoutServiceFactory $checkout
 * @property \Zoneless\Service\CouponService $coupons
 * @property \Zoneless\Service\CustomerService $customers
 * @property \Zoneless\Service\EventService $events
 * @property \Zoneless\Service\Identity\IdentityServiceFactory $identity
 * @property \Zoneless\Service\InvoiceItemService $invoiceItems
 * @property \Zoneless\Service\InvoiceService $invoices
 * @property \Zoneless\Service\PaymentIntentService $paymentIntents
 * @property \Zoneless\Service\PaymentLinkService $paymentLinks
 * @property \Zoneless\Service\PayoutService $payouts
 * @property \Zoneless\Service\PriceService $prices
 * @property \Zoneless\Service\ProductService $products
 * @property \Zoneless\Service\PromotionCodeService $promotionCodes
 * @property \Zoneless\Service\RefundService $refunds
 * @property \Zoneless\Service\SubscriptionItemService $subscriptionItems
 * @property \Zoneless\Service\SubscriptionService $subscriptions
 * @property \Zoneless\Service\TopupService $topups
 * @property \Zoneless\Service\TransferService $transfers
 * @property \Zoneless\Service\WebhookEndpointService $webhookEndpoints
 */
class ZonelessClient extends BaseZonelessClient
{
    /** @var null|Service\CoreServiceFactory */
    private $coreServiceFactory;

    /**
     * @param string $name
     *
     * @return null|Service\AbstractService|Service\AbstractServiceFactory
     */
    public function __get($name)
    {
        return $this->getService($name);
    }

    /**
     * @param string $name
     *
     * @return null|Service\AbstractService|Service\AbstractServiceFactory
     */
    public function getService($name)
    {
        if (null === $this->coreServiceFactory) {
            $this->coreServiceFactory = new Service\CoreServiceFactory($this);
        }

        return $this->coreServiceFactory->getService($name);
    }
}
