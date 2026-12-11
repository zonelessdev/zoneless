import { inject, Injectable } from '@angular/core';
import type { Invoice } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { InvoiceService } from '../../../../data';
import { MetadataEdit } from '../../util/actions';

export type InvoiceActionEvent = {
  type: 'updated';
  invoice: Invoice;
};

@Injectable()
export class InvoiceActionsService {
  private readonly invoiceService = inject(InvoiceService);

  readonly events$ = new Subject<InvoiceActionEvent>();

  readonly metadata = new MetadataEdit<Invoice>(async (target, metadata) => {
    const invoice = await this.invoiceService.UpdateInvoice(target.id, {
      metadata,
    });
    this.events$.next({ type: 'updated', invoice });
  });

  CopyInvoiceId(invoice: Invoice): void {
    void navigator.clipboard.writeText(invoice.id);
  }
}
