import type { BalanceTransaction, Transfer } from '@zoneless/shared-types';

/** How much of a transfer is left to reverse, in cents. */
export function AmountLeftToReverse(transfer: Transfer | null): number {
  return transfer ? transfer.amount - transfer.amount_reversed : 0;
}

/** The status a transfer has where the dashboard shows it. */
export function TransferStatus(transfer: Transfer): string {
  if (transfer.reversed) return 'reversed';
  return transfer.amount_reversed > 0 ? 'partially_reversed' : 'succeeded';
}

/**
 * The status a balance transaction has in a list that was loaded with its
 * `source` expanded. That of a transfer says so once the transfer is reversed.
 */
export function TransactionStatus({
  type,
  source,
  status,
}: BalanceTransaction): string {
  const isReversed =
    type === 'transfer' &&
    source !== null &&
    typeof source === 'object' &&
    source.object === 'transfer' &&
    source.amount_reversed > 0;
  return isReversed ? TransferStatus(source) : status;
}

/** What a list calls the type of a balance transaction. */
export function TransactionTypeName({ type }: BalanceTransaction): string {
  return type === 'transfer_refund'
    ? 'transfer reversal'
    : type.replace(/_/g, ' ');
}
