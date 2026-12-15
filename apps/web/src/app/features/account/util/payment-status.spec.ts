/** @jest-environment node */

import type { PaymentIntent, RefundStatus } from '@zoneless/shared-types';
import { AmountLeft, ChargeOf, PaymentStatus } from './payment-status';

describe('A payment', () => {
  const Payment = (
    amount_refunded: number,
    refunds: RefundStatus[],
    status = 'succeeded'
  ) =>
    ({
      status,
      latest_charge: {
        status: 'succeeded',
        amount: 500,
        amount_refunded,
        refunded: amount_refunded === 500,
        refunds: { data: refunds.map((status) => ({ status })) },
      },
    } as unknown as PaymentIntent);

  it.each([
    ['succeeded', Payment(0, []), 500],
    ['succeeded', Payment(0, ['canceled', 'failed']), 500],
    ['partial_refund', Payment(200, ['succeeded', 'canceled']), 300],
    ['refunded', Payment(500, ['succeeded', 'succeeded']), 0],
    ['refund_pending', Payment(500, ['requires_action', 'succeeded']), 0],
    ['refund_pending', Payment(200, ['pending']), 300],
  ])('is shown as %s', (status, payment, left) => {
    expect(PaymentStatus(payment)).toBe(status);
    expect(AmountLeft(ChargeOf(payment))).toBe(left);
  });

  it('has nothing to refund when its charge was not loaded', () => {
    const payment = {
      status: 'succeeded',
      latest_charge: 'ch_z_1',
    } as PaymentIntent;

    expect(PaymentStatus(payment)).toBe('succeeded');
    expect(AmountLeft(ChargeOf(payment))).toBe(0);
  });
});
