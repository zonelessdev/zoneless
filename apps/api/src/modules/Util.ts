import { z } from 'zod';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';

export function ValidStringLength(
  text: string,
  minLength: number,
  maxLength: number
): boolean {
  return text.length >= minLength && text.length <= maxLength;
}

/**
 * Validates and filters an update object using a Zod schema.
 * Returns only the fields that were provided (non-undefined) and pass validation.
 *
 * @param schema - The Zod schema to validate against
 * @param input - The raw input object from the request
 * @returns The validated and filtered update object
 * @throws AppError if validation fails
 */
export function ValidateUpdate<T extends z.ZodTypeAny>(
  schema: T,
  input: unknown
): z.infer<T> {
  const result = schema.safeParse(input);

  if (!result.success) {
    const errorMessages = result.error.issues
      .map((err) => `${err.path.join('.')}: ${err.message}`)
      .join(', ');

    throw AppError.From(ERRORS.INVALID_REQUEST, errorMessages);
  }

  return result.data;
}

/**
 * The metadata of an object after an update, merged as Stripe merges it: a
 * key that is given is set, a key that is not given is kept, and a key given
 * an empty value is removed. Null removes every key.
 */
export function MergeMetadata<
  T extends Record<string, unknown> = Record<string, string>
>(
  existing: T | null | undefined,
  given: Record<string, string | null> | null
): T {
  const merged = given === null ? {} : { ...existing, ...given };
  return Object.fromEntries(
    Object.entries(merged).filter(([, value]) => value !== '' && value !== null)
  ) as T;
}

/**
 * Strips undefined values from an object, returning only defined fields.
 * Useful for building partial update objects.
 */
export function StripUndefined<T extends Record<string, unknown>>(
  obj: T
): Partial<T> {
  const result: Partial<T> = {};
  for (const key in obj) {
    if (obj[key] !== undefined) {
      result[key] = obj[key];
    }
  }
  return result;
}

/** An amount of cents as a message says it: `12.50 USDC`. */
export function Usdc(cents: number): string {
  return `${(cents / 100).toFixed(2)} USDC`;
}

/** The ID of a field that holds an ID or the object it expands into. */
export function IdOf(value: string | { id: string }): string {
  return typeof value === 'string' ? value : value.id;
}

/**
 * Resolve a Stripe-style expandable field to its id string.
 */
export function ExpandableId(
  value: string | { id: string } | null | undefined
): string | null {
  return value ? IdOf(value) : null;
}
