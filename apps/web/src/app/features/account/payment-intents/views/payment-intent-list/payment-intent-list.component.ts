import {
  ChangeDetectionStrategy,
  Component,
  WritableSignal,
  signal,
  inject,
  viewChild,
  DestroyRef,
  OnInit,
} from '@angular/core';
import {
  AnyPaginatedList,
  PaginatedListComponent,
  PaginatedListColumn,
} from '../../../../../shared';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import type { Customer, PaymentIntent } from '@zoneless/shared-types';
import { MetaService } from '../../../../../core';
import { PaymentIntentActionsHostComponent } from '../../components/payment-intent-actions-host/payment-intent-actions-host.component';
import { TransactionListComponent } from '../../../components';
import { PaymentIntentActionsService } from '../../services/payment-intent-actions.service';
import {
  AmountLeft,
  ChargeOf,
  PaymentStatus,
} from '../../../util/payment-status';
import {
  BalanceTransactionExportDataset,
  ExportDataset,
  PaymentIntentExportDataset,
} from '../../util/transaction-export';

type TransactionsTab = 'payments' | 'payouts' | 'topups' | 'transfers' | 'all';
type PaymentsStatusTab =
  | 'all'
  | 'succeeded'
  | 'incomplete'
  | 'canceled'
  | 'uncaptured';

@Component({
  selector: 'app-payment-intent-list',
  imports: [
    PaginatedListComponent,
    PaymentIntentActionsHostComponent,
    TransactionListComponent,
  ],
  templateUrl: './payment-intent-list.component.html',
  styleUrl: './payment-intent-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentIntentListComponent implements OnInit {
  readonly route = inject(ActivatedRoute);
  readonly actions = inject(PaymentIntentActionsService);
  private readonly metaService = inject(MetaService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly paymentList = viewChild<AnyPaginatedList>('paymentList');

  transactionsTab: WritableSignal<TransactionsTab> = signal('payments');
  paymentsStatusTab: WritableSignal<PaymentsStatusTab> = signal('all');

  paymentIntentColumns: PaginatedListColumn[] = [
    {
      header: 'Amount',
      field: 'amount',
      type: 'currency-with-code',
      bolded: true,
    },
    {
      header: '',
      field: 'status',
      type: 'status',
      formatter: (item: unknown) => PaymentStatus(item as PaymentIntent),
    },
    {
      header: 'Payment method',
      field: 'payment_method',
      type: 'text',
      formatter: (item: unknown) =>
        this.FormatPaymentMethod(item as PaymentIntent),
    },
    {
      header: 'Description',
      field: 'description',
      type: 'text',
      dimmed: true,
      formatter: (item: unknown) => {
        const paymentIntent = item as PaymentIntent;
        return paymentIntent.description ?? paymentIntent.id;
      },
    },
    {
      header: 'Customer',
      field: 'customer',
      type: 'text',
      dimmed: true,
      formatter: (item: unknown) => this.FormatCustomer(item as PaymentIntent),
    },
    {
      header: 'Date',
      field: 'created',
      type: 'date',
      dimmed: true,
    },
    {
      header: '',
      field: '',
      type: 'actions',
      actions: [
        {
          title: 'Refund payment',
          hidden: (item: PaymentIntent) => AmountLeft(ChargeOf(item)) <= 0,
          action: (item: PaymentIntent) => this.OnRefund(item),
        },
        {
          title: 'Copy payment ID',
          action: (item: PaymentIntent) => this.CopyPaymentId(item),
        },
      ],
    },
  ];

  activityColumns: PaginatedListColumn[] = [
    {
      header: 'Amount',
      field: 'amount',
      type: 'currency-with-code',
      currencyField: 'currency',
      bolded: true,
    },
    {
      header: '',
      field: 'status',
      type: 'status',
    },
    {
      header: 'Type',
      field: 'type',
      type: 'text',
      capitalize: true,
      dimmed: true,
    },
    {
      header: 'Description',
      field: 'description',
      type: 'text',
      dimmed: true,
      formatter: (item: unknown) => {
        const tx = item as { description?: string | null; id: string };
        return tx.description ?? tx.id;
      },
    },
    {
      header: 'Date',
      field: 'created',
      type: 'date',
      dimmed: true,
    },
    {
      header: 'Net',
      field: 'net',
      type: 'currency-with-code',
      currencyField: 'currency',
      dimmed: true,
    },
  ];

  paymentIntentsQueryParams: WritableSignal<Record<string, string>> = signal(
    {}
  );
  paymentIntentsExpand: WritableSignal<string[]> = signal([
    'customer',
    'latest_charge',
  ]);

  payoutQueryParams = { type: 'payout' };
  topupQueryParams = { type: 'topup' };
  transferQueryParams = { type: 'transfer' };

  private customerFilter: string | null = null;

  ngOnInit(): void {
    this.metaService.SetMetaTitle('Transactions');
    this.customerFilter = this.route.snapshot.queryParamMap.get('customer');
    this.SyncPaymentIntentsQueryParams();
    this.actions.events$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.paymentList()?.Reload());
  }

  SetTransactionsTab(tab: TransactionsTab): void {
    this.transactionsTab.set(tab);
  }

  GetExportDataset(): ExportDataset {
    switch (this.transactionsTab()) {
      case 'payments':
        return PaymentIntentExportDataset(this.paymentIntentsQueryParams());
      case 'payouts':
        return BalanceTransactionExportDataset(this.payoutQueryParams);
      case 'topups':
        return BalanceTransactionExportDataset(this.topupQueryParams);
      case 'transfers':
        return BalanceTransactionExportDataset(this.transferQueryParams);
      case 'all':
        return BalanceTransactionExportDataset();
    }
  }

  SetPaymentsStatusTab(tab: PaymentsStatusTab): void {
    this.paymentsStatusTab.set(tab);
    this.SyncPaymentIntentsQueryParams();
  }

  private SyncPaymentIntentsQueryParams(): void {
    const params: Record<string, string> = {};
    if (this.customerFilter) {
      params['customer'] = this.customerFilter;
    }

    switch (this.paymentsStatusTab()) {
      case 'succeeded':
        params['status'] = 'succeeded';
        break;
      case 'incomplete':
        params['status'] = 'incomplete';
        break;
      case 'canceled':
        params['status'] = 'canceled';
        break;
      case 'uncaptured':
        params['status'] = 'requires_capture';
        break;
      case 'all':
      default:
        break;
    }

    this.paymentIntentsQueryParams.set(params);
  }

  private FormatPaymentMethod(paymentIntent: PaymentIntent): string {
    const types = paymentIntent.payment_method_types ?? [];
    if (types.includes('crypto')) {
      return 'USDC';
    }
    if (types.length > 0) {
      return types[0]
        .split('_')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
    }
    if (paymentIntent.payment_method) {
      return this.ShortenId(paymentIntent.payment_method);
    }
    return '—';
  }

  private FormatCustomer(paymentIntent: PaymentIntent): string {
    const customer = paymentIntent.customer;
    if (!customer) return '—';
    if (typeof customer === 'string') return customer;
    const expanded = customer as Customer;
    return expanded.email ?? expanded.name ?? expanded.id;
  }

  private ShortenId(id: string): string {
    if (id.length <= 12) return id;
    return `${id.slice(0, 6)}...${id.slice(-4)}`;
  }

  private OnRefund(paymentIntent: PaymentIntent): void {
    const charge = ChargeOf(paymentIntent);
    if (charge) void this.actions.refund.Open(charge);
  }

  private CopyPaymentId(paymentIntent: PaymentIntent): void {
    void navigator.clipboard.writeText(paymentIntent.id);
  }
}
