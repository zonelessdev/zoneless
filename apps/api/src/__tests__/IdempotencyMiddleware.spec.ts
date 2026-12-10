import { Request, Response } from 'express';

// In-memory stand-in for the IdempotencyKeys collection, keyed by `id`.
const stored = new Map<string, Record<string, unknown>>();

jest.mock('mongoose', () => {
  const model = {
    findOneAndUpdate: (
      filter: { id: string },
      update: { $setOnInsert: Record<string, unknown> }
    ) => ({
      lean: async () => {
        const existing = stored.get(filter.id) ?? null;
        if (!existing) stored.set(filter.id, { ...update.$setOnInsert });
        return existing;
      },
    }),
  };
  const mongoose = {
    models: {} as Record<string, unknown>,
    model: () => model,
    Schema: class {},
  };
  return { __esModule: true, default: mongoose, ...mongoose };
});

jest.mock('../modules/Database', () => ({
  Database: class {
    async Update(_collection: string, id: string, data: object) {
      stored.set(id, { ...stored.get(id), ...data });
    }
  },
}));

import { IdempotencyMiddleware } from '../middleware/IdempotencyMiddleware';

async function Send(account: string, key: string, body: object) {
  const req = {
    headers: { 'idempotency-key': key },
    user: { account },
    path: '/v1/customers',
    method: 'POST',
  } as unknown as Request;
  let sent: unknown;
  let ranHandler = false;
  const res = {
    statusCode: 200,
    status() {
      return this;
    },
    set() {
      return this;
    },
    getHeaders: () => ({}),
    json(payload: unknown) {
      sent = payload;
      return this;
    },
  } as unknown as Response;
  IdempotencyMiddleware(req, res, (err?: unknown) => {
    if (err) throw err;
    ranHandler = true;
    res.json(body);
  });
  // Let the lock, the handler and the saved response settle.
  await new Promise((resolve) => setImmediate(resolve));
  return { ranHandler, body: sent };
}

describe('IdempotencyMiddleware', () => {
  beforeEach(() => stored.clear());

  it('returns the saved response when the same account sends the key again', async () => {
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    const retry = await Send('acct_z_a', 'key_1', { id: 'cus_z_other' });

    expect(retry).toEqual({ ranHandler: false, body: { id: 'cus_z_a' } });
  });

  it("does not give another account the first account's response for the same key", async () => {
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    const other = await Send('acct_z_b', 'key_1', { id: 'cus_z_b' });

    expect(other).toEqual({ ranHandler: true, body: { id: 'cus_z_b' } });
  });
});
