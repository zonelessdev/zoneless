<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Represents money on its way back to the wallet that paid a charge.
 *
 * @property int $amount The amount of the refund, in cents.
 * @property null|\Zoneless\BalanceTransaction|string $balance_transaction The balance transaction that took the amount of the refund off your balance.
 * @property \Zoneless\Charge|string $charge The ID of the charge that is refunded.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property string $currency Currency code, in lowercase. For Zoneless, this is `usdc`.
 * @property null|\Zoneless\Customer|string $customer The ID of the customer whose payment is refunded, if the charge has one.
 * @property \Zoneless\ZonelessObject $destination_details Where the refund is sent, and the transaction that sends it.
 * @property null|\Zoneless\BalanceTransaction|string $failure_balance_transaction The balance transaction that put the amount back on your balance, after the refund failed or was canceled.
 * @property null|string $failure_reason Why the refund did not reach the customer, if it failed or was canceled.
 * @property string $id Unique identifier for the object. Zoneless refund IDs are prefixed with `re_z_`.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property null|\Zoneless\ZonelessObject $next_action What you have to do for the refund to be sent, while its status is `requires_action`.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|\Zoneless\PaymentIntent|string $payment_intent The ID of the PaymentIntent that is refunded, if the charge has one.
 * @property null|string $payment_method The ID of the payment method that paid the charge, if it has one.
 * @property null|string $pending_reason Why the refund is `pending`.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|string $reason Why the payment was refunded, if you gave a reason.
 * @property null|string $receipt_number The number of the refund on the receipts that are emailed for it.
 * @property null|string $source_transfer_reversal The transfer reversal that goes with the refund, if the charge came from another account.
 * @property string $status The status of the refund.
 * @property null|string $transfer_reversal The transfer reversal that goes with the refund, if it took a transfer back.
 */
class Refund extends ApiResource
{
    public const OBJECT_NAME = 'refund';
}
