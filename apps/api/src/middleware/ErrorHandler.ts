/**
 * Global error handler with environment-aware responses
 */

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { Logger } from '../utils/Logger';
import { ERRORS } from '../utils/Errors';
import { MissingParameter } from '../utils/ParameterName';

const isProduction = process.env.NODE_ENV === 'production';

export const ErrorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
) => {
  // Log the full error internally
  Logger.error('API Error', err, {
    path: req.path,
    method: req.method,
    ip: req.ip,
    userId: req.user?.account,
  });

  // If it's our custom AppError, use its status and message
  if (err instanceof AppError) {
    const param = err.param ?? MissingParameter(req, err);
    res.status(err.statusCode).json({
      error: {
        message: err.message,
        type: err.type,
        ...(err.code && { code: err.code }),
        ...(param && { param }),
        // Include request ID for tracing in production
        ...(isProduction && { request_id: req.headers['x-request-id'] }),
      },
    });
    return;
  }

  // Type guard for Error objects
  const error = err as Error & { code?: number; name?: string };

  // Handle Mongoose validation errors
  if (error.name === 'ValidationError') {
    res.status(400).json({
      error: {
        message: isProduction ? 'Validation error' : error.message,
        type: ERRORS.INVALID_REQUEST.type,
      },
    });
    return;
  }

  // A transaction that still hits a write conflict after the driver has retried
  // it until its time limit.
  if (IsWriteConflict(err)) {
    const { status, message, type, code } = ERRORS.LOCK_TIMEOUT;
    res.status(status).json({ error: { message, type, code } });
    return;
  }

  // Handle Mongoose duplicate key errors
  if (error.code === 11000) {
    const { status, message, type, code } = ERRORS.RESOURCE_ALREADY_EXISTS;
    res.status(status).json({ error: { message, type, code } });
    return;
  }

  // Handle JSON parsing errors
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({
      error: {
        message: 'Invalid JSON in request body',
        type: ERRORS.INVALID_REQUEST.type,
      },
    });
    return;
  }

  // Default 500 Error - hide details in production
  res.status(ERRORS.INTERNAL_ERROR.status).json({
    error: {
      message: isProduction
        ? ERRORS.INTERNAL_ERROR.message
        : error.message || ERRORS.INTERNAL_ERROR.message,
      type: ERRORS.INTERNAL_ERROR.type,
      // Only include stack in development
      ...(!isProduction && { stack: error.stack }),
    },
  });
};

function IsWriteConflict(err: unknown): boolean {
  const { code, hasErrorLabel } = err as {
    code?: unknown;
    hasErrorLabel?: (label: string) => boolean;
  };
  // 112 is WriteConflict. Other errors can carry the same label, such as a lost
  // connection, and are not a conflict with another request.
  return (
    code === 112 &&
    typeof hasErrorLabel === 'function' &&
    hasErrorLabel.call(err, 'TransientTransactionError')
  );
}
