export class AppError extends Error {
  statusCode: number;
  type: string;
  /** A short name for what went wrong, as Stripe gives: `charge_already_captured`. */
  code?: string;

  constructor(
    message: string,
    statusCode = 500,
    type = 'internal_error',
    code?: string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.code = code;
    // Restore prototype chain
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
