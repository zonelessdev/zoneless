import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MetadataEditModalComponent } from '../../../components';
import { ConfirmDialogComponent, MoneyPipe } from '../../../../../shared';
import { RefundModalComponent } from '../refund-modal/refund-modal.component';
import { PaymentIntentActionsService } from '../../services/payment-intent-actions.service';

@Component({
  selector: 'app-payment-intent-actions-host',
  imports: [
    MetadataEditModalComponent,
    ConfirmDialogComponent,
    RefundModalComponent,
    MoneyPipe,
  ],
  templateUrl: './payment-intent-actions-host.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentIntentActionsHostComponent {
  readonly actions = inject(PaymentIntentActionsService);
}
