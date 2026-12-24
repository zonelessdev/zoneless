import mongoose, { ClientSession } from 'mongoose';
import { Database } from '../modules/Database';
import { Logger } from '../utils/Logger';
import { RecordChanges } from '../middleware/RequestContext';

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

describe('Database, during a request', () => {
  afterEach(() => jest.restoreAllMocks());

  /** Whether the work, done for a request, kept a change, and how it failed. */
  async function Run(
    work: (db: Database) => Promise<unknown>
  ): Promise<{ kept: boolean; error?: string }> {
    const changes = { kept: false };
    let error: string | undefined;
    await new Promise<void>((resolve) =>
      RecordChanges(changes, () => {
        work(new Database())
          .catch((err: Error) => {
            error = err.message;
          })
          .then(() => resolve());
      })
    );
    return { kept: changes.kept, error };
  }

  /** A query of the database that comes back with the result given. */
  function Returning(result: unknown): never {
    const exec = async () => result;
    return { lean: () => ({ exec }), exec } as never;
  }

  /** Finds the documents given, for `Query`. */
  function Finding(docs: unknown[]): void {
    jest
      .spyOn(mongoose.Model, 'find')
      .mockReturnValue({ sort: () => Returning(docs) } as never);
  }

  beforeEach(() => {
    jest
      .spyOn(mongoose.Model.prototype, '$save')
      .mockImplementation(async () => undefined);
    jest.spyOn(mongoose, 'startSession').mockResolvedValue(Session());
  });

  it('should note a write made outside a transaction', async () => {
    expect(
      await Run((db) => db.Insert('Things', 'thing_1', { colour: 'green' }))
    ).toEqual({ kept: true });
  });

  it('should note a document added or set', async () => {
    jest
      .spyOn(mongoose.Model.prototype, 'save')
      .mockImplementation(async function (this: unknown) {
        return this;
      });
    jest
      .spyOn(mongoose.Model, 'findOneAndUpdate')
      .mockReturnValue(Returning({ id: 'thing_1', colour: 'green' }));

    expect(await Run((db) => db.Add('Things', { colour: 'green' }))).toEqual({
      kept: true,
    });
    expect(
      await Run((db) => db.Set('Things', 'thing_1', { colour: 'green' }))
    ).toEqual({ kept: true });
  });

  it('should note a transaction that is committed', async () => {
    expect(
      await Run((db) =>
        db.RunTransaction((session) =>
          db.Insert('Things', 'thing_1', { colour: 'green' }, session)
        )
      )
    ).toEqual({ kept: true });
  });

  it('should not note a write made in a transaction that fails', async () => {
    expect(
      await Run((db) =>
        db.RunTransaction(async (session) => {
          await db.Insert('Things', 'thing_1', { colour: 'green' }, session);
          throw new Error('refused');
        })
      )
    ).toEqual({ kept: false, error: 'refused' });
  });

  it('should note an update only when it finds what to change', async () => {
    const update = jest.spyOn(mongoose.Model, 'findOneAndUpdate');

    update.mockReturnValue(Returning({ id: 'thing_1', colour: 'red' }));
    expect(
      await Run((db) => db.Update('Things', 'thing_1', { colour: 'red' }))
    ).toEqual({ kept: true });
    expect(
      await Run((db) =>
        db.FindOneAndUpdateByFilter(
          'Things',
          { colour: 'green' },
          { colour: 'red' }
        )
      )
    ).toEqual({ kept: true });

    update.mockReturnValue(Returning(null));
    expect(
      await Run((db) => db.Update('Things', 'thing_1', { colour: 'red' }))
    ).toEqual({ kept: false });
    expect(
      await Run((db) =>
        db.FindOneAndUpdateByFilter(
          'Things',
          { colour: 'green' },
          { colour: 'red' }
        )
      )
    ).toEqual({ kept: false });
  });

  it('should note a delete only when it finds what to remove', async () => {
    const remove = jest.spyOn(mongoose.Model, 'deleteOne');

    remove.mockReturnValue(Returning({ deletedCount: 1 }));
    expect(await Run((db) => db.Delete('Things', 'thing_1'))).toEqual({
      kept: true,
    });

    remove.mockReturnValue(Returning({ deletedCount: 0 }));
    expect(await Run((db) => db.Delete('Things', 'thing_1'))).toEqual({
      kept: false,
    });
  });

  it('should note a query only when it changes something', async () => {
    Finding([{ id: 'thing_1' }]);
    const update = jest.spyOn(mongoose.Model, 'updateMany');
    const remove = jest.spyOn(mongoose.Model, 'deleteMany');
    const UpdateThings = (db: Database) =>
      db.Query({
        collection: 'Things',
        method: 'UPDATE',
        data: { colour: 'red' },
      });
    const DeleteThings = (db: Database) =>
      db.Query({ collection: 'Things', method: 'DELETE' });

    update.mockReturnValue(Returning({ modifiedCount: 1 }));
    remove.mockReturnValue(Returning({ deletedCount: 1 }));
    expect(await Run(UpdateThings)).toEqual({ kept: true });
    expect(await Run(DeleteThings)).toEqual({ kept: true });

    update.mockReturnValue(Returning({ modifiedCount: 0 }));
    remove.mockReturnValue(Returning({ deletedCount: 0 }));
    expect(await Run(UpdateThings)).toEqual({ kept: false });
    expect(await Run(DeleteThings)).toEqual({ kept: false });
  });

  it('should not note the lock of a transaction in turn that fails', async () => {
    jest
      .spyOn(mongoose.Model, 'findOneAndUpdate')
      .mockReturnValue(Returning({ id: 'things', taken: 1 }));

    expect(
      await Run((db) =>
        db.RunInTurn('things', async () => {
          throw new Error('refused');
        })
      )
    ).toEqual({ kept: false, error: 'refused' });
  });

  it('should note a count, and not one begun before the request', async () => {
    jest.spyOn(mongoose.Model, 'updateOne').mockReturnValue(Returning({}));
    expect(
      await Run((db) => db.Increment('Usage', 'usage_1', 'count'))
    ).toEqual({ kept: true });

    let count!: () => void;
    jest.spyOn(mongoose.Model, 'updateOne').mockReturnValue({
      exec: () => new Promise<void>((resolve) => (count = resolve)),
    } as never);
    // As the count of a request's usage, which is not waited for.
    const counted = new Database().Increment('Usage', 'usage_1', 'count');

    expect(
      await Run(async () => {
        count();
        await counted;
      })
    ).toEqual({ kept: false });
  });
});
