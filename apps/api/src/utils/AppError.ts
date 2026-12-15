import type { ApiErrorType } from '@zoneless/shared-types';
import type { ErrorDefinition } from './Errors';

export class AppError extends Error {
  statusCode: number;
  type: ApiErrorType;
  /** A short name for what went wrong, as Stripe gives: `charge_already_captured`. */
  code?: string;
  /** The ID a request named that no object has, and what an ID in the path is called. */
  missing?: { id: string; pathParam?: string };
  /** The parameter whose value is refused, as a form writes it: `tax_id_data[0][value]`. */
  param?: string;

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

  /** The error of `From` for the value of one parameter, which the answer names. */
  static OfParameter(
    param: string,
    ...error: Parameters<typeof AppError.From>
  ): AppError {
    return Object.assign(AppError.From(...error), { param });
  }

  /**
   * The error of an entry of `ERRORS` for an object that is not found. Given
   * the ID that was looked for, the answer names the parameter that held it.
   */
  static Missing(
    entry: ErrorDefinition,
    id: string,
    message?: string
  ): AppError {
    const error = AppError.From(entry, message);
    error.missing = { id, pathParam: entry.pathParam };
    return error;
  }
}
