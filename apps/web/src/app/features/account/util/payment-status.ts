import {
  GetPaymentIntentListStatus,
  type Charge,
  type PaymentIntent,
} from '@zoneless/shared-types';

/** The charge of a payment that was loaded with its `latest_charge` expanded. */
export function ChargeOf(payment: PaymentIntent): Charge | null {
  const charge = payment.latest_charge;
  return charge && typeof charge === 'object' ? charge : null;
}

/** How much of a charge is left to refund, in cents. */
export function AmountLeft(charge: Charge | null): number {
  return charge?.status === 'succeeded'
    ? charge.amount - charge.amount_refunded
    : 0;
}

/**
 * The status a payment has in a list and at the top of its page. One that was
 * refunded says so in place of `succeeded`.
 */
export function PaymentStatus(
  payment: PaymentIntent,
  charge = ChargeOf(payment)
): string {
  const status = GetPaymentIntentListStatus(payment.status);
  if (status !== 'succeeded' || !charge?.amount_refunded) return status;

  const isWaiting = charge.refunds?.data.some(({ status }) =>
    ['requires_action', 'pending'].includes(status)
  );
  if (isWaiting) return 'refund_pending';
  return charge.refunded ? 'refunded' : 'partial_refund';
}
