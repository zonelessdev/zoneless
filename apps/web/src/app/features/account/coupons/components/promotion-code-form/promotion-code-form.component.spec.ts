import { TestBed } from '@angular/core/testing';
import type { Coupon, Customer } from '@zoneless/shared-types';
import { CustomerService } from '../../../../../data';
import { PromotionCodeFormComponent } from './promotion-code-form.component';

const ines = {
  id: 'cus_z_9Qa1',
  name: 'Ines Varga',
  email: 'ines.varga@example.com',
} as Customer;

describe('The form of a promotion code', () => {
  const ListCustomers = jest.fn();

  function Open(coupon: Partial<Coupon> = {}): PromotionCodeFormComponent {
    TestBed.configureTestingModule({
      providers: [{ provide: CustomerService, useValue: { ListCustomers } }],
    });
    const fixture = TestBed.createComponent(PromotionCodeFormComponent);
    fixture.componentRef.setInput('coupon', {
      max_redemptions: null,
      redeem_by: null,
      ...coupon,
    });
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  beforeEach(() => ListCustomers.mockReset().mockResolvedValue([]));

  it('creates a code for everybody when nothing is filled in', () => {
    const form = Open();

    expect(form.IsValid()).toBe(true);
    expect(form.CreateData()).toEqual({
      restrictions: { first_time_transaction: false },
    });
  });

  it('sends who and what the code is for', () => {
    const form = Open();
    form.code.set(' INES10 ');
    form.firstOrder.set(true);
    form.forCustomer.set(true);
    form.customer.set([{ id: ines.id, name: 'Ines Varga' }]);
    form.hasMinimum.set(true);
    form.minimum.set(30.5);
    form.hasLimit.set(true);
    form.limit.set(3);

    expect(form.CreateData()).toEqual({
      code: 'INES10',
      customer: 'cus_z_9Qa1',
      max_redemptions: 3,
      restrictions: {
        first_time_transaction: true,
        minimum_amount: 3050,
        minimum_amount_currency: 'usdc',
      },
    });
  });

  it('holds a code to the limits of its coupon', () => {
    const form = Open({
      max_redemptions: 5,
      redeem_by: new Date('2099-01-01T00:00').getTime() / 1000,
    });
    form.hasLimit.set(true);
    form.limit.set(6);
    form.hasExpiry.set(true);
    form.expiresAt.set('2099-01-02T00:00');

    expect(Object.keys(form.errors()).sort()).toEqual(['expiresAt', 'limit']);
  });

  it('finds a customer who is not among the latest by their email', async () => {
    const form = Open();
    await Promise.resolve();
    ListCustomers.mockClear().mockResolvedValue([ines]);

    await form.FindCustomer('ines');
    expect(ListCustomers).not.toHaveBeenCalled();

    await form.FindCustomer('ines.varga@example.com');
    expect(ListCustomers).toHaveBeenCalledWith({
      email: 'ines.varga@example.com',
    });
    expect(form.customerOptions()).toEqual([
      { id: ines.id, name: 'Ines Varga', detail: ines.email },
    ]);
  });
});
