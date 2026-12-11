import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DatePipe } from '@angular/common';

import { Transfer } from '@zoneless/shared-types';
import { StatusChipComponent, MoneyPipe } from '../../../../../../shared';
import { IdOf } from '../../../../../../utils';
import { PanelMetadataComponent } from '../../../panel-metadata/panel-metadata.component';

@Component({
  selector: 'app-transfer-detail',
  standalone: true,
  imports: [DatePipe, MoneyPipe, StatusChipComponent, PanelMetadataComponent],
  templateUrl: './transfer-detail.component.html',
  styleUrls: ['./transfer-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferDetailComponent {
  @Input({ required: true }) transfer!: Transfer;
  @Input() isPlatform = false;

  @Output() accountClicked = new EventEmitter<string>();

  OnAccountClick(): void {
    this.accountClicked.emit(IdOf(this.transfer.destination));
  }

  GetCurrency(): string {
    return this.transfer.currency.toUpperCase();
  }

  GetCreatedDate(): number {
    // API returns Unix timestamps in seconds, DatePipe expects milliseconds
    return this.transfer.created * 1000;
  }

  GetDescription(): string | null {
    return this.transfer.description;
  }

  GetId(): string {
    return this.transfer.id;
  }

  GetDestinationId(): string {
    return IdOf(this.transfer.destination);
  }

  GetTransferGroup(): string | null {
    return this.transfer.transfer_group;
  }

  GetSourceAccount(): string {
    return this.transfer.account;
  }

  CopyToClipboard(text: string): void {
    navigator.clipboard.writeText(text);
  }
}
