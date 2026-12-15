import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Coupon, Customer } from '@zoneless/shared-types';
import {
  CODE_PATTERN,
  CreatePromotionCodeInput,
} from '@zoneless/shared-schemas';

import { CustomerService } from '../../../../../data';
import { DollarsToCents } from '../../../../../utils';
import { PickedTime } from '../../util/coupon-display';
import {
  OptionPickerComponent,
  PickerOption,
} from '../option-picker/option-picker.component';

type Field = 'code' | 'customer' | 'minimum' | 'expiresAt' | 'limit';

function ToOption({ id, name, email }: Customer): PickerOption {
  return { id, name: name || email || id, detail: (name && email) || id };
}

/** Creates a promotion code, which a customer enters to redeem a coupon. */
@Component({
  selector: 'app-promotion-code-form',
  imports: [FormsModule, OptionPickerComponent],
  templateUrl: './promotion-code-form.component.html',
  styleUrl: '../coupon-form/coupon-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PromotionCodeFormComponent implements OnInit {
  private readonly customerService = inject(CustomerService);

  readonly coupon = input.required<Coupon>();
  readonly showErrors = input(false);

  readonly code = signal('');
  readonly firstOrder = signal(false);
  readonly forCustomer = signal(false);
  readonly customer = signal<PickerOption[]>([]);
  readonly hasMinimum = signal(false);
  readonly minimum = signal<number | null>(null);
  readonly hasExpiry = signal(false);
  readonly expiresAt = signal('');
  readonly hasLimit = signal(false);
  readonly limit = signal<number | null>(null);

  readonly customerOptions = signal<PickerOption[]>([]);

  readonly errors = computed((): Partial<Record<Field, string>> => {
    const code = this.code().trim();
    const limit = this.limit() ?? 0;
    const { max_redemptions: most, redeem_by: last } = this.coupon();
    const expiresAt = PickedTime(this.expiresAt());
    return {
      ...(code &&
        !CODE_PATTERN.test(code) && {
          code: 'Use letters, digits, dashes and underscores only',
        }),
      ...(this.forCustomer() &&
        this.customer().length === 0 && { customer: 'Choose a customer' }),
      ...(this.hasMinimum() &&
        !((this.minimum() ?? 0) > 0) && {
          minimum: 'Enter an amount above zero',
        }),
      ...(this.hasExpiry() &&
        !(expiresAt * 1000 > Date.now()) && {
          expiresAt: 'Choose a time in the future',
        }),
      ...(this.hasExpiry() &&
        last !== null &&
        expiresAt > last && {
          expiresAt: 'The coupon can no longer be redeemed by then',
        }),
      ...(this.hasLimit() &&
        !(Number.isInteger(limit) && limit > 0) && {
          limit: 'Enter a whole number above zero',
        }),
      ...(this.hasLimit() &&
        most !== null &&
        limit > most && {
          limit: `The coupon can be redeemed ${most} times at most`,
        }),
    };
  });

  async ngOnInit(): Promise<void> {
    this.customerOptions.set(
      (await this.customerService.ListCustomers({ limit: 100 })).map(ToOption)
    );
  }

  /** Looks for a customer who is not among the latest by their whole email. */
  async FindCustomer(search: string): Promise<void> {
    const email = search.trim();
    if (
      !/^\S+@\S+\.\S+$/.test(email) ||
      this.customerOptions().some(({ name, detail }) =>
        [name, detail].includes(email)
      )
    ) {
      return;
    }
    const found = (await this.customerService.ListCustomers({ email })).map(
      ToOption
    );
    this.customerOptions.update((options) => [
      ...options,
      ...found.filter(({ id }) => !options.some((each) => each.id === id)),
    ]);
  }

  IsValid(): boolean {
    return Object.keys(this.errors()).length === 0;
  }

  CreateData(): Omit<CreatePromotionCodeInput, 'promotion'> {
    const code = this.code().trim();
    return {
      ...(code && { code }),
      ...(this.forCustomer() && { customer: this.customer()[0]?.id }),
      ...(this.hasExpiry() && { expires_at: PickedTime(this.expiresAt()) }),
      ...(this.hasLimit() && { max_redemptions: this.limit() ?? 0 }),
      restrictions: {
        first_time_transaction: this.firstOrder(),
        ...(this.hasMinimum() && {
          minimum_amount: DollarsToCents(this.minimum() ?? 0),
          minimum_amount_currency: 'usdc',
        }),
      },
    };
  }
}
