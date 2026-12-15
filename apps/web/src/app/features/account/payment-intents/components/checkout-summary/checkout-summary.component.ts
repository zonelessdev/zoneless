import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type {
  CheckoutSession,
  CheckoutSessionLineItem,
  Coupon,
  CouponDeleted,
  Product,
} from '@zoneless/shared-types';
import { MoneyPipe } from '../../../../../shared';
import { CouponTitle, FormatTerms } from '../../../coupons/util/coupon-display';

/** A coupon in full, or null for one that was deleted or is an ID alone. */
function CouponOf(
  coupon: string | Coupon | CouponDeleted | null | undefined
): Coupon | null {
  return coupon && typeof coupon === 'object' && !('deleted' in coupon)
    ? coupon
    : null;
}

/** What was bought in a Checkout Session, and how its total comes about. */
@Component({
  selector: 'app-checkout-summary',
  imports: [MoneyPipe, RouterLink],
  templateUrl: './checkout-summary.component.html',
  styleUrl: './checkout-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutSummaryComponent {
  readonly session = input.required<CheckoutSession>();

  readonly items = computed(() =>
    (this.session().line_items?.data ?? []).map((item) => {
      const product = this.ProductOf(item);
      return {
        id: item.id,
        name: item.description ?? product?.name ?? 'Product',
        description: product?.description ?? null,
        image: product?.images[0] ?? null,
        productId: product?.id ?? null,
        quantity: item.quantity ?? 1,
        unitAmount:
          item.price?.unit_amount ??
          item.amount_subtotal / (item.quantity || 1),
        amount: item.amount_subtotal,
      };
    })
  );

  readonly discount = computed(() => {
    const amount = this.session().total_details?.amount_discount ?? 0;
    const given = this.session().discounts?.[0];
    if (!given && amount === 0) return null;

    const code =
      given?.promotion_code && typeof given.promotion_code === 'object'
        ? given.promotion_code
        : null;
    const coupon = CouponOf(code ? code.promotion.coupon : given?.coupon);
    const name = code?.code ?? (coupon && CouponTitle(coupon)) ?? 'Discount';
    const terms = coupon && FormatTerms(coupon);
    return {
      amount,
      label: terms && terms !== name ? `${name} (${terms})` : name,
      couponId: coupon?.id ?? null,
    };
  });

  private ProductOf({ price }: CheckoutSessionLineItem): Product | null {
    const product = price?.product;
    return product && typeof product === 'object' ? product : null;
  }
}
