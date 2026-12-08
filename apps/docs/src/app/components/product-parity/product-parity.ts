import { Component, signal } from '@angular/core';
import type { ParityList } from '../../pages/docs/data/types';
import { ProductParity as BuildProductParity } from '../../pages/docs/parity';
import { ParityTable } from '../parity-table/parity-table';

/**
 * What Stripe offers outside its API, and what Zoneless has of it. The list
 * runs to thousands of features, so it is fetched when the table is shown
 * and is no part of what every page of the docs loads.
 */
@Component({
  selector: 'app-product-parity',
  imports: [ParityTable],
  template: `
    @if (list(); as parity) {
    <app-parity-table [parity]="parity" />
    } @else {
    <p class="loading">Loading the list…</p>
    }
  `,
  styles: `
    .loading {
      font-size: 14px;
      color: rgba(var(--doc-text-rgb), 0.62);
    }
  `,
})
export class ProductParity {
  readonly list = signal<ParityList | null>(null);

  constructor() {
    void import('../../pages/docs/data/parity/product').then((catalog) =>
      this.list.set(
        BuildProductParity(
          catalog.PRODUCT_CATALOG,
          catalog.PRODUCT_CAPABILITIES
        )
      )
    );
  }
}
