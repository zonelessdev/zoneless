import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import type { Coupon, PromotionCode } from '@zoneless/shared-types';

import { MetaService } from '../../../../../core';
import { CouponService, ProductService } from '../../../../../data';
import {
  AnyPaginatedList,
  CopyTextComponent,
  PaginatedListColumn,
  PaginatedListComponent,
  PopupMenuAction,
  PopupMenuComponent,
  StatusChipComponent,
} from '../../../../../shared';
import {
  EventsListComponent,
  MetadataSectionComponent,
} from '../../../components';
import { CouponActionsHostComponent } from '../../components/coupon-actions-host/coupon-actions-host.component';
import {
  CouponActionEvent,
  CouponActionsService,
} from '../../services/coupon-actions.service';
import {
  CouponStatus,
  CouponTitle,
  FormatEnd,
  FormatRedemptions,
  FormatRestrictions,
  FormatTerms,
  PromotionCodeStatus,
} from '../../util/coupon-display';

/** A coupon, with its promotion codes. */
@Component({
  selector: 'app-coupon-detail',
  imports: [
    CopyTextComponent,
    CouponActionsHostComponent,
    EventsListComponent,
    MetadataSectionComponent,
    PaginatedListComponent,
    PopupMenuComponent,
    RouterLink,
    StatusChipComponent,
  ],
  templateUrl: './coupon-detail.component.html',
  styleUrl: './coupon-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouponDetailComponent implements OnInit {
  private readonly couponService = inject(CouponService);
  private readonly productService = inject(ProductService);
  private readonly metaService = inject(MetaService);
  private readonly router = inject(Router);
  readonly actions = inject(CouponActionsService);

  private readonly codes = viewChild<AnyPaginatedList>('codes');

  readonly couponId =
    inject(ActivatedRoute).snapshot.paramMap.get('couponId') ?? '';
  readonly coupon = signal<Coupon | null>(null);
  readonly error = signal('');
  /** The products the coupon is for, or none when it is for every product. */
  readonly products = signal<{ id: string; name: string }[]>([]);

  readonly CouponStatus = CouponStatus;
  readonly CouponTitle = CouponTitle;
  readonly FormatEnd = FormatEnd;
  readonly FormatRedemptions = FormatRedemptions;
  readonly FormatTerms = FormatTerms;

  readonly codeQuery = {
    coupon: this.couponId,
    'expand[]': 'data.customer',
  };

  readonly menu: PopupMenuAction[] = [
    {
      title: 'Delete coupon',
      action: (item: Coupon) => this.actions.delete.Open(item),
    },
  ];

  readonly codeColumns: PaginatedListColumn[] = [
    { header: 'Code', field: 'code', type: 'text', bolded: true },
    {
      header: 'Restrictions',
      field: 'restrictions',
      type: 'text',
      formatter: (item) => FormatRestrictions(item as PromotionCode),
    },
    {
      header: 'Redemptions',
      field: 'times_redeemed',
      type: 'text',
      formatter: (item) => FormatRedemptions(item as PromotionCode),
    },
    {
      header: 'Status',
      field: 'active',
      type: 'status',
      formatter: (item) => PromotionCodeStatus(item as PromotionCode),
    },
    {
      header: 'Expires',
      field: 'expires_at',
      type: 'text',
      formatter: (item) => FormatEnd((item as PromotionCode).expires_at),
    },
    {
      header: '',
      field: '',
      type: 'actions',
      actions: [
        {
          title: 'Copy code',
          action: (item: PromotionCode) => this.actions.CopyCode(item),
        },
        {
          title: 'Edit metadata',
          action: (item: PromotionCode) => this.actions.codeMetadata.Open(item),
        },
        {
          title: 'Deactivate',
          action: (item: PromotionCode) =>
            this.actions.deactivateCode.Open(item),
          hidden: (item: PromotionCode) => !item.active,
        },
        {
          title: 'Activate',
          action: (item: PromotionCode) => this.actions.activateCode.Open(item),
          hidden: (item: PromotionCode) =>
            PromotionCodeStatus(item) !== 'inactive',
          disabled: () => !this.coupon()?.valid,
        },
      ],
    },
  ];

  constructor() {
    this.actions.events$
      .pipe(takeUntilDestroyed())
      .subscribe((event) => this.OnAction(event));
  }

  async ngOnInit(): Promise<void> {
    this.metaService.SetMetaTitle('Coupon');
    try {
      const coupon = await this.couponService.GetCoupon(this.couponId);
      this.coupon.set(coupon);
      this.metaService.SetMetaTitle(CouponTitle(coupon));
      this.products.set(
        await Promise.all((coupon.applies_to?.products ?? []).map(this.Product))
      );
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : 'The coupon was not loaded.'
      );
    }
  }

  private OnAction(event: CouponActionEvent): void {
    switch (event.type) {
      case 'updated':
        this.coupon.set(event.coupon);
        break;
      case 'codes_changed':
        void this.codes()?.Reload();
        break;
      case 'deleted':
        void this.router.navigate(['/account/products'], {
          queryParams: { tab: 'coupons' },
        });
        break;
    }
  }

  /** The product with an ID. One that has been deleted is shown by its ID. */
  private readonly Product = async (id: string) => {
    try {
      return { id, name: (await this.productService.GetProduct(id)).name };
    } catch {
      return { id, name: id };
    }
  };
}
