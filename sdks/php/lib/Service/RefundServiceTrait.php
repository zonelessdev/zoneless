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
    /** The most refunds one transaction can send. */
    private static $batchSize = 10;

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
     * Sends up to ten refunds that wait to be signed, in one transaction:
     * finds them, builds the transaction, signs it and broadcasts it.
     *
     * @param string $secretKey the secret key of the platform's wallet, in base58
     * @param null|array{refunds?: string[], limit?: int} $params the IDs of the refunds to send, in place of finding those that wait
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return ZonelessObject with `signature`, `status`, `viewer_url`, `refunds`, `total_amount`, `has_more`, `signed_transaction` and, if it failed, `failure_message`. If the status is `pending`, give the `signed_transaction` to `broadcast()` again.
     *
     * @throws \Zoneless\Exception\ApiErrorException if a request fails
     */
    public function processBatch($secretKey, $params = null, $opts = null)
    {
        $refunds = $params['refunds'] ?? null;
        $hasMore = false;
        if (null === $refunds) {
            $limit = \min($params['limit'] ?? self::$batchSize, self::$batchSize);
            $waiting = $this->all(['status' => 'requires_action', 'limit' => $limit], $opts);
            $refunds = \array_map(static function ($refund) {
                return $refund->id;
            }, $waiting->data);
            $hasMore = $waiting->has_more;
        }
        if ([] === $refunds) {
            return ZonelessObject::constructFrom([
                'signature' => '',
                'status' => 'succeeded',
                'viewer_url' => '',
                'refunds' => [],
                'total_amount' => 0,
                'has_more' => false,
                'signed_transaction' => '',
            ]);
        }

        $built = $this->build(['refunds' => $refunds], $opts);
        $signed = $this->sign($built->unsigned_transaction, $secretKey);
        $sent = $this->broadcast(['signed_transaction' => $signed, 'refunds' => $refunds], $opts);

        return ZonelessObject::constructFrom(\array_filter([
            'signature' => $sent->signature,
            'status' => $sent->status,
            'viewer_url' => $sent->viewer_url,
            'refunds' => $sent->refunds,
            'total_amount' => $built->total_amount,
            'has_more' => $hasMore,
            'failure_message' => $sent->failure_message,
            'signed_transaction' => $signed,
        ], static function ($value) {
            return null !== $value;
        }));
    }

    /**
     * Sends every refund that waits to be signed, a batch at a time.
     *
     * @param string $secretKey the secret key of the platform's wallet, in base58
     * @param null|array{delay_between_batches_ms?: int} $params how long to wait between two batches: 2000 unless given
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return ZonelessObject[] what `processBatch()` returned for each batch
     *
     * @throws \Zoneless\Exception\ApiErrorException if a request fails
     */
    public function processAll($secretKey, $params = null, $opts = null)
    {
        $delay = $params['delay_between_batches_ms'] ?? 2000;
        $results = [];
        do {
            $result = $this->processBatch($secretKey, null, $opts);
            if ([] !== $result->refunds) {
                $results[] = $result;
            }
            if ($result->has_more && $delay > 0) {
                \usleep($delay * 1000);
            }
        } while ($result->has_more);

        return $results;
    }
}
