<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * What the broadcast endpoint gives for a batch of refunds.
 *
 * @property string $failure_message Why the transaction failed, if it did.
 * @property string $object String representing the object's type.
 * @property \Zoneless\Refund[] $refunds The refunds, as they are after the broadcast.
 * @property string $signature The signature of the transaction on Solana.
 * @property string $status What became of the transaction.
 * @property string $viewer_url The URL of the transaction in Solana Explorer.
 */
class RefundBatchBroadcastResponse extends ApiResource
{
    public const OBJECT_NAME = 'refund_batch_broadcast';
}
