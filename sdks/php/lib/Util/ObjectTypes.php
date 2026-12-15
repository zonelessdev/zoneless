<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Util;

class ObjectTypes
{
    /** The class for each value of an object's `object` field. */
    public const MAPPING = [
        'account' => \Zoneless\Account::class,
        'account_link' => \Zoneless\AccountLink::class,
        'balance' => \Zoneless\Balance::class,
        'balance_transaction' => \Zoneless\BalanceTransaction::class,
        'billing.monitor_status' => \Zoneless\BillingMonitorStatus::class,
        'billing.run' => \Zoneless\BillingRun::class,
        'charge' => \Zoneless\Charge::class,
        'check_deposits_result' => \Zoneless\CheckDepositsResponse::class,
        'checkout.session' => \Zoneless\Checkout\Session::class,
        'coupon' => \Zoneless\Coupon::class,
        'customer' => \Zoneless\Customer::class,
        'event' => \Zoneless\Event::class,
        'identity.verification_session' => \Zoneless\Identity\VerificationSession::class,
        'invoice' => \Zoneless\Invoice::class,
        'invoiceitem' => \Zoneless\InvoiceItem::class,
        'item' => \Zoneless\LineItem::class,
        'list' => \Zoneless\Collection::class,
        'login_link' => \Zoneless\LoginLink::class,
        'payment_intent' => \Zoneless\PaymentIntent::class,
        'payment_intent_amount_details_line_item' => \Zoneless\PaymentIntentAmountDetailsLineItem::class,
        'payment_link' => \Zoneless\PaymentLink::class,
        'payout' => \Zoneless\Payout::class,
        'payout_batch_broadcast' => \Zoneless\PayoutBatchBroadcastResponse::class,
        'payout_batch_build' => \Zoneless\PayoutBatchBuildResponse::class,
        'person' => \Zoneless\Person::class,
        'price' => \Zoneless\Price::class,
        'product' => \Zoneless\Product::class,
        'promotion_code' => \Zoneless\PromotionCode::class,
        'refund' => \Zoneless\Refund::class,
        'refund_batch_broadcast' => \Zoneless\RefundBatchBroadcastResponse::class,
        'refund_batch_build' => \Zoneless\RefundBatchBuildResponse::class,
        'subscription' => \Zoneless\Subscription::class,
        'subscription_item' => \Zoneless\SubscriptionItem::class,
        'tax_id' => \Zoneless\TaxId::class,
        'topup' => \Zoneless\Topup::class,
        'transfer' => \Zoneless\Transfer::class,
        'transfer_reversal' => \Zoneless\TransferReversal::class,
        'wallet' => \Zoneless\ExternalWallet::class,
        'webhook_endpoint' => \Zoneless\WebhookEndpoint::class,
    ];
}
