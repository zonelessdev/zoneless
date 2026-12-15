<?php

namespace Zoneless\Service;

use Zoneless\Util\TransactionSigner;
use Zoneless\ZonelessObject;

/**
 * What the refunds service has beyond the endpoints of the API: it signs a
 * batch of refunds with the key of the platform's wallet, which the API never
 * sees. The generated RefundService uses this.
 */
trait RefundServiceTrait
{
    /**
     * Signs the transaction `build()` returns, ready to give to `broadcast()`.
     *
     * @param string $unsignedTransaction the transaction, in base64
     * @param string $secretKey the secret key of the platform's wallet, in base58
     *
     * @return string the signed transaction, in base64
     *
     * @throws \Zoneless\Exception\InvalidArgumentException if the key is not of a wallet that signs the transaction
     */
    public function sign($unsignedTransaction, $secretKey)
    {
        return TransactionSigner::sign($unsignedTransaction, $secretKey);
    }

    /**
     * Sends up to ten refunds in one transaction: builds it, signs it and
     * broadcasts it.
     *
     * @param string $secretKey the secret key of the platform's wallet, in base58
     * @param array{refunds: string[]} $params
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return ZonelessObject what `broadcast()` returns, with the `signed_transaction`. If the status is `pending`, give that transaction to `broadcast()` again.
     *
     * @throws \Zoneless\Exception\ApiErrorException if a request fails
     */
    public function processBatch($secretKey, $params, $opts = null)
    {
        $refunds = $params['refunds'];
        $built = $this->build(['refunds' => $refunds], $opts);
        $signed = $this->sign($built->unsigned_transaction, $secretKey);
        $sent = $this->broadcast(['signed_transaction' => $signed, 'refunds' => $refunds], $opts);

        return ZonelessObject::constructFrom(\array_merge($sent->toArray(), ['signed_transaction' => $signed]));
    }
}
