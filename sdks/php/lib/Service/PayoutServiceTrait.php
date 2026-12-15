<?php

namespace Zoneless\Service;

use Zoneless\Util\TransactionSigner;
use Zoneless\ZonelessObject;

/**
 * What the payouts service has beyond the endpoints of the API: it signs a
 * batch of payouts with the key of the platform's wallet, which the API never
 * sees. The generated PayoutService uses this.
 */
trait PayoutServiceTrait
{
    /** The most payouts one transaction can pay. */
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
     * Pays up to ten pending payouts in one transaction: builds it, signs it
     * and broadcasts it.
     *
     * @param string $secretKey the secret key of the platform's wallet, in base58
     * @param null|array{limit?: int} $params
     * @param null|array<string, mixed>|\Zoneless\Util\RequestOptions $opts
     *
     * @return ZonelessObject with `signature`, `status`, `viewer_url`, `payouts`, `total_amount`, `has_more`, `signed_transaction` and, if it failed, `failure_message`. If the status is `in_transit`, give the `signed_transaction` to `broadcast()` again.
     *
     * @throws \Zoneless\Exception\ApiErrorException if a request fails
     */
    public function processBatch($secretKey, $params = null, $opts = null)
    {
        $limit = \min($params['limit'] ?? self::$batchSize, self::$batchSize);
        $pending = $this->all(['status' => 'pending', 'limit' => $limit], $opts);
        if ($pending->isEmpty()) {
            return ZonelessObject::constructFrom([
                'signature' => '',
                'status' => 'paid',
                'viewer_url' => '',
                'payouts' => [],
                'total_amount' => 0,
                'has_more' => false,
                'signed_transaction' => '',
            ]);
        }

        $payouts = \array_map(static function ($payout) {
            return $payout->id;
        }, $pending->data);
        $built = $this->build(['payouts' => $payouts], $opts);
        $signed = $this->sign($built->unsigned_transaction, $secretKey);
        $sent = $this->broadcast(\array_filter([
            'signed_transaction' => $signed,
            'payouts' => $payouts,
            'blockhash' => $built->blockhash,
            'last_valid_block_height' => $built->last_valid_block_height,
        ], static function ($value) {
            return null !== $value;
        }), $opts);

        return ZonelessObject::constructFrom(\array_filter([
            'signature' => $sent->signature,
            'status' => $sent->status,
            'viewer_url' => $sent->viewer_url,
            'payouts' => $sent->payouts,
            'total_amount' => $built->total_amount,
            'has_more' => $pending->has_more,
            'failure_message' => $sent->failure_message,
            'signed_transaction' => $signed,
        ], static function ($value) {
            return null !== $value;
        }));
    }

    /**
     * Pays every pending payout, a batch at a time.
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
            if ([] !== $result->payouts) {
                $results[] = $result;
            }
            if ($result->has_more && $delay > 0) {
                \usleep($delay * 1000);
            }
        } while ($result->has_more);

        return $results;
    }
}
