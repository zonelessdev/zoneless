import { createHash } from 'crypto';
import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { Now } from '../utils/Timestamp';
import { Database } from '../modules/Database';
import { Changes, RecordChanges } from './RequestContext';
import { IdempotencyKey } from '@zoneless/shared-types';

const db = new Database();
const IDEMPOTENCY_COLLECTION = 'IdempotencyKeys';

/** A value with the keys of every object in it sorted, so that two bodies with the same parameters are written the same way. */
function Sorted(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(Sorted);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, inner]) => [key, Sorted(inner)])
    );
  }
  return value;
}

/** A hash of the parameters of a request. The parameters can hold personal details, so they are not kept themselves. */
function HashParameters(req: Request): string {
  return createHash('sha256')
    .update(JSON.stringify(Sorted(req.body ?? {})))
    .digest('hex');
}

/** Whether a response is the `lock_timeout` of a request that lost a write conflict. */
function LostWriteConflict(body: unknown): boolean {
  const { error } = (body ?? {}) as { error?: { code?: unknown } };
  return error?.code === ERRORS.LOCK_TIMEOUT.code;
}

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
          parameters: HashParameters(req),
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

    // A key does nothing on a request that is not a POST, which is safe to
    // send again as it is.
    if (!key || req.method !== 'POST') {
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
      if (existingKey.method !== req.method || existingKey.path !== req.path) {
        throw AppError.From(
          ERRORS.IDEMPOTENCY_KEY_REUSED,
          `This idempotency key was first used for ${existingKey.method} ${req.baseUrl}${existingKey.path}, and cannot be used for ${req.method} ${req.baseUrl}${req.path}. Use another key for a different request.`
        );
      }
      // A key saved before the parameters were kept has none to compare.
      if (
        existingKey.parameters !== undefined &&
        existingKey.parameters !== HashParameters(req)
      ) {
        throw AppError.From(ERRORS.IDEMPOTENCY_KEY_REUSED);
      }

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
        throw AppError.From(ERRORS.IDEMPOTENCY_KEY_IN_USE);
      }
    }

    // Case 3: New key was just created, proceed with request
    const changes: Changes = { kept: false };

    // --- Response Interception ---
    const originalJson = res.json;

    res.json = function (body: unknown): Response {
      res.json = originalJson;

      // A request that lost a write conflict is asked to be sent again. If it
      // kept nothing before it lost, its answer is not saved, and the next
      // request with the key is carried out.
      // It is answered once the key is gone, so that the request sent again
      // is carried out, not refused as one still running.
      if (LostWriteConflict(body) && !changes.kept) {
        db.Delete(IDEMPOTENCY_COLLECTION, id)
          .catch((err) => Logger.error('Failed to remove idempotency key', err))
          .finally(() => originalJson.call(res, body));
        return res;
      }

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

    RecordChanges(changes, next);
  }
);
