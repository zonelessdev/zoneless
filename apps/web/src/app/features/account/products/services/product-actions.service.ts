import { inject, Injectable } from '@angular/core';
import type { Product, Price } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { ProductService } from '../../../../data';
import {
  CreateProductInput,
  UpdateProductInput,
} from '@zoneless/shared-schemas';
import { DialogAction, FormPanel, MetadataEdit } from '../../util/actions';

export type ProductActionEvent =
  | { type: 'created'; product: Product }
  | { type: 'updated'; product: Product }
  | { type: 'archived'; product: Product }
  | { type: 'unarchived'; product: Product }
  | { type: 'deleted'; productId: string };

@Injectable()
export class ProductActionsService {
  private readonly productService = inject(ProductService);

  /** Listen to this in the catalogue (to reload it) or a detail page (to refetch or navigate away). */
  readonly events$ = new Subject<ProductActionEvent>();

  readonly panel = new FormPanel<
    Product,
    CreateProductInput,
    UpdateProductInput
  >({
    create: async (data) => {
      const product = await this.productService.CreateProduct(data);
      this.events$.next({ type: 'created', product });
    },
    update: (editing, data) => this.Update(editing, data, 'updated'),
  });

  readonly archive = new DialogAction<Product>((product) =>
    this.Update(product, { active: false }, 'archived')
  );

  readonly unarchive = new DialogAction<Product>((product) =>
    this.Update(product, { active: true }, 'unarchived')
  );

  readonly delete = new DialogAction<Product>(async (product) => {
    await this.productService.DeleteProduct(product.id);
    this.events$.next({ type: 'deleted', productId: product.id });
  });

  readonly metadata = new MetadataEdit<Product>((product, metadata) =>
    this.Update(product, { metadata }, 'updated')
  );

  readonly setDefaultPrice = new DialogAction<Price>(async (price) => {
    const product = await this.productService.UpdateProduct(
      price.product as string,
      { default_price: price.id }
    );
    this.events$.next({ type: 'updated', product });
  });

  private async Update(
    target: Product,
    data: UpdateProductInput,
    type: 'updated' | 'archived' | 'unarchived'
  ): Promise<void> {
    const product = await this.productService.UpdateProduct(target.id, data);
    this.events$.next({ type, product });
  }
}
