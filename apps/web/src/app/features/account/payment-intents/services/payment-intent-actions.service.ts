import { inject, Injectable } from '@angular/core';
import type { PaymentIntent, Refund } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { PaymentIntentService, RefundService } from '../../../../data';
import { ApiService } from '../../../../core';
import {
  BuildCsv,
  BuildExportFilename,
  DownloadCsv,
  ExportDataset,
  FetchAllPages,
} from '../util/transaction-export';
import { DialogAction, MetadataEdit } from '../../util/actions';
import { IdOf } from '../../../../utils';
import { RefundDialog } from './refund-dialog';

export type PaymentIntentActionEvent = {
  type: 'updated';
  paymentIntentId: string;
};

@Injectable()
export class PaymentIntentActionsService {
  private readonly paymentIntentService = inject(PaymentIntentService);
  private readonly refundService = inject(RefundService);
  private readonly api = inject(ApiService);

  readonly events$ = new Subject<PaymentIntentActionEvent>();

  readonly metadata = new MetadataEdit<PaymentIntent>(
    async (target, metadata) => {
      const paymentIntent = await this.paymentIntentService.UpdatePaymentIntent(
        target.id,
        { metadata }
      );
      this.Updated(paymentIntent.id);
    }
  );

  readonly refund = new RefundDialog((id) => this.Updated(id));

  readonly cancelRefund = new DialogAction<Refund>(async (refund) => {
    await this.refundService.CancelRefund(refund.id);
    if (refund.payment_intent) this.Updated(IdOf(refund.payment_intent));
  });

  /** The dialog that exports the payments of a tab to a CSV file. */
  readonly export = new DialogAction<ExportDataset>(async (dataset) => {
    const items = await FetchAllPages(
      this.api,
      dataset.endpoint,
      dataset.queryParams
    );
    if (items.length === 0) {
      throw new Error(`No ${dataset.tabLabel} to export.`);
    }
    DownloadCsv(
      BuildExportFilename(dataset.filenameStem),
      BuildCsv(dataset, items)
    );
  });

  private Updated(paymentIntentId: string): void {
    this.events$.next({ type: 'updated', paymentIntentId });
  }
}
