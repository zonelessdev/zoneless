/** @jest-environment node */

import { Injector } from '@angular/core';
import type { Coupon, PromotionCode } from '@zoneless/shared-types';
import { CouponService } from '../../../../data';
import { CouponActionsService } from './coupon-actions.service';

describe('CouponActionsService', () => {
  const coupon = { id: 'HARVEST15' } as Coupon;
  const code = { id: 'promo_z_3Wn7', code: 'HARVEST' } as PromotionCode;

  function Build(couponService: Partial<CouponService>) {
    const actions = Injector.create({
      providers: [
        CouponActionsService,
        { provide: CouponService, useValue: couponService },
      ],
    }).get(CouponActionsService);
    const events: unknown[] = [];
    actions.events$.subscribe((event) => events.push(event));
    return { actions, events };
  }

  it('reports a coupon deleted when the API agrees', async () => {
    const DeleteCoupon = jest.fn().mockResolvedValue(undefined);
    const { actions, events } = Build({ DeleteCoupon });

    actions.delete.Open(coupon);
    await actions.delete.Confirm();

    expect(DeleteCoupon).toHaveBeenCalledWith('HARVEST15');
    expect(events).toEqual([{ type: 'deleted', couponId: 'HARVEST15' }]);
  });

  it('creates a promotion code for the coupon it was opened on', async () => {
    const CreatePromotionCode = jest.fn().mockResolvedValue(code);
    const { actions, events } = Build({ CreatePromotionCode });

    actions.createCode.Open(coupon);
    await actions.createCode.Confirm({ code: 'HARVEST' });

    expect(CreatePromotionCode).toHaveBeenCalledWith({
      code: 'HARVEST',
      promotion: { type: 'coupon', coupon: 'HARVEST15' },
    });
    expect(events).toEqual([{ type: 'codes_changed' }]);
  });

  it('keeps the dialog open when a code cannot be activated', async () => {
    const { actions, events } = Build({
      UpdatePromotionCode: jest
        .fn()
        .mockRejectedValue(new Error('The code has been used up.')),
    });

    actions.activateCode.Open(code);
    await actions.activateCode.Confirm();

    expect(actions.activateCode.error()).toBe('The code has been used up.');
    expect(actions.activateCode.open()).toBe(true);
    expect(events).toEqual([]);
  });
});
