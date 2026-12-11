import type { ApiErrorType } from '@zoneless/shared-types';
import type { ErrorDefinition } from './Errors';

export class AppError extends Error {
  statusCode: number;
  type: ApiErrorType;
  /** A short name for what went wrong, as Stripe gives: `charge_already_captured`. */
  code?: string;

  constructor(
    message: string,
    statusCode = 500,
    type: ApiErrorType = 'api_error',
    code?: string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.code = code;
    // Restore prototype chain
    Object.setPrototypeOf(this, AppError.prototype);
  }

  /**
   * The error of an entry of `ERRORS`. Give it a message where the entry's
   * does not say enough, and Stripe's code where Stripe has one and the entry
   * has none.
   */
  static From(
    entry: ErrorDefinition,
    message: string = entry.message,
    code: string | undefined = entry.code
  ): AppError {
    return new AppError(message, entry.status, entry.type, code);
  }
}
