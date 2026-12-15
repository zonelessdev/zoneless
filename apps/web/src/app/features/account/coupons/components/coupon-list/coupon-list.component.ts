import {
  ChangeDetectionStrategy,
  Component,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { Coupon } from '@zoneless/shared-types';

import {
  AnyPaginatedList,
  PaginatedListColumn,
  PaginatedListComponent,
} from '../../../../../shared';
import { CouponActionsService } from '../../services/coupon-actions.service';
import {
  CouponStatus,
  CouponTitle,
  FormatEnd,
  FormatRedemptions,
  FormatTerms,
} from '../../util/coupon-display';
import { CouponActionsHostComponent } from '../coupon-actions-host/coupon-actions-host.component';

/** The coupons of a platform, a tab of the product catalogue. */
@Component({
  selector: 'app-coupon-list',
  imports: [CouponActionsHostComponent, PaginatedListComponent],
  template: `
    <app-paginated-list
      #list
      endpoint="coupons"
      [columns]="columns"
      [limit]="10"
      rowLinkPrefix="/account/coupons"
    ></app-paginated-list>
    <app-coupon-actions-host></app-coupon-actions-host>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouponListComponent {
  private readonly actions = inject(CouponActionsService);
  private readonly list = viewChild<AnyPaginatedList>('list');

  readonly columns: PaginatedListColumn[] = [
    {
      header: 'Coupon',
      field: 'name',
      type: 'text',
      bolded: true,
      formatter: (item) => CouponTitle(item as Coupon),
    },
    {
      header: 'Terms',
      field: 'percent_off',
      type: 'text',
      formatter: (item) => FormatTerms(item as Coupon),
    },
    {
      header: 'Redemptions',
      field: 'times_redeemed',
      type: 'text',
      formatter: (item) => FormatRedemptions(item as Coupon),
    },
    {
      header: 'Status',
      field: 'valid',
      type: 'status',
      formatter: (item) => CouponStatus(item as Coupon),
    },
    {
      header: 'Redeem by',
      field: 'redeem_by',
      type: 'text',
      formatter: (item) => FormatEnd((item as Coupon).redeem_by),
    },
    {
      header: 'Created',
      field: 'created',
      type: 'date',
    },
    {
      header: '',
      field: '',
      type: 'actions',
      actions: [
        {
          title: 'Create promotion code',
          action: (item: Coupon) => this.actions.createCode.Open(item),
          disabled: (item: Coupon) => !item.valid,
        },
        {
          title: 'Edit coupon',
          action: (item: Coupon) => this.actions.panel.OpenEdit(item),
        },
        {
          title: 'Delete coupon',
          action: (item: Coupon) => this.actions.delete.Open(item),
        },
      ],
    },
  ];

  constructor() {
    this.actions.events$
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.list()?.Reload());
  }
}
