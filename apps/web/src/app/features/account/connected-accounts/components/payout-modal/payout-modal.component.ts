import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { ModalComponent, MoneyPipe } from '../../../../../shared';
import { PlatformSignerComponent } from '../../../components';
import { ConnectedAccountActionsService } from '../../services/connected-account-actions.service';
import { FormatMoney, ParseMoney } from '../../../../../utils';

@Component({
  selector: 'app-payout-modal',
  imports: [ModalComponent, MoneyPipe, PlatformSignerComponent],
  templateUrl: './payout-modal.component.html',
  styleUrl: './payout-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutModalComponent {
  readonly actions = inject(ConnectedAccountActionsService);

  readonly availableCents = computed(() =>
    this.actions.GetAvailableAmount(this.actions.connectedBalance())
  );

  readonly hasBalance = computed(() => this.availableCents() > 0);

  readonly walletLabel = computed(() =>
    this.actions.FormatWalletLabel(this.actions.GetDefaultWallet())
  );

  readonly confirmLabel = computed(() => {
    const amount = ParseMoney(this.actions.payoutAmount());
    const name = this.actions.GetDisplayName();
    const wallet = this.walletLabel();
    return `Pay out ${FormatMoney(
      amount
    )} from ${name}'s balance to ${wallet}.`;
  });

  OnAmountInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.actions.payoutAmount.set(value);
  }

  OnConfirmChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.actions.payoutConfirmed.set(checked);
  }
}
