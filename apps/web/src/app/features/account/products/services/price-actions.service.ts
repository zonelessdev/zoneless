import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import type { Price } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { Router } from '@angular/router';
import { PriceService } from '../../../../data';
import { CreatePriceInput, UpdatePriceInput } from '@zoneless/shared-schemas';
import { MetadataUpdate } from '../../util/metadata';
import { RunAction } from '../../../../utils';

export type PriceActionEvent =
  | { type: 'created'; price: Price }
  | { type: 'updated'; price: Price }
  | { type: 'archived'; price: Price }
  | { type: 'unarchived'; price: Price }
  | { type: 'deleted'; priceId: string };

@Injectable()
export class PriceActionsService {
  private readonly priceService = inject(PriceService);
  private readonly router = inject(Router);

  /** What the API said of the last panel or dialog action that failed. */
  actionError: WritableSignal<string> = signal('');

  // Edit/create panel state
  panelOpen: WritableSignal<boolean> = signal(false);
  panelMode: WritableSignal<'create' | 'edit'> = signal('create');
  panelLoading: WritableSignal<boolean> = signal(false);
  panelShowErrors: WritableSignal<boolean> = signal(false);
  priceToEdit: WritableSignal<Price | null> = signal(null);

  // Archive dialog state
  archiveDialogOpen = signal(false);
  archiving = signal(false);
  priceToArchive = signal<Price | null>(null);

  // Unarchive dialog state
  unarchiveDialogOpen = signal(false);
  unarchiving = signal(false);
  priceToUnarchive = signal<Price | null>(null);

  // Delete dialog state
  deleteDialogOpen = signal(false);
  deleting = signal(false);
  priceToDelete = signal<Price | null>(null);

  // Metadata dialog state
  metadataDialogOpen: WritableSignal<boolean> = signal(false);
  metadataSaving: WritableSignal<boolean> = signal(false);
  metadataTarget: WritableSignal<Price | null> = signal(null);
  metadataDraft: WritableSignal<Record<string, string>> = signal({});

  productId: WritableSignal<string | null> = signal(null);

  /** Listen to this in catalogue (to reload list) or detail (to refetch / navigate away). */
  readonly events$ = new Subject<PriceActionEvent>();

  CreateEvent(event: PriceActionEvent): void {
    this.events$.next(event);
  }

  OpenCreate(productId?: string): void {
    this.actionError.set('');
    this.productId.set(productId ?? null);
    this.panelMode.set('create');
    this.priceToEdit.set(null);
    this.panelShowErrors.set(false);
    this.panelOpen.set(true);
  }

  OpenEdit(price: Price): void {
    this.actionError.set('');
    this.panelMode.set('edit');
    this.priceToEdit.set(price);
    this.panelShowErrors.set(false);
    this.panelOpen.set(true);
  }

  ClosePanel(): void {
    this.panelOpen.set(false);
    this.priceToEdit.set(null);
    this.panelShowErrors.set(false);
  }

  async Save(data: CreatePriceInput | UpdatePriceInput): Promise<void> {
    await RunAction(this.panelLoading, this.actionError, async () => {
      if (this.panelMode() === 'create') {
        const createData = data as CreatePriceInput;
        const productId = this.productId();
        if (productId) {
          createData.product = productId;
        }
        const price = await this.priceService.CreatePrice(createData);
        this.CreateEvent({ type: 'created', price });
      } else if (this.panelMode() === 'edit') {
        const priceToEdit = this.priceToEdit();
        if (priceToEdit) {
          const price = await this.priceService.UpdatePrice(
            priceToEdit.id,
            data as UpdatePriceInput
          );
          this.CreateEvent({ type: 'updated', price });
        }
      }
      this.ClosePanel();
    });
  }

  OpenArchive(price: Price): void {
    this.actionError.set('');
    this.priceToArchive.set(price);
    this.archiveDialogOpen.set(true);
  }

  async ConfirmArchive(): Promise<void> {
    const price = this.priceToArchive();
    if (!price) return;
    await RunAction(this.archiving, this.actionError, async () => {
      const updatedPrice = await this.priceService.UpdatePrice(price.id, {
        active: false,
      });
      this.CreateEvent({ type: 'archived', price: updatedPrice });
      this.archiveDialogOpen.set(false);
      this.priceToArchive.set(null);
    });
  }

  OpenUnarchive(price: Price): void {
    this.actionError.set('');
    this.priceToUnarchive.set(price);
    this.unarchiveDialogOpen.set(true);
  }

  async ConfirmUnarchive(): Promise<void> {
    const price = this.priceToUnarchive();
    if (!price) return;
    await RunAction(this.unarchiving, this.actionError, async () => {
      const updatedPrice = await this.priceService.UpdatePrice(price.id, {
        active: true,
      });
      this.CreateEvent({ type: 'unarchived', price: updatedPrice });
      this.unarchiveDialogOpen.set(false);
      this.priceToUnarchive.set(null);
    });
  }

  OpenDelete(price: Price): void {
    this.actionError.set('');
    this.priceToDelete.set(price);
    this.deleteDialogOpen.set(true);
  }

  async ConfirmDelete(): Promise<void> {
    const price = this.priceToDelete();
    if (!price) return;
    await RunAction(this.deleting, this.actionError, async () => {
      await this.priceService.DeletePrice(price.id);
      this.CreateEvent({ type: 'deleted', priceId: price.id });
      this.deleteDialogOpen.set(false);
      this.priceToDelete.set(null);
    });
  }

  CopyPriceId(price: Price): void {
    navigator.clipboard.writeText(price.id);
  }

  OpenEditMetadata(price: Price): void {
    this.actionError.set('');
    this.metadataTarget.set(price);
    this.metadataDraft.set({ ...(price.metadata ?? {}) });
    this.metadataDialogOpen.set(true);
  }

  OnMetadataChange(metadata: Record<string, string>): void {
    this.metadataDraft.set(metadata);
  }

  async ConfirmEditMetadata(): Promise<void> {
    const price = this.metadataTarget();
    if (!price) return;
    await RunAction(this.metadataSaving, this.actionError, async () => {
      const updated = await this.priceService.UpdatePrice(price.id, {
        metadata: MetadataUpdate(price.metadata, this.metadataDraft()),
      });
      this.CreateEvent({ type: 'updated', price: updated });
      this.metadataDialogOpen.set(false);
    });
  }
}
