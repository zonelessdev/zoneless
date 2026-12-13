import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { ErrorHandler } from '../middleware/ErrorHandler';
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
