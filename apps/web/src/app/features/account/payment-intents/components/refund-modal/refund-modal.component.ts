import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ModalComponent, MoneyPipe } from '../../../../../shared';
import { PlatformSignerComponent } from '../../../components';
import type { RefundChoice, RefundDialog } from '../../services/refund-dialog';

@Component({
  selector: 'app-refund-modal',
  imports: [ModalComponent, MoneyPipe, PlatformSignerComponent],
  templateUrl: './refund-modal.component.html',
  styleUrl: './refund-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RefundModalComponent {
  readonly dialog = input.required<RefundDialog>();

  OnAmountInput(event: Event): void {
    this.dialog().amount.set((event.target as HTMLInputElement).value);
  }

  OnReasonChange(event: Event): void {
    const { value } = event.target as HTMLSelectElement;
    this.dialog().reason.set(value as RefundChoice);
  }

  OnNoteInput(event: Event): void {
    this.dialog().note.set((event.target as HTMLTextAreaElement).value);
  }
}
