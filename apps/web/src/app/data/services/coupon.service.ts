import { Injectable, inject } from '@angular/core';
import { Coupon, PromotionCode } from '@zoneless/shared-types';
import {
  CreateCouponInput,
  CreatePromotionCodeInput,
  UpdateCouponInput,
  UpdatePromotionCodeInput,
} from '@zoneless/shared-schemas';
import { ApiService } from '../../core';

/** Which products a coupon is for, which the API leaves out unless asked. */
const expand = ['applies_to'];

const Path = (couponId: string) => `coupons/${encodeURIComponent(couponId)}`;

/** Coupons, and the promotion codes customers redeem them with. */
@Injectable({
  providedIn: 'root',
})
export class CouponService {
  private readonly api = inject(ApiService);

  GetCoupon(couponId: string): Promise<Coupon> {
    return this.api.Call<Coupon>('GET', `${Path(couponId)}?expand[]=${expand}`);
  }

  CreateCoupon(data: CreateCouponInput): Promise<Coupon> {
    return this.api.Call<Coupon>('POST', 'coupons', { ...data, expand });
  }

  UpdateCoupon(couponId: string, data: UpdateCouponInput): Promise<Coupon> {
    return this.api.Call<Coupon>('POST', Path(couponId), { ...data, expand });
  }

  async DeleteCoupon(couponId: string): Promise<void> {
    await this.api.Call<void>('DELETE', Path(couponId));
  }

  CreatePromotionCode(data: CreatePromotionCodeInput): Promise<PromotionCode> {
    return this.api.Call<PromotionCode>('POST', 'promotion_codes', data);
  }

  UpdatePromotionCode(
    promotionCodeId: string,
    data: UpdatePromotionCodeInput
  ): Promise<PromotionCode> {
    return this.api.Call<PromotionCode>(
      'POST',
      `promotion_codes/${promotionCodeId}`,
      data
    );
  }
}
