import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import type { Refund } from '@zoneless/shared-types';
import {
  CopyTextComponent,
  MoneyPipe,
  StatusChipComponent,
} from '../../../../../shared';

const REASONS = {
  duplicate: 'Duplicate',
  fraudulent: 'Fraudulent',
  requested_by_customer: 'Requested by customer',
};

/** The refunds of a payment, with what can be done about each. */
@Component({
  selector: 'app-payment-refunds',
  imports: [DatePipe, MoneyPipe, StatusChipComponent, CopyTextComponent],
  templateUrl: './payment-refunds.component.html',
  styleUrl: './payment-refunds.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentRefundsComponent {
  readonly refunds = input.required<Refund[]>();
  readonly send = output<Refund>();
  readonly cancelRefund = output<Refund>();

  Reason({ reason, metadata }: Refund): string {
    return reason ? REASONS[reason] : metadata['note'] ?? '';
  }

  /** What a person has to know about a refund that has not succeeded. */
  Explanation({ status }: Refund): string {
    switch (status) {
      case 'requires_action':
        return 'Waiting for you to sign it with your platform wallet.';
      case 'pending':
        return 'Sent, and not confirmed by the network yet.';
      case 'failed':
        return 'The transaction did not go through. The amount is back on your balance.';
      case 'canceled':
        return 'Canceled before it was sent. The amount is back on your balance.';
      default:
        return '';
    }
  }
}
