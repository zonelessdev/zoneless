const AMOUNT = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function Money(cents: number | null | undefined, symbol: string): string {
  const dollars = CentsToDollars(cents);
  return `${dollars < 0 ? '-' : ''}${symbol}${AMOUNT.format(
    Math.abs(dollars)
  )}`;
}

/**
 * An amount in cents as the dashboard shows it: `$1,234.56`, and `-$12.34`
 * below zero. Every amount the dashboard shows is written here, or with the
 * `money` pipe, so that two screens do not show one amount in two ways.
 */
export function FormatMoney(cents: number | null | undefined): string {
  return Money(cents, '$');
}

/** An amount in cents as a page shows it to a buyer: `US$1,234.56`. */
export function FormatBuyerMoney(cents: number | null | undefined): string {
  return Money(cents, 'US$');
}

/** An amount in cents as the axis of a chart shows it: `$1.2K`, `$45`. */
export function FormatCompactMoney(cents: number): string {
  const dollars = CentsToDollars(cents);
  if (dollars >= 1000) {
    return `$${(dollars / 1000).toFixed(dollars >= 10000 ? 0 : 1)}K`;
  }
  return dollars >= 10 ? `$${Math.round(dollars)}` : FormatMoney(cents);
}

/** An amount in cents as the number an export holds: `1234.56`. */
export function CentsToDecimal(cents: number | null | undefined): string {
  return CentsToDollars(cents).toFixed(2);
}

/** An amount in cents as the dollars a field of a form holds. */
export function CentsToDollars(cents: number | null | undefined): number {
  return (cents ?? 0) / 100;
}

/** What a person may type: commas only between thousands, as in `$1,234.5`. */
const TYPED_AMOUNT = /^\$?(\d{1,3}(,\d{3})+|\d*)(\.\d*)?$/;

/**
 * An amount as a person typed it, such as `$1,234.5`, in cents, or 0. A decimal
 * comma, as in `12,50`, gives 0, so that it is not taken for `1250`.
 */
export function ParseMoney(typed: string): number {
  if (!TYPED_AMOUNT.test(typed.trim())) return 0;
  const dollars = Number.parseFloat(typed.replace(/[^0-9.]/g, ''));
  return Number.isNaN(dollars) ? 0 : DollarsToCents(dollars);
}

/** The dollars a person typed, as the cents the API takes. */
export function DollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}
