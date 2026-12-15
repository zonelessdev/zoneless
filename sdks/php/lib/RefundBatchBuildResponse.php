<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * What the build endpoint gives for a batch of refunds: an unsigned
 * transaction, ready to be signed by the platform's wallet.
 *
 * @property string $blockhash The blockhash the transaction was built with.
 * @property int $estimated_fee_lamports The network fee of the transaction, as estimated, in lamports. Your wallet pays it.
 * @property int $last_valid_block_height The block height after which the transaction can no longer be sent.
 * @property string $object String representing the object's type.
 * @property int $recipients_count The number of transfers in the transaction.
 * @property \Zoneless\Refund[] $refunds The refunds the transaction sends.
 * @property int $total_amount The total of the refunds, in cents.
 * @property string $unsigned_transaction The unsigned Solana transaction, as a base64-encoded string.
 */
class RefundBatchBuildResponse extends ApiResource
{
    public const OBJECT_NAME = 'refund_batch_build';
}
