import { inject, Injectable } from '@angular/core';
import type { Coupon, PromotionCode } from '@zoneless/shared-types';
import {
  CreateCouponInput,
  CreatePromotionCodeInput,
  UpdateCouponInput,
  UpdatePromotionCodeInput,
} from '@zoneless/shared-schemas';
import { Subject } from 'rxjs';
import { CouponService } from '../../../../data';
import { DialogAction, FormPanel, MetadataEdit } from '../../util/actions';

export type CouponActionEvent =
  | { type: 'created'; coupon: Coupon }
  | { type: 'updated'; coupon: Coupon }
  | { type: 'deleted'; couponId: string }
  | { type: 'codes_changed' };

@Injectable()
export class CouponActionsService {
  private readonly couponService = inject(CouponService);

  /** Listen to this in a list (to reload it) or a detail page (to refetch or navigate away). */
  readonly events$ = new Subject<CouponActionEvent>();

  readonly panel = new FormPanel<Coupon, CreateCouponInput, UpdateCouponInput>({
    create: async (data) => {
      const coupon = await this.couponService.CreateCoupon(data);
      this.events$.next({ type: 'created', coupon });
    },
    update: (editing, data) => this.Update(editing, data),
  });

  readonly delete = new DialogAction<Coupon>(async ({ id }) => {
    await this.couponService.DeleteCoupon(id);
    this.events$.next({ type: 'deleted', couponId: id });
  });

  readonly metadata = new MetadataEdit<Coupon>((coupon, metadata) =>
    this.Update(coupon, { metadata })
  );

  /** Creates a promotion code for a coupon. */
  readonly createCode = new DialogAction<
    Coupon,
    Omit<CreatePromotionCodeInput, 'promotion'>
  >(async ({ id }, data) => {
    await this.couponService.CreatePromotionCode({
      ...data,
      promotion: { type: 'coupon', coupon: id },
    });
    this.events$.next({ type: 'codes_changed' });
  });

  readonly deactivateCode = new DialogAction<PromotionCode>((code) =>
    this.UpdateCode(code, { active: false })
  );

  readonly activateCode = new DialogAction<PromotionCode>((code) =>
    this.UpdateCode(code, { active: true })
  );

  readonly codeMetadata = new MetadataEdit<PromotionCode>((code, metadata) =>
    this.UpdateCode(code, { metadata })
  );

  CopyCode({ code }: PromotionCode): void {
    void navigator.clipboard.writeText(code);
  }

  private async Update(target: Coupon, data: UpdateCouponInput): Promise<void> {
    const coupon = await this.couponService.UpdateCoupon(target.id, data);
    this.events$.next({ type: 'updated', coupon });
  }

  private async UpdateCode(
    { id }: PromotionCode,
    data: UpdatePromotionCodeInput
  ): Promise<void> {
    await this.couponService.UpdatePromotionCode(id, data);
    this.events$.next({ type: 'codes_changed' });
  }
}
