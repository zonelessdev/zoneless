import { formatDate } from '@angular/common';
import type { Coupon, Customer, PromotionCode } from '@zoneless/shared-types';
import { FormatMoney } from '../../../../utils';

/** What a coupon takes off: `15% off`, or `$5.00 off`. */
export function FormatTerms(coupon: Coupon): string {
  return coupon.percent_off !== null
    ? `${coupon.percent_off}% off`
    : `${FormatMoney(coupon.amount_off)} off`;
}

/** What a coupon is called: the name customers see, or what it takes off. */
export function CouponTitle(coupon: Coupon): string {
  return coupon.name || FormatTerms(coupon);
}

type Redeemable = Pick<Coupon, 'max_redemptions' | 'times_redeemed'>;

/** How often something was redeemed, of how often it can be: `3 / 100`. */
export function FormatRedemptions({
  max_redemptions,
  times_redeemed,
}: Redeemable): string {
  return max_redemptions === null
    ? `${times_redeemed}`
    : `${times_redeemed} / ${max_redemptions}`;
}

/** Why something that cannot be redeemed cannot be. */
function WhyOver(item: Redeemable, until: number | null): string {
  if (item.max_redemptions !== null) {
    if (item.times_redeemed >= item.max_redemptions) return 'used_up';
  }
  return until !== null && until * 1000 <= Date.now() ? 'expired' : 'inactive';
}

export function CouponStatus(coupon: Coupon): string {
  return coupon.valid ? 'active' : WhyOver(coupon, coupon.redeem_by);
}

export function PromotionCodeStatus(code: PromotionCode): string {
  return code.active ? 'active' : WhyOver(code, code.expires_at);
}

/** Who a customer is, by the ID where the customer was not expanded or is gone. */
function CustomerName(customer: string | Customer): string {
  if (typeof customer === 'string') return customer;
  return customer.name || customer.email || customer.id;
}

/** Who and what a promotion code is for, or a dash for everybody and any order. */
export function FormatRestrictions({
  customer,
  restrictions,
}: PromotionCode): string {
  const { first_time_transaction, minimum_amount } = restrictions;
  const parts = [
    customer && `For ${CustomerName(customer)}`,
    first_time_transaction && 'First order',
    minimum_amount !== null && `From ${FormatMoney(minimum_amount)}`,
  ].filter(Boolean);
  return parts.join(', ') || '—';
}

/** When something ends, as `Mar 4, 2027, 9:30 AM`, or a dash when it does not. */
export function FormatEnd(timestamp: number | null): string {
  return timestamp === null
    ? '—'
    : formatDate(timestamp * 1000, 'MMM d, y, h:mm a', 'en-US');
}

/** A date and time as a person picks it, in their own time zone, as a timestamp. */
export function PickedTime(picked: string): number {
  return Math.floor(new Date(picked).getTime() / 1000);
}
