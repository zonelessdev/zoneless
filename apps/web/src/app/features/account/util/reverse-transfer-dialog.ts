import { computed, inject, signal } from '@angular/core';
import type { Transfer } from '@zoneless/shared-types';
import { BalanceService, TransferService } from '../../../data';
import {
  CentsToDecimal,
  FormatMoney,
  IdOf,
  ParseMoney,
  RunAction,
} from '../../../utils';
import { AmountLeftToReverse } from './transfer-status';

/**
 * The dialog that reverses a transfer, in full or in part. Only balances
 * change, so there is nothing to sign.
 */
export class ReverseTransferDialog {
  private readonly transferService = inject(TransferService);
  private readonly balanceService = inject(BalanceService);
  private readonly transfer = signal<Transfer | null>(null);

  readonly open = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly amount = signal('');

  /** What the account that was paid has available, once it is known. */
  readonly available = signal<number | null>(null);

  /** How much of the transfer is left to reverse, in cents. */
  readonly left = computed(() => AmountLeftToReverse(this.transfer()));
  private readonly cents = computed(() => ParseMoney(this.amount()));

  /** Whether the account has less than the amount, which the API refuses. */
  readonly isShort = computed(() => {
    const available = this.available();
    return available !== null && this.cents() > available;
  });

  readonly canSubmit = computed(
    () => this.cents() > 0 && this.cents() <= this.left() && !this.isShort()
  );

  readonly submitLabel = computed(() =>
    this.cents() > 0 ? `Reverse ${FormatMoney(this.cents())}` : 'Reverse'
  );

  /** `changed` is called with the ID of the transfer that was reversed. */
  constructor(private readonly changed: (transferId: string) => void) {}

  /** Opens the dialog to reverse all that is left, unless it is changed. */
  async Open(transfer: Transfer): Promise<void> {
    this.transfer.set(transfer);
    this.amount.set(CentsToDecimal(this.left()));
    this.available.set(null);
    this.open.set(true);
    await RunAction(this.loading, this.error, async () => {
      const { available } = await this.balanceService.GetBalance(
        IdOf(transfer.destination)
      );
      const balance = available.find(
        ({ currency }) => currency === transfer.currency
      );
      this.available.set(balance?.amount ?? 0);
    });
  }

  Close(): void {
    this.open.set(false);
  }

  async Confirm(): Promise<void> {
    const transfer = this.transfer();
    if (!transfer || !this.canSubmit()) return;
    await RunAction(this.loading, this.error, async () => {
      try {
        await this.transferService.CreateReversal(transfer.id, {
          amount: this.cents(),
        });
      } catch (error) {
        await this.AssertUnchanged(transfer);
        throw error;
      }
      this.Close();
      this.changed(transfer.id);
    });
  }

  /**
   * An answer can be lost though the transfer was reversed. Trying again would
   * then reverse more of it, so a person is told what has been reversed.
   */
  private async AssertUnchanged({ id, amount_reversed }: Transfer) {
    const transfer = await this.transferService.GetTransfer(id);
    if (transfer.amount_reversed === amount_reversed) return;
    this.transfer.set(transfer);
    this.changed(id);
    throw new Error(
      `${FormatMoney(
        transfer.amount_reversed
      )} of this transfer has now been reversed. Check that before you reverse more of it.`
    );
  }
}
