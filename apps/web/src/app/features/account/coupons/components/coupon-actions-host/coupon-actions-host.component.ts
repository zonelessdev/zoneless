import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import {
  ConfirmDialogComponent,
  SlidePanelComponent,
} from '../../../../../shared';
import { MetadataEditModalComponent } from '../../../components';
import { CouponActionsService } from '../../services/coupon-actions.service';
import { CouponFormComponent } from '../coupon-form/coupon-form.component';
import { PromotionCodeFormComponent } from '../promotion-code-form/promotion-code-form.component';

/** The panels and dialogs of a coupon and of its promotion codes. */
@Component({
  selector: 'app-coupon-actions-host',
  imports: [
    ConfirmDialogComponent,
    CouponFormComponent,
    MetadataEditModalComponent,
    PromotionCodeFormComponent,
    SlidePanelComponent,
  ],
  templateUrl: './coupon-actions-host.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouponActionsHostComponent {
  readonly actions = inject(CouponActionsService);

  private readonly couponForm = viewChild(CouponFormComponent);
  private readonly codeForm = viewChild(PromotionCodeFormComponent);

  readonly showCodeErrors = signal(false);

  async SaveCoupon(): Promise<void> {
    const form = this.couponForm();
    if (!form) return;
    this.actions.panel.showErrors.set(true);
    if (!form.IsValid()) return;
    await this.actions.panel.Save(
      this.actions.panel.mode() === 'create'
        ? form.CreateData()
        : form.UpdateData()
    );
  }

  async SaveCode(): Promise<void> {
    const form = this.codeForm();
    if (!form) return;
    this.showCodeErrors.set(true);
    if (!form.IsValid()) return;
    await this.actions.createCode.Confirm(form.CreateData());
    if (!this.actions.createCode.error()) this.showCodeErrors.set(false);
  }

  CloseCode(): void {
    this.showCodeErrors.set(false);
    this.actions.createCode.Close();
  }
}
