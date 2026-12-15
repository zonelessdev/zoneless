import {
  TAX_ID_TYPES,
  type TaxId,
  type TaxIdType,
} from '@zoneless/shared-types';
import { ReadTaxId, TAX_ID_FORMATS } from '@zoneless/shared-schemas';

/** A tax ID in the form of a customer. One the customer has already has an ID. */
export interface TaxIdRow {
  id?: string;
  type: TaxId['type'] | '';
  value: string;
}

/** A type as people write it: `us_ein` as US EIN. */
export function TaxIdTypeLabel(type: string): string {
  return type.replace(/_/g, ' ').toUpperCase();
}

/** What each `tax_exempt` of a customer is called. */
export const TAX_STATUSES = {
  none: 'Taxable',
  exempt: 'Tax exempt',
  reverse: 'Reverse charge',
};

export const TAX_ID_OPTIONS = TAX_ID_TYPES.map((type) => ({
  value: type,
  label: TaxIdTypeLabel(type),
}));

/** A value of a type, to show in an empty field. */
export function TaxIdExample(type: TaxIdRow['type']): string {
  return TAX_ID_FORMATS[type as TaxIdType]?.example ?? 'Value';
}

/** The tax IDs entered that the customer does not have, each as the API keeps it. */
export function NewTaxIds(
  rows: TaxIdRow[]
): { type: TaxIdType; value: string }[] {
  return rows.flatMap(({ id, type, value }) => {
    if (id || !type) return [];
    const read = ReadTaxId(type as TaxIdType, value);
    return read ? [{ type: type as TaxIdType, value: read.value }] : [];
  });
}

/** What is wrong with the tax IDs entered, or nothing. */
export function TaxIdsError(rows: TaxIdRow[]): string {
  const entered = rows
    .filter(({ id }) => !id)
    .map(({ type, value }) => ({ type, value: value.trim() }));
  for (const { type, value } of entered) {
    if (!type !== !value) {
      return 'Each tax ID needs both a type and a value';
    }
    if (type && !ReadTaxId(type as TaxIdType, value)) {
      return `A tax ID of the type ${TaxIdTypeLabel(
        type
      )} looks like ${TaxIdExample(type)}`;
    }
  }

  const all = [...rows.filter(({ id }) => id), ...NewTaxIds(rows)];
  const different = new Set(all.map(({ type, value }) => `${type} ${value}`));
  return different.size < all.length ? 'Each tax ID can be added once' : '';
}
