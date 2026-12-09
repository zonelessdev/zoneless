import { AppError } from './AppError';
import { ERRORS } from './Errors';

/**
 * A value that has to be there. Where the code knows a value is set and the
 * types do not, this says so and checks it, where `!` would let a value that
 * is missing fail further on, as something else.
 */
export function Present<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined) {
    throw new AppError(
      `${what} is missing`,
      ERRORS.INTERNAL_ERROR.status,
      ERRORS.INTERNAL_ERROR.type
    );
  }
  return value;
}
