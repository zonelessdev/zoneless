import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ModalComponent, MoneyPipe } from '../../../../shared';
import type { ReverseTransferDialog } from '../../util/reverse-transfer-dialog';

@Component({
  selector: 'app-reverse-transfer-modal',
  imports: [ModalComponent, MoneyPipe],
  templateUrl: './reverse-transfer-modal.component.html',
  styleUrl: './reverse-transfer-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReverseTransferModalComponent {
  readonly dialog = input.required<ReverseTransferDialog>();

  OnAmountInput(event: Event): void {
    this.dialog().amount.set((event.target as HTMLInputElement).value);
  }
}
