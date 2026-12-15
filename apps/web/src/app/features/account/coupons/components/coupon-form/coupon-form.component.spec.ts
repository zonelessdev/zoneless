import { TestBed } from '@angular/core/testing';
import type { Coupon } from '@zoneless/shared-types';
import { ProductService } from '../../../../../data';
import { CouponFormComponent } from './coupon-form.component';

describe('The form of a coupon', () => {
  function Open(coupon: Coupon | null = null): CouponFormComponent {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ProductService,
          useValue: { ListProducts: async () => ({ data: [] }) },
        },
      ],
    });
    const fixture = TestBed.createComponent(CouponFormComponent);
    fixture.componentRef.setInput('coupon', coupon);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  it('sends only what was filled in', () => {
    const form = Open();
    form.value.set(12.5);

    expect(form.IsValid()).toBe(true);
    expect(form.CreateData()).toEqual({ percent_off: 12.5 });
  });

  it('sends a fixed amount in cents, with its limits', () => {
    const form = Open();
    form.name.set(' Harvest ');
    form.id.set('HARVEST');
    form.type.set('amount');
    form.value.set(19.99);
    form.forProducts.set(true);
    form.products.set([{ id: 'prod_z_2Lk5', name: 'Enamel Mug' }]);
    form.hasRedeemBy.set(true);
    form.redeemBy.set('2099-03-04T09:30');
    form.hasLimit.set(true);
    form.limit.set(40);

    expect(form.IsValid()).toBe(true);
    expect(form.CreateData()).toEqual({
      name: 'Harvest',
      id: 'HARVEST',
      amount_off: 1999,
      currency: 'usdc',
      applies_to: { products: ['prod_z_2Lk5'] },
      redeem_by: new Date('2099-03-04T09:30').getTime() / 1000,
      max_redemptions: 40,
    });
  });

  it('says what is missing or wrong', () => {
    const form = Open();
    form.id.set('15% off');
    form.value.set(101);
    form.forProducts.set(true);
    form.hasRedeemBy.set(true);
    form.redeemBy.set('2001-03-04T09:30');
    form.hasLimit.set(true);
    form.limit.set(1.5);

    expect(Object.keys(form.errors()).sort()).toEqual([
      'id',
      'limit',
      'products',
      'redeemBy',
      'value',
    ]);
  });

  it('changes only the name of a coupon that exists', () => {
    const form = Open({ name: 'Harvest', percent_off: 10 } as Coupon);
    expect(form.name()).toBe('Harvest');
    form.name.set('Late harvest');

    expect(form.IsValid()).toBe(true);
    expect(form.UpdateData()).toEqual({ name: 'Late harvest' });
  });
});
