import type { Coupon, Customer, PromotionCode } from '@zoneless/shared-types';
import {
  CouponStatus,
  CouponTitle,
  FormatRedemptions,
  FormatRestrictions,
  FormatTerms,
  PromotionCodeStatus,
} from './coupon-display';

const coupon = {
  id: 'HARVEST15',
  name: null,
  percent_off: 12.5,
  amount_off: null,
  max_redemptions: null,
  times_redeemed: 3,
  redeem_by: null,
  valid: true,
} as Partial<Coupon> as Coupon;

const code = {
  active: true,
  customer: null,
  expires_at: null,
  max_redemptions: null,
  times_redeemed: 0,
  restrictions: {
    first_time_transaction: false,
    minimum_amount: null,
    minimum_amount_currency: null,
  },
} as Partial<PromotionCode> as PromotionCode;

describe('A coupon in the dashboard', () => {
  it('is called by its name, or by what it takes off', () => {
    const fixed = { ...coupon, percent_off: null, amount_off: 500 };
    expect(FormatTerms(fixed)).toBe('$5.00 off');
    expect(CouponTitle(coupon)).toBe('12.5% off');
    expect(CouponTitle({ ...coupon, name: 'Harvest' })).toBe('Harvest');
  });

  it('shows its limit beside how often it was redeemed', () => {
    expect(FormatRedemptions(coupon)).toBe('3');
    expect(FormatRedemptions({ ...coupon, max_redemptions: 40 })).toBe(
      '3 / 40'
    );
  });

  it('says why it is over', () => {
    const over = { ...coupon, valid: false };
    expect(CouponStatus(coupon)).toBe('active');
    expect(CouponStatus({ ...over, redeem_by: 1 })).toBe('expired');
    expect(CouponStatus({ ...over, max_redemptions: 3 })).toBe('used_up');
  });
});

describe('A promotion code in the dashboard', () => {
  it('is inactive when it was turned off', () => {
    expect(PromotionCodeStatus(code)).toBe('active');
    expect(PromotionCodeStatus({ ...code, active: false })).toBe('inactive');
  });

  it('says who and what it is for', () => {
    expect(FormatRestrictions(code)).toBe('—');
    expect(
      FormatRestrictions({
        ...code,
        customer: { id: 'cus_z_1', name: 'Ines Varga' } as Customer,
        restrictions: {
          first_time_transaction: true,
          minimum_amount: 2500,
          minimum_amount_currency: 'usdc',
        },
      })
    ).toBe('For Ines Varga, First order, From $25.00');
    expect(FormatRestrictions({ ...code, customer: 'cus_z_1' })).toBe(
      'For cus_z_1'
    );
  });
});
