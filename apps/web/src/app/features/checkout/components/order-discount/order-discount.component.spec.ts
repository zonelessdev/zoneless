import { TestBed } from '@angular/core/testing';
import type { CheckoutSession } from '@zoneless/shared-types';
import { CheckoutSessionService } from '../../../../data/services/checkout-session.service';
import { OrderDiscountComponent } from './order-discount.component';

const open = {
  url_slug: 'test_4Hd8',
  mode: 'payment',
  allow_promotion_codes: true,
  total_details: { amount_discount: 0 },
} as Partial<CheckoutSession> as CheckoutSession;

const discounted = {
  ...open,
  applied_discount: { code: 'TOTE25', name: 'Tote week', percent_off: 25 },
  total_details: { amount_discount: 1000 },
} as Partial<CheckoutSession> as CheckoutSession;

describe('The discount of an order', () => {
  const ApplyPromotionCode = jest.fn();

  function Show(session: CheckoutSession, locked = false) {
    TestBed.configureTestingModule({
      providers: [
        { provide: CheckoutSessionService, useValue: { ApplyPromotionCode } },
      ],
    });
    const fixture = TestBed.createComponent(OrderDiscountComponent);
    fixture.componentRef.setInput('session', session);
    fixture.componentRef.setInput('locked', locked);
    fixture.detectChanges();
    const changes: CheckoutSession[] = [];
    fixture.componentInstance.sessionChange.subscribe((changed) =>
      changes.push(changed)
    );
    const page: HTMLElement = fixture.nativeElement;
    return { changes, fixture, page, discount: fixture.componentInstance };
  }

  beforeEach(() => ApplyPromotionCode.mockReset());

  it('is the code, what it takes off, and a button to remove it', async () => {
    ApplyPromotionCode.mockResolvedValue(open);
    const { changes, discount, page } = Show(discounted);

    expect(page.textContent).toContain('TOTE25');
    expect(page.textContent).toContain('25% off');
    expect(page.textContent).toContain('10.00');
    expect(page.querySelector('input')).toBeNull();
    expect(page.querySelector('[aria-label="Remove TOTE25"]')).not.toBeNull();

    await discount.Remove();

    expect(ApplyPromotionCode).toHaveBeenCalledWith('test_4Hd8', null);
    expect(changes).toEqual([open]);
  });

  it('gives the order the price a code the buyer enters brings', async () => {
    ApplyPromotionCode.mockResolvedValue(discounted);
    const { changes, discount } = Show(open);

    discount.code.set('  tote25 ');
    await discount.Apply();

    expect(ApplyPromotionCode).toHaveBeenCalledWith('test_4Hd8', 'tote25');
    expect(changes).toEqual([discounted]);
  });

  it('says why a code is refused, and keeps it to be corrected', async () => {
    ApplyPromotionCode.mockRejectedValue(new Error('This code is not valid.'));
    const { changes, discount, fixture, page } = Show(open);

    discount.code.set('TOTE52');
    await discount.Apply();
    fixture.detectChanges();

    expect(page.querySelector('[role="alert"]')?.textContent).toBe(
      'This code is not valid.'
    );
    expect(discount.code()).toBe('TOTE52');
    expect(changes).toEqual([]);
  });

  it('cannot be changed while the buyer pays, nor when the seller gave it', () => {
    expect(Show(discounted, true).page.querySelector('button')).toBeNull();
    TestBed.resetTestingModule();
    const given = { ...discounted, allow_promotion_codes: null };
    expect(
      Show(given as CheckoutSession).page.querySelector('button')
    ).toBeNull();
  });

  it('is not there without a discount or a box to enter one', () => {
    for (const session of [
      { ...open, allow_promotion_codes: false },
      { ...open, mode: 'subscription' },
    ]) {
      TestBed.resetTestingModule();
      expect(Show(session as CheckoutSession).page.textContent?.trim()).toBe(
        ''
      );
    }
  });
});
