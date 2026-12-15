import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { Router } from '@angular/router';

import {
  AccountService,
  BalanceService,
  TransactionService,
} from '../../../../data';
import { AuthService } from '../../../../core';

import {
  AnyPaginatedList,
  PaginatedListComponent,
  SlidePanelComponent,
  LoaderComponent,
  PaginatedListColumn,
} from '../../../../shared';

import {
  PayoutDetailComponent,
  TopupDetailComponent,
  TransferDetailComponent,
} from './components/index';

import type { BalanceTransaction } from '@zoneless/shared-types';
import { IdOf } from '../../../../utils';
import { ReverseTransferDialog } from '../../util/reverse-transfer-dialog';
import {
  TransactionStatus,
  TransactionTypeName,
} from '../../util/transfer-status';
import { ReverseTransferModalComponent } from '../reverse-transfer-modal/reverse-transfer-modal.component';

/** How a list of balance transactions shows these fields, whichever page it is on. */
const FORMATTERS: Record<string, (item: BalanceTransaction) => string> = {
  status: TransactionStatus,
  type: TransactionTypeName,
};

@Component({
  selector: 'app-transaction-list',
  imports: [
    PaginatedListComponent,
    SlidePanelComponent,
    LoaderComponent,
    PayoutDetailComponent,
    TopupDetailComponent,
    TransferDetailComponent,
    ReverseTransferModalComponent,
  ],
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionListComponent {
  columns: PaginatedListColumn[] = [];
  @Input() set transactionColumns(columns: PaginatedListColumn[]) {
    this.columns = columns.map((column) => ({
      formatter: FORMATTERS[column.field] as PaginatedListColumn['formatter'],
      ...column,
    }));
  }
  @Input() limit = 10;
  @Input() paginationEnabled = true;
  @Input() showResultCount = false;
  @Input() queryParams: Record<string, string> = {};
  /** Act on behalf of a connected account when listing transactions */
  @Input() zonelessAccount = '';
  /** Account ID used when loading payout destination wallets */
  @Input() accountId = '';

  /** Emits once a transfer was reversed from its details. */
  @Output() transferReversed = new EventEmitter<void>();

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly transactionService = inject(TransactionService);
  private readonly accountService = inject(AccountService);
  private readonly balanceService = inject(BalanceService);
  private readonly list = viewChild<AnyPaginatedList>('list');

  readonly reverseDialog = new ReverseTransferDialog((transferId) =>
    this.OnTransferReversed(transferId)
  );

  // Transaction detail panel state
  transactionDetailPanelOpen: WritableSignal<boolean> = signal(false);

  IsPlatform(): boolean {
    return this.authService.isPlatform();
  }

  GetTransactionDetailTitle(): string {
    const detail = this.transactionService.selectedTransaction();
    if (!detail) return 'Transaction';
    if (detail.type === 'payout') return 'Payout details';
    if (detail.type === 'topup') return 'Top-up details';
    return 'Payment details';
  }

  OnTransactionDetailPanelClosed(): void {
    this.transactionDetailPanelOpen.set(false);
    this.transactionService.ClearSelection();
  }

  async OnTransactionClick(item: unknown): Promise<void> {
    const transaction = item as BalanceTransaction;

    // The entry of a reversal opens the transfer it is of.
    const type =
      transaction.type === 'transfer_refund' ? 'transfer' : transaction.type;

    // Only handle transfer, payout, and topup types
    if (type !== 'transfer' && type !== 'payout' && type !== 'topup') {
      return;
    }

    // Skip if source is null (shouldn't happen for these types, but handle gracefully)
    if (!transaction.source) {
      console.warn('Transaction has no source ID:', transaction);
      return;
    }

    const accountId = this.GetAccountId();
    if (!accountId) return;

    // Open the panel and load transaction details
    this.transactionDetailPanelOpen.set(true);

    try {
      await this.transactionService.LoadTransactionDetail(
        accountId,
        IdOf(transaction.source),
        type
      );
    } catch (error) {
      console.error('Failed to load transaction details:', error);
    }
  }

  async Reload(): Promise<void> {
    await this.list()?.Reload();
  }

  private async OnTransferReversed(transferId: string): Promise<void> {
    this.transferReversed.emit();
    await Promise.allSettled([
      this.Reload(),
      this.balanceService.GetBalance(),
      this.transactionService.LoadTransactionDetail(
        this.GetAccountId() ?? '',
        transferId,
        'transfer'
      ),
    ]);
  }

  GetAccountId(): string | null {
    if (this.accountId) return this.accountId;
    if (this.zonelessAccount) return this.zonelessAccount;
    return this.accountService.account()?.id ?? null;
  }

  async OnTransferAccountClick(accountId: string): Promise<void> {
    this.transactionDetailPanelOpen.set(false);
    this.transactionService.ClearSelection();
    await this.router.navigate(['/account/connected-accounts', accountId]);
  }
}
