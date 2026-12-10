import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { Now } from '../utils/Timestamp';
import { Database } from '../modules/Database';
import { IdempotencyKey } from '@zoneless/shared-types';

const db = new Database();
const IDEMPOTENCY_COLLECTION = 'IdempotencyKeys';

/**
 * Atomically tries to acquire an idempotency lock.
 * Uses findOneAndUpdate with upsert to handle race conditions.
 *
 * @returns The existing key if found, or null if we just created a new one
 */
async function AcquireIdempotencyLock(
  id: string,
  req: Request
): Promise<IdempotencyKey | null> {
  // One model type for both branches. Left as a union of the two, whether
  // the calls below type-check depends on the order files are checked in.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model: mongoose.Model<any> =
    mongoose.models[IDEMPOTENCY_COLLECTION] ||
    mongoose.model(
      IDEMPOTENCY_COLLECTION,
      new mongoose.Schema(
        {},
        { strict: false, collection: IDEMPOTENCY_COLLECTION.toLowerCase() }
      )
    );

  // Try to find existing OR create new atomically
  // $setOnInsert only applies if this is an insert (new document)
  const result = await model
    .findOneAndUpdate(
      { id },
      {
        $setOnInsert: {
          id,
          status: 'processing',
          createdAt: Now(),
          path: req.path,
          method: req.method,
          account: req.user.account,
        },
      },
      {
        upsert: true,
        new: false, // Return the OLD document (null if just inserted)
      }
    )
    .lean();

  return result as IdempotencyKey | null;
}

export const IdempotencyMiddleware = AsyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const key = req.headers['idempotency-key'];

    // If no key provided, skip idempotency logic
    if (!key) {
      return next();
    }

    if (typeof key !== 'string') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Invalid Idempotency-Key header'
      );
    }

    // A key belongs to the account that sends it, so that another account
    // sending the same key is not given this one's response.
    const id = `${req.user.account}:${key}`;

    // Atomically check/create the idempotency key
    const existingKey = await AcquireIdempotencyLock(id, req);

    if (existingKey) {
      // Case 1: Request is already completed - return cached response
      if (existingKey.status === 'completed') {
        Logger.info('Idempotency Hit: Returning saved response', { key });
        res
          .status(existingKey.statusCode || 200)
          .set(existingKey.headers)
          .json(existingKey.responseBody);
        return;
      }

      // Case 2: Request is currently processing (concurrent retry)
      if (existingKey.status === 'processing') {
        throw new AppError(
          'Request is currently processing. Please try again later.',
          409,
          'conflict'
        );
      }
    }

    // Case 3: New key was just created, proceed with request

    // --- Response Interception ---
    const originalJson = res.json;

    res.json = function (body: unknown): Response {
      res.json = originalJson;

      const updateData: Partial<IdempotencyKey> = {
        status: 'completed',
        statusCode: res.statusCode,
        headers: res.getHeaders(),
        responseBody: body,
        completedAt: Now(),
      };

      db.Update(IDEMPOTENCY_COLLECTION, id, updateData).catch((err) =>
        Logger.error('Failed to save idempotency result', err)
      );

      return originalJson.call(this, body);
    };

    next();
  }
);
