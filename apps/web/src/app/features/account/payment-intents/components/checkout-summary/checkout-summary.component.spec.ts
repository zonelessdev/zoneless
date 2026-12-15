import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { CheckoutSession } from '@zoneless/shared-types';
import { CheckoutSummaryComponent } from './checkout-summary.component';

const COUPON = {
  id: 'AUTUMN',
  object: 'coupon',
  name: 'Autumn sale',
  percent_off: 25,
  amount_off: null,
};

const SESSION = {
  amount_subtotal: 7200,
  amount_total: 6600,
  total_details: { amount_discount: 600 },
  line_items: {
    data: [
      {
        id: 'li_z_1',
        description: 'Field Notebook',
        quantity: 2,
        amount_subtotal: 2400,
        price: {
          unit_amount: 1200,
          product: {
            id: 'prod_z_1',
            name: 'Field Notebook',
            description: 'Ruled, 96 pages',
            images: ['https://example.com/notebook.png'],
          },
        },
      },
      {
        id: 'li_z_2',
        description: 'Canvas Tote',
        quantity: 1,
        amount_subtotal: 4800,
        price: { unit_amount: 4800, product: 'prod_z_2' },
      },
    ],
  },
  discounts: [{ coupon: COUPON, promotion_code: null }],
};

describe('The checkout summary of a payment', () => {
  function Show(changes: object = {}) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(CheckoutSummaryComponent);
    fixture.componentRef.setInput('session', {
      ...SESSION,
      ...changes,
    } as unknown as CheckoutSession);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const Text = ({ textContent }: Element) =>
      (textContent ?? '').replace(/\s+/g, ' ').trim();
    /** The text of each row, with its cells apart. */
    const Texts = (selector: string) =>
      [...page.querySelectorAll(selector)].map((row) =>
        [...row.querySelectorAll('a, span')].map(Text).join(' ')
      );
    return { page, Texts };
  }

  it('lists what was bought, before the discount', () => {
    const { page, Texts } = Show();

    expect(Texts('tbody tr')).toEqual([
      'Field Notebook Ruled, 96 pages 2 $12.00 $24.00',
      'Canvas Tote 1 $48.00 $48.00',
    ]);
    expect(page.querySelectorAll('tbody img')).toHaveLength(1);
  });

  it('shows how the discount leads to the total', () => {
    expect(Show().Texts('.breakdown-row')).toEqual([
      'Subtotal $72.00',
      'Autumn sale (25% off) -$6.00',
      'Total $66.00',
    ]);
  });

  it('names the discount by the code the buyer entered', () => {
    const promotion_code = {
      code: 'LEAVES25',
      promotion: { type: 'coupon', coupon: COUPON },
    };
    const { Texts } = Show({ discounts: [{ coupon: null, promotion_code }] });

    expect(Texts('.breakdown-row')[1]).toBe('LEAVES25 (25% off) -$6.00');
  });

  it('shows the discount of a coupon that was deleted since', () => {
    const coupon = { id: 'AUTUMN', object: 'coupon', deleted: true };
    const { page, Texts } = Show({
      discounts: [{ coupon, promotion_code: null }],
    });

    expect(Texts('.breakdown-row')[1]).toBe('Discount -$6.00');
    expect(page.querySelector('.breakdown-row a')).toBeNull();
  });

  it('has no line for a discount when there was none', () => {
    const { Texts } = Show({
      amount_total: 7200,
      total_details: { amount_discount: 0 },
      discounts: null,
    });

    expect(Texts('.breakdown-row')).toEqual([
      'Subtotal $72.00',
      'Total $72.00',
    ]);
  });
});
