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
import type { Coupon } from '@zoneless/shared-types';
import {
  CODE_PATTERN,
  CreateCouponInput,
  UpdateCouponInput,
} from '@zoneless/shared-schemas';

import { ProductService } from '../../../../../data';
import { MoreInfoHoverComponent } from '../../../../../shared';
import { DollarsToCents } from '../../../../../utils';
import { PickedTime } from '../../util/coupon-display';
import {
  OptionPickerComponent,
  PickerOption,
} from '../option-picker/option-picker.component';

type Field = 'id' | 'value' | 'products' | 'redeemBy' | 'limit';

/** Creates a coupon, or changes the name of one: what it gives cannot be changed. */
@Component({
  selector: 'app-coupon-form',
  imports: [FormsModule, MoreInfoHoverComponent, OptionPickerComponent],
  templateUrl: './coupon-form.component.html',
  styleUrl: './coupon-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouponFormComponent implements OnInit {
  private readonly productService = inject(ProductService);

  /** The coupon to edit, or null to create one. */
  readonly coupon = input<Coupon | null>(null);
  readonly showErrors = input(false);

  readonly name = signal('');
  readonly id = signal('');
  readonly type = signal<'percent' | 'amount'>('percent');
  readonly value = signal<number | null>(null);
  readonly forProducts = signal(false);
  readonly products = signal<PickerOption[]>([]);
  readonly hasRedeemBy = signal(false);
  readonly redeemBy = signal('');
  readonly hasLimit = signal(false);
  readonly limit = signal<number | null>(null);

  readonly productOptions = signal<PickerOption[]>([]);

  readonly errors = computed((): Partial<Record<Field, string>> => {
    if (this.coupon()) return {};
    const value = this.value() ?? 0;
    const id = this.id().trim();
    const limit = this.limit() ?? 0;
    return {
      ...(id &&
        !CODE_PATTERN.test(id) && {
          id: 'Use letters, digits, dashes and underscores only',
        }),
      ...(this.type() === 'percent' &&
        !(value > 0 && value <= 100) && {
          value: 'Enter a percentage from 0.01 to 100',
        }),
      ...(this.type() === 'amount' &&
        !(value > 0) && { value: 'Enter an amount above zero' }),
      ...(this.forProducts() &&
        this.products().length === 0 && {
          products: 'Choose at least one product',
        }),
      ...(this.hasRedeemBy() &&
        !(PickedTime(this.redeemBy()) * 1000 > Date.now()) && {
          redeemBy: 'Choose a time in the future',
        }),
      ...(this.hasLimit() &&
        !(Number.isInteger(limit) && limit > 0) && {
          limit: 'Enter a whole number above zero',
        }),
    };
  });

  async ngOnInit(): Promise<void> {
    const coupon = this.coupon();
    this.name.set(coupon?.name ?? '');
    if (coupon) return;
    const { data } = await this.productService.ListProducts({ limit: 100 });
    this.productOptions.set(data.map(({ id, name }) => ({ id, name })));
  }

  IsValid(): boolean {
    return Object.keys(this.errors()).length === 0;
  }

  CreateData(): CreateCouponInput {
    const name = this.name().trim();
    const id = this.id().trim();
    const value = this.value() ?? 0;
    return {
      ...(name && { name }),
      ...(id && { id }),
      ...(this.type() === 'percent'
        ? { percent_off: value }
        : { amount_off: DollarsToCents(value), currency: 'usdc' }),
      ...(this.forProducts() && {
        applies_to: { products: this.products().map((product) => product.id) },
      }),
      ...(this.hasRedeemBy() && { redeem_by: PickedTime(this.redeemBy()) }),
      ...(this.hasLimit() && { max_redemptions: this.limit() ?? 0 }),
    };
  }

  UpdateData(): UpdateCouponInput {
    const name = this.name().trim();
    return name ? { name } : {};
  }
}
