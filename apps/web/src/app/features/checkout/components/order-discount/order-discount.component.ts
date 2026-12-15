import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckoutSession } from '@zoneless/shared-types';

import { CheckoutSessionService } from '../../../../data/services/checkout-session.service';
import { FormatBuyerMoney } from '../../../../utils';

/**
 * The discount of an order, in the summary of the hosted page, and the box a
 * buyer enters a promotion code in or removes one with.
 */
@Component({
  selector: 'app-order-discount',
  imports: [FormsModule],
  templateUrl: './order-discount.component.html',
  styleUrl: './order-discount.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDiscountComponent {
  private readonly checkoutSessionService = inject(CheckoutSessionService);

  readonly session = input.required<CheckoutSession>();
  /** The buyer is paying, or has paid, and the price stands. */
  readonly locked = input(false);
  readonly sessionChange = output<CheckoutSession>();

  readonly code = signal('');
  readonly error = signal<string | null>(null);
  readonly saving = signal(false);

  readonly FormatAmount = FormatBuyerMoney;

  readonly amount = computed(
    () => this.session().total_details?.amount_discount ?? 0
  );
  readonly hasDiscount = computed(
    () => this.amount() > 0 || !!this.session().applied_discount
  );
  readonly label = computed(() => {
    const applied = this.session().applied_discount;
    return applied?.code ?? applied?.name ?? 'Discount';
  });
  readonly percentOff = computed(
    () => this.session().applied_discount?.percent_off ?? null
  );
  /** Whether the code is the buyer's, to enter and to remove. */
  readonly takesCode = computed(
    () =>
      !this.locked() &&
      this.session().mode === 'payment' &&
      !!this.session().allow_promotion_codes
  );

  async Apply(): Promise<void> {
    const code = this.code().trim();
    if (code) await this.Save(code);
  }

  Remove(): Promise<void> {
    return this.Save(null);
  }

  private async Save(code: string | null): Promise<void> {
    if (this.saving()) return;
    this.saving.set(true);
    this.error.set(null);
    try {
      this.sessionChange.emit(
        await this.checkoutSessionService.ApplyPromotionCode(
          this.session().url_slug,
          code
        )
      );
      this.code.set('');
    } catch (error) {
      this.error.set(
        error instanceof Error && error.message
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      this.saving.set(false);
    }
  }
}
