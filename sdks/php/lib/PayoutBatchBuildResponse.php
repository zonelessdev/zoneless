<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Response from the build endpoint for batch payouts. Contains an unsigned
 * transaction ready for local signing.
 *
 * @property string $blockhash Blockhash used for the transaction.
 * @property int $estimated_fee_lamports Estimated transaction fee in lamports.
 * @property int $last_valid_block_height Block height after which the transaction expires.
 * @property string $object String representing the object's type.
 * @property \Zoneless\Payout[] $payouts Array of payout objects included in the transaction.
 * @property int $recipients_count Number of recipients in the transaction.
 * @property int $total_amount Total amount in cents being paid out.
 * @property string $unsigned_transaction Base64-encoded unsigned Solana transaction.
 */
class PayoutBatchBuildResponse extends ApiResource
{
    public const OBJECT_NAME = 'payout_batch_build';
}
