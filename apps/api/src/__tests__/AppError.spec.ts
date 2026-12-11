import { AppError } from '../utils/AppError';
import { API_ERROR_TYPES } from '@zoneless/shared-types';
import { ERRORS } from '../utils/Errors';

describe('AppError.From', () => {
  it('takes its message, status, type and code from the entry', () => {
    const error = AppError.From(ERRORS.CUSTOMER_NOT_FOUND);

    expect(error).toBeInstanceOf(AppError);
    expect(error.message).toBe(ERRORS.CUSTOMER_NOT_FOUND.message);
    expect(error.statusCode).toBe(ERRORS.CUSTOMER_NOT_FOUND.status);
    expect(error.type).toBe('invalid_request_error');
    expect(error.code).toBe('resource_missing');
  });

  it('has no code where the entry has none', () => {
    expect(AppError.From(ERRORS.INVALID_REQUEST).code).toBeUndefined();
  });

  it('gives every error a type Stripe has', () => {
    const types = Object.values(ERRORS).map(({ type }) => type);

    expect(API_ERROR_TYPES).toEqual(expect.arrayContaining(types));
  });

  it('keeps the status and type of the entry under a message and a code of its own', () => {
    const error = AppError.From(
      ERRORS.INVALID_REQUEST,
      'Charge has already been captured.',
      'charge_already_captured'
    );

    expect(error.message).toBe('Charge has already been captured.');
    expect(error.statusCode).toBe(400);
    expect(error.type).toBe('invalid_request_error');
    expect(error.code).toBe('charge_already_captured');
  });
});
