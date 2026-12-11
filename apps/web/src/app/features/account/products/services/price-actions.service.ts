import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import type { Price } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { PriceService } from '../../../../data';
import { CreatePriceInput, UpdatePriceInput } from '@zoneless/shared-schemas';
import { DialogAction, FormPanel, MetadataEdit } from '../../util/actions';

export type PriceActionEvent =
  | { type: 'created'; price: Price }
  | { type: 'updated'; price: Price }
  | { type: 'archived'; price: Price }
  | { type: 'unarchived'; price: Price }
  | { type: 'deleted'; priceId: string };

@Injectable()
export class PriceActionsService {
  private readonly priceService = inject(PriceService);

  /** The product a price that is being created is for. */
  productId: WritableSignal<string | null> = signal(null);

  /** Listen to this in a list (to reload it) or a detail page (to refetch or navigate away). */
  readonly events$ = new Subject<PriceActionEvent>();

  readonly panel = new FormPanel<Price, CreatePriceInput, UpdatePriceInput>({
    create: async (data) => {
      const productId = this.productId();
      const price = await this.priceService.CreatePrice(
        productId ? { ...data, product: productId } : data
      );
      this.events$.next({ type: 'created', price });
    },
    update: (editing, data) => this.Update(editing, data, 'updated'),
  });

  readonly archive = new DialogAction<Price>((price) =>
    this.Update(price, { active: false }, 'archived')
  );

  readonly unarchive = new DialogAction<Price>((price) =>
    this.Update(price, { active: true }, 'unarchived')
  );

  readonly delete = new DialogAction<Price>(async (price) => {
    await this.priceService.DeletePrice(price.id);
    this.events$.next({ type: 'deleted', priceId: price.id });
  });

  readonly metadata = new MetadataEdit<Price>((price, metadata) =>
    this.Update(price, { metadata }, 'updated')
  );

  OpenCreate(productId?: string): void {
    this.productId.set(productId ?? null);
    this.panel.OpenCreate();
  }

  CopyPriceId(price: Price): void {
    void navigator.clipboard.writeText(price.id);
  }

  private async Update(
    target: Price,
    data: UpdatePriceInput,
    type: 'updated' | 'archived' | 'unarchived'
  ): Promise<void> {
    const price = await this.priceService.UpdatePrice(target.id, data);
    this.events$.next({ type, price });
  }
}
