import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  inject,
  signal,
  WritableSignal,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { BalanceDetails } from '@zoneless/shared-types';
import { BalanceService, ConfigService } from '../../../../../data';
import { LoaderComponent, MoneyPipe } from '../../../../../shared';
import { DollarsToCents } from '../../../../../utils';

@Component({
  selector: 'app-balance-detail',
  standalone: true,
  imports: [LoaderComponent, MoneyPipe],
  templateUrl: './balance-detail.component.html',
  styleUrls: ['./balance-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BalanceDetailComponent implements OnChanges {
  @Input() isOpen = false;
  @Output() synced = new EventEmitter<void>();

  readonly balanceService = inject(BalanceService);
  private readonly configService = inject(ConfigService);

  syncSuccess: WritableSignal<boolean> = signal(false);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.syncSuccess.set(false);
      this.balanceService.GetBalanceDetails();
    }
  }

  GetDetails(): BalanceDetails | null {
    return this.balanceService.balanceDetails();
  }

  GetWalletUsdc(): number {
    return DollarsToCents(this.GetDetails()?.wallet_usdc ?? 0);
  }

  GetWalletSol(): string {
    const details = this.GetDetails();
    if (!details) return '0.000';
    return details.wallet_sol.toFixed(4);
  }

  GetConnectedAccountsOwed(): number {
    return this.GetDetails()?.connected_accounts_owed ?? 0;
  }

  GetPlatformAvailable(): number {
    return this.GetDetails()?.platform_available ?? 0;
  }

  GetPlatformPending(): number {
    return this.GetDetails()?.platform_pending ?? 0;
  }

  GetWalletAddress(): string {
    return this.GetDetails()?.wallet_address ?? '';
  }

  GetWalletAddressShort(): string {
    const address = this.GetWalletAddress();
    if (!address || address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  GetExplorerUrl(): string {
    if (this.configService.IsSimulatedSettlement()) return '';
    const address = this.GetWalletAddress();
    if (!address) return '';
    const isTestMode = this.balanceService.balance()?.livemode === false;
    const clusterParam = isTestMode ? '?cluster=devnet' : '';
    return `https://explorer.solana.com/address/${address}${clusterParam}`;
  }

  IsSimulatedSettlement(): boolean {
    return this.configService.IsSimulatedSettlement();
  }

  IsInSync(): boolean {
    const details = this.GetDetails();
    if (!details) return true;
    const expected =
      this.GetWalletUsdc() -
      details.connected_accounts_owed -
      details.refunds_waiting -
      details.payouts_waiting;
    return details.platform_available === expected;
  }

  async OnSync(): Promise<void> {
    this.syncSuccess.set(false);
    try {
      await this.balanceService.SyncBalance();
      this.syncSuccess.set(true);
      this.synced.emit();
      setTimeout(() => this.syncSuccess.set(false), 3000);
    } catch (error) {
      console.error('Failed to sync balance:', error);
    }
  }

  CopyToClipboard(text: string): void {
    navigator.clipboard.writeText(text);
  }

  OnViewOnExplorer(): void {
    const url = this.GetExplorerUrl();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
