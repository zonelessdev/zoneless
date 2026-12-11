import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ApiService } from '../../../core';
import {
  PaginatedListColumn,
  PaginatedListComponent,
} from './paginated-list.component';

describe('A list of objects that have an amount', () => {
  function Cells(columns: PaginatedListColumn[], item: object): string[] {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: ApiService, useValue: {} }],
    });
    const fixture = TestBed.createComponent(PaginatedListComponent);
    const list = fixture.componentInstance;
    list.columns = columns;
    list.items.set([{ id: 'in_z_8Hq2', created: 1781222400, ...item }]);
    list.initialLoadComplete.set(true);
    fixture.detectChanges();

    // The amount and its currency are two elements, set apart by the styles.
    const parts = (cell: HTMLElement): HTMLElement[] =>
      Array.from(cell.querySelectorAll<HTMLElement>('span:not(:has(span))'));
    const cells = fixture.nativeElement.querySelectorAll('tbody td');
    return Array.from(cells as NodeListOf<HTMLElement>).map((cell) =>
      parts(cell)
        .map((part) => (part.textContent ?? '').trim())
        .join(' ')
    );
  }

  it('writes cents as dollars, with the currency where the column asks', () => {
    const cells = Cells(
      [
        { header: 'Net', field: 'net', type: 'currency' },
        { header: 'Amount', field: 'amount', type: 'currency-with-code' },
      ],
      { net: 123456, amount: 123456, currency: 'usdc' }
    );

    expect(cells).toEqual(['$1,234.56', '$1,234.56 USDC']);
  });

  it('puts the minus sign of an amount below zero before the dollar', () => {
    const cells = Cells(
      [{ header: 'Amount', field: 'amount', type: 'currency-with-code' }],
      { amount: -1250, currency: 'usdc' }
    );

    expect(cells).toEqual(['-$12.50 USDC']);
  });
});
