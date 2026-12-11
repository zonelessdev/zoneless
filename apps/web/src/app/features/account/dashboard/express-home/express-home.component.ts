import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { TransactionListComponent } from '../../components';
import type { PaginatedListColumn } from '../../../../shared';
import { BalanceService, PersonService } from '../../../../data';
import { MetaService } from '../../../../core';
import { MoneyPipe } from '../../../../shared';

@Component({
  selector: 'app-express-home',
  imports: [MoneyPipe, TransactionListComponent],
  templateUrl: './express-home.component.html',
  styleUrl: './express-home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpressHomeComponent implements OnInit {
  private readonly balanceService = inject(BalanceService);
  readonly personService = inject(PersonService);
  private readonly metaService = inject(MetaService);

  recentTransactionColumns: PaginatedListColumn[] = [
    { header: 'Date', field: 'created', type: 'date' },
    { header: 'Status', field: 'status', type: 'status' },
    {
      header: 'Type',
      field: 'type',
      type: 'text',
      capitalize: true,
      dimmed: true,
    },
    {
      header: 'Net',
      field: 'net',
      type: 'currency-with-code',
      currencyField: 'currency',
      bolded: true,
    },
  ];

  ngOnInit(): void {
    this.metaService.SetMetaTitle('Home');
  }

  GetTotalBalance(): number {
    return (
      this.balanceService.GetAvailableBalance('usdc') +
      this.balanceService.GetPendingBalance('usdc')
    );
  }

  GetAvailableBalance(): number {
    return this.balanceService.GetAvailableBalance('usdc');
  }
}
