import mongoose, { ClientSession } from 'mongoose';
import { Database } from '../modules/Database';
import { Logger } from '../utils/Logger';

// The database itself is what is tested here.
jest.unmock('../modules/Database');

/** A session whose transaction runs its function as many times as `runs`. */
function Session(runs = 1): ClientSession {
  return {
    withTransaction: async (run: () => Promise<unknown>) => {
      let result: unknown;
      for (let attempt = 0; attempt < runs; attempt++) {
        result = await run();
      }
      return result;
    },
    endSession: jest.fn(),
  } as unknown as ClientSession;
}

describe('Database.RunTransaction', () => {
  const db = new Database();

  function StartWith(session: ClientSession): void {
    jest.spyOn(mongoose, 'startSession').mockResolvedValue(session);
  }

  afterEach(() => jest.restoreAllMocks());

  it('should do a task once the transaction is committed', async () => {
    StartWith(Session());
    const done: string[] = [];

    const result = await db.RunTransaction(async (session) => {
      db.AfterCommit(session, async () => {
        done.push('task');
      });
      done.push('function');
      return 'result';
    });

    expect(result).toBe('result');
    expect(done).toEqual(['function', 'task']);
  });

  it('should do once the task of a function that ran twice', async () => {
    StartWith(Session(2));
    const task = jest.fn().mockResolvedValue(undefined);

    await db.RunTransaction(async (session) => db.AfterCommit(session, task));

    expect(task).toHaveBeenCalledTimes(1);
  });

  it('should not do the task of a transaction that fails', async () => {
    StartWith(Session());
    const task = jest.fn().mockResolvedValue(undefined);

    await expect(
      db.RunTransaction(async (session) => {
        db.AfterCommit(session, task);
        throw new Error('refused');
      })
    ).rejects.toThrow('refused');

    expect(task).not.toHaveBeenCalled();
  });

  it('should keep the result when a task fails', async () => {
    StartWith(Session());
    jest.spyOn(Logger, 'error').mockImplementation(() => undefined);

    const result = await db.RunTransaction(async (session) => {
      db.AfterCommit(session, () => Promise.reject(new Error('no event')));
      return 'result';
    });

    expect(result).toBe('result');
    expect(Logger.error).toHaveBeenCalled();
  });

  it('should refuse a task for a session it did not start', () => {
    expect(() => db.AfterCommit(Session(), () => Promise.resolve())).toThrow(
      'RunTransaction'
    );
  });
});

describe('Database.Insert', () => {
  afterEach(() => jest.restoreAllMocks());

  it('should write the document with the ID it is given', async () => {
    const written: Record<string, unknown>[] = [];
    jest
      .spyOn(mongoose.Model.prototype, '$save')
      .mockImplementation(async function (this: mongoose.Document) {
        written.push(this.toObject());
      });

    await new Database().Insert('Things', 'thing_1', { colour: 'green' });

    expect(written).toMatchObject([{ id: 'thing_1', colour: 'green' }]);
  });
});

describe('Database.EnsureCollections', () => {
  afterEach(() => jest.restoreAllMocks());

  /** Builds every collection, with the prices that share a lookup key given. */
  async function EnsureWith(shared: { prices: string[] }[]) {
    const order: string[] = [];
    jest
      .spyOn(mongoose.Model, 'createCollection')
      .mockResolvedValue(undefined as never);
    jest
      .spyOn(mongoose.Model, 'ensureIndexes')
      .mockImplementation(async function (this: mongoose.Model<unknown>) {
        order.push(`indexes of ${this.modelName}`);
      });
    jest.spyOn(mongoose.Model, 'aggregate').mockResolvedValue(shared as never);
    const updateMany = jest
      .spyOn(mongoose.Model, 'updateMany')
      .mockImplementation((async () => {
        order.push('lookup keys taken');
      }) as never);

    await new Database().EnsureCollections();

    return { order, updateMany };
  }

  it('takes a lookup key off all but the newest of the prices that share it, before the index is built', async () => {
    const { order, updateMany } = await EnsureWith([
      { prices: ['price_z_newest', 'price_z_older', 'price_z_oldest'] },
    ]);

    expect(updateMany).toHaveBeenCalledWith(
      { id: { $in: ['price_z_older', 'price_z_oldest'] } },
      { $set: { lookup_key: null } }
    );
    expect(order.indexOf('lookup keys taken')).toBeLessThan(
      order.indexOf('indexes of Prices')
    );
  });

  it('changes no price when no lookup key is shared', async () => {
    const { updateMany } = await EnsureWith([]);

    expect(updateMany).not.toHaveBeenCalled();
  });
});
