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
    async Delete(_collection: string, id: string) {
      stored.delete(id);
      return { deletedCount: 1 };
    }
  },
}));

import { IdempotencyMiddleware } from '../middleware/IdempotencyMiddleware';
import { NoteChange } from '../middleware/RequestContext';

async function Send(
  account: string,
  key: string,
  body: object,
  request: {
    method?: string;
    path?: string;
    parameters?: object;
    status?: number;
    /** Whether the request writes something that stays before it answers. */
    keeps?: boolean;
  } = {}
) {
  const req = {
    headers: { 'idempotency-key': key },
    user: { account },
    baseUrl: '/v1',
    path: request.path ?? '/customers',
    method: request.method ?? 'POST',
    body: request.parameters ?? { name: 'Ines Okafor' },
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
  let refused: unknown;
  IdempotencyMiddleware(req, res, (err?: unknown) => {
    if (err) {
      refused = err;
      return;
    }
    ranHandler = true;
    if (request.keeps) NoteChange();
    res.statusCode = request.status ?? 200;
    res.json(body);
  });
  // Let the lock, the handler and the saved response settle.
  await new Promise((resolve) => setImmediate(resolve));
  if (refused) throw refused;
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

  it('returns the saved response whatever order the parameters are in', async () => {
    await Send(
      'acct_z_a',
      'key_1',
      { id: 'cus_z_a' },
      {
        parameters: { name: 'Ines', address: { city: 'Lagos', country: 'NG' } },
      }
    );

    const retry = await Send(
      'acct_z_a',
      'key_1',
      { id: 'cus_z_other' },
      {
        parameters: { address: { country: 'NG', city: 'Lagos' }, name: 'Ines' },
      }
    );

    expect(retry).toEqual({ ranHandler: false, body: { id: 'cus_z_a' } });
  });

  it('refuses a key that is sent again with other parameters', async () => {
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    await expect(
      Send(
        'acct_z_a',
        'key_1',
        { id: 'cus_z_other' },
        {
          parameters: { name: 'Ines Achebe' },
        }
      )
    ).rejects.toMatchObject({ statusCode: 400, type: 'idempotency_error' });
  });

  it('refuses a key that is sent again to another endpoint, and names the two', async () => {
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    await expect(
      Send('acct_z_a', 'key_1', { id: 'prod_z_a' }, { path: '/products' })
    ).rejects.toMatchObject({
      statusCode: 400,
      type: 'idempotency_error',
      message: expect.stringContaining(
        'POST /v1/customers, and cannot be used for POST /v1/products'
      ),
    });
  });

  it('returns the saved response for a key saved before the parameters were kept', async () => {
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });
    delete stored.get('acct_z_a:key_1')?.parameters;

    const retry = await Send(
      'acct_z_a',
      'key_1',
      { id: 'cus_z_other' },
      {
        parameters: { name: 'Ines Achebe' },
      }
    );

    expect(retry).toEqual({ ranHandler: false, body: { id: 'cus_z_a' } });
  });

  const conflict = {
    error: {
      message:
        'This object cannot be changed right now because another request is changing it. Please try again.',
      type: 'invalid_request_error',
      code: 'lock_timeout',
    },
  };

  it('carries out a request that is sent again after it lost a write conflict', async () => {
    await Send('acct_z_a', 'key_1', conflict, { status: 409 });

    const retry = await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    expect(retry).toEqual({ ranHandler: true, body: { id: 'cus_z_a' } });
  });

  it('returns the saved response to a request that kept a write before it lost a write conflict', async () => {
    await Send('acct_z_a', 'key_1', conflict, { status: 409, keeps: true });

    const retry = await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

    expect(retry).toEqual({ ranHandler: false, body: conflict });
  });

  it.each([
    [500, { error: { message: 'Something went wrong.', type: 'api_error' } }],
    [
      409,
      {
        error: {
          message: 'This object already exists.',
          type: 'invalid_request_error',
          code: 'resource_already_exists',
        },
      },
    ],
  ])(
    'returns the saved response to a request that failed with a %i of another kind',
    async (status, failure) => {
      await Send('acct_z_a', 'key_1', failure, { status });

      const retry = await Send('acct_z_a', 'key_1', { id: 'cus_z_a' });

      expect(retry).toEqual({ ranHandler: false, body: failure });
    }
  );

  it('takes no notice of a key on a request that is not a POST', async () => {
    const read = { method: 'GET', path: '/customers/cus_z_a' };
    await Send('acct_z_a', 'key_1', { id: 'cus_z_a' }, read);

    const again = await Send('acct_z_a', 'key_1', { id: 'cus_z_a' }, read);
    const create = await Send('acct_z_a', 'key_1', { id: 'cus_z_b' });

    expect(again.ranHandler).toBe(true);
    expect(create).toEqual({ ranHandler: true, body: { id: 'cus_z_b' } });
  });
});
