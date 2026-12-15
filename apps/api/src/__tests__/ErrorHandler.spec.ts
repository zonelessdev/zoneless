import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { ErrorHandler } from '../middleware/ErrorHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';

function Respond(err: unknown): Response {
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as unknown as Response;
  const req = {
    path: '/v1/payouts/po_1/cancel',
    method: 'POST',
    headers: {},
  } as Request;
  ErrorHandler(err, req, res, jest.fn());
  return res;
}

describe('ErrorHandler', () => {
  it('answers a transaction that keeps losing a write conflict with a 409', () => {
    const conflict = new mongoose.mongo.MongoServerError({
      code: 112,
      codeName: 'WriteConflict',
      errmsg: 'Caused by :: Write conflict during plan execution',
      errorLabels: ['TransientTransactionError'],
    });

    const res = Respond(conflict);

    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        message: ERRORS.LOCK_TIMEOUT.message,
        type: 'invalid_request_error',
        code: 'lock_timeout',
      },
    });
  });

  it('answers another transient transaction error with a 500', () => {
    const stepDown = new mongoose.mongo.MongoServerError({
      code: 189,
      codeName: 'PrimarySteppedDown',
      errmsg: 'Primary stepped down while waiting for replication',
      errorLabels: ['TransientTransactionError'],
    });

    const res = Respond(stepDown);

    expect(res.status).toHaveBeenCalledWith(500);
  });

  it('answers another database error with a 500', () => {
    const res = Respond(
      new mongoose.mongo.MongoServerError({ code: 2, errmsg: 'BadValue' })
    );

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

const ParamOf = (
  error: AppError,
  request: { path?: string; body?: object; query?: object }
) => {
  const json = jest.fn();
  const res = { status: jest.fn().mockReturnThis(), json };
  const req = { path: '/v1/prices', headers: {}, query: {}, ...request };
  ErrorHandler(
    error,
    req as unknown as Request,
    res as unknown as Response,
    jest.fn()
  );
  return json.mock.calls[0][0].error.param;
};

describe('The parameter ErrorHandler says named a missing object', () => {
  const price = AppError.Missing(ERRORS.PRICE_NOT_FOUND, 'price_1');

  it('is what the ID in the path is called', () => {
    expect(ParamOf(price, { path: '/v1/prices/price_1' })).toBe('price');
  });

  it('is written as a form writes it when it is inside another', () => {
    const body = { line_items: [{ quantity: 1 }, { price: 'price_1' }] };

    expect(ParamOf(price, { body })).toBe('line_items[1][price]');
  });

  it('is read from the query', () => {
    expect(ParamOf(price, { query: { price: 'price_1' } })).toBe('price');
  });

  it('is not a key of the metadata that holds the same ID', () => {
    const body = { metadata: { ref: 'price_1' }, default_price: 'price_1' };

    expect(ParamOf(price, { body })).toBe('default_price');
  });

  it('is left out for an object the request did not name', () => {
    expect(ParamOf(price, { body: { quantity: 1 } })).toBeUndefined();
  });

  it('is left out for an error that is not about a missing object', () => {
    const error = AppError.From(ERRORS.INVALID_REQUEST);

    expect(ParamOf(error, { body: { price: 'price_1' } })).toBeUndefined();
  });
});

it('names the parameter an error is of', () => {
  const error = AppError.OfParameter(
    'tax_id_data[0][value]',
    ERRORS.TAX_ID_INVALID
  );

  expect(ParamOf(error, {})).toBe('tax_id_data[0][value]');
});
