import { Pipe, PipeTransform } from '@angular/core';
import { FormatMoney } from '../../../utils/money';

/** An amount in cents as the dashboard shows it: `{{ invoice.total | money }}`. */
@Pipe({ name: 'money', standalone: true })
export class MoneyPipe implements PipeTransform {
  transform(cents: number | null | undefined): string {
    return FormatMoney(cents);
  }
}
