<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Response from the broadcast endpoint for batch payouts. Contains the result
 * of broadcasting the signed transaction.
 *
 * @property string $failure_message Error message if the transaction failed.
 * @property string $object String representing the object's type.
 * @property \Zoneless\Payout[] $payouts Array of updated payout objects.
 * @property string $signature Transaction signature on Solana.
 * @property string $status Status of the broadcast: 'paid' or 'failed'.
 * @property string $viewer_url URL to view the transaction on Solana Explorer.
 */
class PayoutBatchBroadcastResponse extends ApiResource
{
    public const OBJECT_NAME = 'payout_batch_broadcast';
}
