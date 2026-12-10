import { AppError } from './AppError';
import { ERRORS } from './Errors';

/**
 * True for what a lookup compares a field with: text, a number, true or
 * false, a date, or nothing. An object is none of these. In a filter it is
 * an instruction to the database, as `{ $regex: '^al_z_a' }` is, and a value
 * read from a query string such as `?token[$regex]=` arrives as one.
 */
export function IsScalar(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value instanceof Date
  );
}

/**
 * Refuses a value a filter cannot compare a field with: an object, or for
 * `in` and `not-in` anything but a list of plain values.
 */
export function AssertQueryValue(
  field: string,
  operator: string,
  value: unknown
): void {
  const isList = operator === 'in' || operator === 'not-in';
  const fits = isList
    ? Array.isArray(value) && value.every(IsScalar)
    : IsScalar(value);
  if (!fits) {
    throw new AppError(
      `Invalid value for ${field}`,
      ERRORS.INVALID_REQUEST.status,
      ERRORS.INVALID_REQUEST.type
    );
  }
}
