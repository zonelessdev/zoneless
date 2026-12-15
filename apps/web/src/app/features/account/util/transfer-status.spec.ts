/** @jest-environment node */

import type { BalanceTransaction, Transfer } from '@zoneless/shared-types';
import {
  AmountLeftToReverse,
  TransactionStatus,
  TransactionTypeName,
  TransferStatus,
} from './transfer-status';

describe('A transfer', () => {
  const Of = (amount_reversed: number) =>
    ({
      object: 'transfer',
      amount: 500,
      amount_reversed,
      reversed: amount_reversed === 500,
    } as Transfer);
  const Entry = (
    source: BalanceTransaction['source'],
    type: BalanceTransaction['type'] = 'transfer'
  ) => ({ type, source, status: 'available' } as BalanceTransaction);

  it.each([
    ['succeeded', 'available', 0, 500],
    ['partially_reversed', 'partially_reversed', 200, 300],
    ['reversed', 'reversed', 500, 0],
  ])(
    'is shown as %s, and as %s in a list',
    (status, listed, reversed, left) => {
      const transfer = Of(reversed);

      expect(TransferStatus(transfer)).toBe(status);
      expect(TransactionStatus(Entry(transfer))).toBe(listed);
      expect(AmountLeftToReverse(transfer)).toBe(left);
    }
  );

  it('leaves the status of any other entry as it is', () => {
    expect(TransactionStatus(Entry('tr_z_1'))).toBe('available');
    expect(TransactionStatus(Entry(null, 'payout'))).toBe('available');
    expect(TransactionStatus(Entry(Of(500), 'transfer_refund'))).toBe(
      'available'
    );
  });

  it.each([
    ['transfer_refund', 'transfer reversal'],
    ['payment_refund', 'payment refund'],
    ['payout', 'payout'],
  ] as const)('lists a %s as a %s', (type, name) => {
    expect(TransactionTypeName(Entry(null, type))).toBe(name);
  });
});
