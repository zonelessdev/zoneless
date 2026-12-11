import { TestBed } from '@angular/core/testing';
import type { Price } from '@zoneless/shared-types';
import { ConfigService } from '../../../../../data';
import { PriceFormComponent } from './price-form.component';

const monthly = {
  id: 'price_z_7Hq2',
  unit_amount: 123450,
  nickname: 'Standard',
  lookup_key: 'standard_monthly',
  recurring: { interval: 'year' },
} as Partial<Price> as Price;

describe('The form of a price', () => {
  function Open(price: Price | null): PriceFormComponent {
    TestBed.configureTestingModule({
      providers: [{ provide: ConfigService, useValue: {} }],
    });
    const form = TestBed.runInInjectionContext(() => new PriceFormComponent());
    form.mode = price ? 'edit' : 'create';
    form.price = price;
    form.InitializeForm();
    return form;
  }

  it('shows the amount of the price it edits with its cents', () => {
    const form = Open(monthly);

    expect(form.unitAmount()).toBe(1234.5);
    expect(form.interval()).toBe('year');
    expect(form.nickname()).toBe('Standard');
  });

  it('is empty for a new price after it edited one', () => {
    const form = Open(monthly);

    form.mode = 'create';
    form.price = null;
    form.InitializeForm();

    expect(form.unitAmount()).toBe(0);
    expect(form.selectedPricing()).toBe('recurring');
    expect(form.interval()).toBe('month');
    expect(form.nickname()).toBe('');
    expect(form.lookupKey()).toBe('');
  });
});
