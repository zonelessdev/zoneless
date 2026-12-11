import { inject, Injectable } from '@angular/core';
import type { PaymentIntent } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { PaymentIntentService } from '../../../../data';
import { ApiService } from '../../../../core';
import {
  BuildCsv,
  BuildExportFilename,
  DownloadCsv,
  ExportDataset,
  FetchAllPages,
} from '../util/transaction-export';
import { DialogAction, MetadataEdit } from '../../util/actions';

export type PaymentIntentActionEvent = {
  type: 'updated';
  paymentIntent: PaymentIntent;
};

@Injectable()
export class PaymentIntentActionsService {
  private readonly paymentIntentService = inject(PaymentIntentService);
  private readonly api = inject(ApiService);

  readonly events$ = new Subject<PaymentIntentActionEvent>();

  readonly metadata = new MetadataEdit<PaymentIntent>(
    async (target, metadata) => {
      const paymentIntent = await this.paymentIntentService.UpdatePaymentIntent(
        target.id,
        { metadata }
      );
      this.events$.next({ type: 'updated', paymentIntent });
    }
  );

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
}
