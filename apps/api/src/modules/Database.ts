/**
 * @fileOverview MongoDB Database module - type-safe database operations
 * @module Database
 */

import mongoose, { ClientSession } from 'mongoose';
import { Logger } from '../utils/Logger';
import { AssertQueryValue, IsScalar } from '../utils/QueryValue';
import { QueryParameters, QueryOperators } from '@zoneless/shared-types';

/** True for the error of a write that a unique index refused. */
export function IsDuplicateKey(error: unknown): boolean {
  return (error as { code?: number } | null)?.code === 11000;
}

/**
 * Where it is written that a thing was done, so that it is done once: a
 * document for each, with the name of the thing as its ID.
 */
export const SETTLED = 'SettledTransactions';

export class Database {
  private readonly afterCommit = new WeakMap<
    ClientSession,
    Array<() => Promise<void>>
  >();

  /**
   * Get a document from MongoDB by ID
   */
  async Get<T>(
    collection: string,
    documentId: string,
    session?: ClientSession
  ): Promise<T | null> {
    // An ID is text. Anything else that reaches here is no ID of a document.
    if (typeof documentId !== 'string') {
      return null;
    }
    try {
      const model = this.GetModel(collection);
      const query = model.findOne({ id: documentId });
      if (session) query.session(session);
      const doc = await query.lean().exec();
      return doc ? this.StripMongoFields(doc as T) : null;
    } catch {
      return null;
    }
  }

  /**
   * Writes a document that no other has the ID of, and says whether it did.
   * `Set` writes over a document that is there, so two requests that both
   * mean to be the first can both write. Of two that insert, one is refused.
   * Within a transaction the refusal is thrown, as it ends the transaction:
   * see `IsDuplicateKey`.
   */
  async Insert(
    collection: string,
    documentId: string,
    data: Record<string, unknown>,
    session?: ClientSession
  ): Promise<boolean> {
    const model = this.GetModel(collection);
    try {
      await model.create(
        [{ ...data, id: documentId }],
        session ? { session } : {}
      );
      return true;
    } catch (error) {
      if (!session && IsDuplicateKey(error)) {
        return false;
      }
      throw error;
    }
  }

  /**
   * Update a document in MongoDB
   */
  async Update<T>(
    collection: string,
    documentId: string,
    data: Partial<T>,
    session?: ClientSession
  ): Promise<T | null> {
    const model = this.GetModel(collection);
    const options: mongoose.QueryOptions = { new: true };
    if (session) options.session = session;
    const result = await model
      .findOneAndUpdate({ id: documentId }, data, options)
      .lean()
      .exec();
    return result ? this.StripMongoFields(result as T) : null;
  }

  /**
   * Atomically find and update a document matching an arbitrary filter.
   * Returns null when no document matches (e.g. claim already taken).
   * `sort` picks which document is updated when several match.
   */
  async FindOneAndUpdateByFilter<T>(
    collection: string,
    filter: Record<string, unknown>,
    data: Record<string, unknown>,
    session?: ClientSession,
    sort?: Record<string, 1 | -1>
  ): Promise<T | null> {
    const model = this.GetModel(collection);
    const options: mongoose.QueryOptions = { new: true };
    if (session) options.session = session;
    if (sort) options.sort = sort;
    const result = await model
      .findOneAndUpdate(filter, data, options)
      .lean()
      .exec();
    return result ? this.StripMongoFields(result as T) : null;
  }

  /**
   * Add a new document with auto-generated MongoDB _id
   */
  async Add<T>(collection: string, data: Partial<T>): Promise<T> {
    const model = this.GetModel(collection);
    const doc = new model(data);
    await doc.save();
    return this.StripMongoFields(doc.toObject() as T);
  }

  /**
   * Set (upsert) a document - creates if doesn't exist, updates if exists
   */
  async Set<T>(
    collection: string,
    documentId: string,
    data: Partial<T>,
    session?: ClientSession
  ): Promise<T | null> {
    const model = this.GetModel(collection);
    const options: mongoose.QueryOptions = {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    };
    if (session) options.session = session;
    const result = await model
      .findOneAndUpdate({ id: documentId }, data, options)
      .lean()
      .exec();
    return result ? this.StripMongoFields(result as T) : null;
  }

  /**
   * Atomically increment a numeric field on a document, creating the
   * document if it doesn't exist (upsert).
   */
  async Increment(
    collection: string,
    documentId: string,
    field: string,
    amount = 1,
    setOnInsert?: Record<string, unknown>
  ): Promise<void> {
    const model = this.GetModel(collection);
    const update: Record<string, unknown> = { $inc: { [field]: amount } };
    if (setOnInsert) {
      update.$setOnInsert = setOnInsert;
    }
    await model.updateOne({ id: documentId }, update, { upsert: true }).exec();
  }

  /**
   * Find documents where a field equals a value
   */
  async Find<T>(
    collection: string,
    field: string,
    value: unknown,
    session?: ClientSession
  ): Promise<T[]> {
    // Only a plain value is looked for. An object would be read as a
    // condition, and would match documents the caller did not name.
    if (!IsScalar(value)) {
      return [];
    }
    const model = this.GetModel(collection);
    const query = model.find({ [field]: value });
    if (session) query.session(session);
    const results = await query.lean().exec();
    return results.map((doc) => this.StripMongoFields(doc as T));
  }

  /**
   * Run a transaction. The database refuses one of two transactions that
   * write the same document at the same moment, and asks for it again, so
   * the function can run more than once: let it read what it changes with
   * the session it is given, and change nothing but the database.
   */
  async RunTransaction<T>(
    updateFunction: (session: ClientSession) => Promise<T>
  ): Promise<T> {
    const session = await mongoose.startSession();
    try {
      const result = await session.withTransaction(() => {
        // What an earlier run of the function asked for goes with what it wrote.
        this.afterCommit.set(session, []);
        return updateFunction(session);
      });
      for (const task of this.afterCommit.get(session) ?? []) {
        // The transaction stands whether or not the task can be done.
        await task().catch((error) =>
          Logger.error('A task that follows a transaction failed', error)
        );
      }
      return result;
    } finally {
      await session.endSession();
    }
  }

  /**
   * Runs a transaction that waits its turn among those of the same name. A
   * transaction is refused when another writes a document it writes, and not
   * when another adds one it did not see, so a rule about what is not there
   * yet, such as that no active code has the same text, needs this.
   */
  async RunInTurn<T>(
    name: string,
    updateFunction: (session: ClientSession) => Promise<T>
  ): Promise<T> {
    await this.Insert('Locks', name, {});
    return this.RunTransaction(async (session) => {
      await this.FindOneAndUpdateByFilter(
        'Locks',
        { id: name },
        { $inc: { taken: 1 } },
        session
      );
      return updateFunction(session);
    });
  }

  /**
   * Does a task once the transaction of a session is committed, and not at
   * all if it is not. It is for what a transaction cannot take back, such as
   * an event, which must not be sent for a change that was never made.
   */
  AfterCommit(session: ClientSession, task: () => Promise<void>): void {
    const tasks = this.afterCommit.get(session);
    if (!tasks) {
      throw new Error('AfterCommit needs a session of RunTransaction');
    }
    tasks.push(task);
  }

  /**
   * Find with custom operator
   */
  async FindCustom<T>(
    collection: string,
    field: string,
    operator: string,
    value: unknown
  ): Promise<T[]> {
    const model = this.GetModel(collection);
    const filter = this.BuildFilter(field, operator, value);
    const results = await model.find(filter).lean().exec();
    return results.map((doc) => this.StripMongoFields(doc as T));
  }

  /**
   * Find with two custom conditions
   */
  async Find2Custom<T>(
    collection: string,
    field1: string,
    operator1: string,
    value1: unknown,
    field2: string,
    operator2: string,
    value2: unknown
  ): Promise<T[]> {
    const model = this.GetModel(collection);
    const filter1 = this.BuildFilter(field1, operator1, value1);
    const filter2 = this.BuildFilter(field2, operator2, value2);
    const results = await model
      .find({ ...filter1, ...filter2 })
      .lean()
      .exec();
    return results.map((doc) => this.StripMongoFields(doc as T));
  }

  /**
   * Delete a document
   */
  async Delete(
    collection: string,
    documentId: string
  ): Promise<{ deletedCount: number }> {
    const model = this.GetModel(collection);
    const result = await model.deleteOne({ id: documentId }).exec();
    return { deletedCount: result.deletedCount };
  }

  /**
   * Complex query with parameters, ordering, and pagination
   */
  async Query<T>(options: QueryParameters): Promise<T[]> {
    const model = this.GetModel(options.collection);

    // Every condition applies. Merged into one object, two conditions on a
    // field would replace each other, and a date range would lose an end.
    const conditions = (options.parameters ?? []).map((param) =>
      this.BuildFilter(param.key, param.operator, param.value)
    );
    if (options.startAfter !== undefined) {
      conditions.push(await this.AfterCursor(options));
    }
    const filter = conditions.length > 0 ? { $and: conditions } : {};

    const sort: Record<string, 1 | -1> = {};
    for (const order of options.orderBy ?? []) {
      sort[order.key] = order.direction === 'desc' ? -1 : 1;
    }
    const query = model.find(filter).sort(sort);
    if (options.limit) {
      query.limit(options.limit);
    }

    // Execute based on method
    const docs = await query.lean().exec();

    switch (options.method) {
      case 'UPDATE':
        if (options.data) {
          const ids = docs.map((doc) => (doc as Record<string, unknown>).id);
          await model.updateMany({ id: { $in: ids } }, options.data).exec();
        }
        break;
      case 'DELETE': {
        const ids = docs.map((doc) => (doc as Record<string, unknown>).id);
        await model.deleteMany({ id: { $in: ids } }).exec();
        break;
      }
      case 'READ':
      default:
        break;
    }

    return docs.map((doc) => this.StripMongoFields(doc as T));
  }

  /**
   * Run a MongoDB aggregation pipeline on a collection.
   *
   * Does not strip `_id` — `$group` / `$dateTrunc` pipelines (Reporting,
   * Telemetry, etc.) return the group key on `_id`.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async Aggregate<T>(collection: string, pipeline: any[]): Promise<T[]> {
    const model = this.GetModel(collection);
    return model.aggregate(pipeline).exec();
  }

  /**
   * Filter for the documents that follow the cursor document in the query's
   * order. It compares each `orderBy` key in turn, so documents that share
   * the cursor's value for the first key are kept or left out by the next.
   */
  private async AfterCursor(
    options: QueryParameters
  ): Promise<Record<string, unknown>> {
    const orderBy = options.orderBy ?? [];
    const cursor = await this.GetModel(options.collection)
      .findOne({ id: String(options.startAfter) })
      .lean<Record<string, unknown>>()
      .exec();
    if (!cursor || orderBy.length === 0) {
      throw new Error(
        `Cannot start after ${options.startAfter} in ${options.collection}`
      );
    }

    const [first] = orderBy;
    return {
      // Implied by the `$or`. Stated on its own, it bounds an index scan.
      [first.key]: {
        [first.direction === 'desc' ? '$lte' : '$gte']: cursor[first.key],
      },
      $or: orderBy.map(({ key, direction }, index) => ({
        ...Object.fromEntries(
          orderBy
            .slice(0, index)
            .map((earlier) => [earlier.key, cursor[earlier.key]])
        ),
        [key]: { [direction === 'desc' ? '$lt' : '$gt']: cursor[key] },
      })),
    };
  }

  /**
   * Build MongoDB filter from operator
   */
  private BuildFilter(
    field: string,
    operator: string,
    value: unknown
  ): Record<string, unknown> {
    AssertQueryValue(field, operator, value);
    switch (operator) {
      case '<':
      case QueryOperators['<']:
        return { [field]: { $lt: value } };
      case '<=':
      case QueryOperators['<=']:
        return { [field]: { $lte: value } };
      case '==':
      case QueryOperators['==']:
        return { [field]: value };
      case '>':
      case QueryOperators['>']:
        return { [field]: { $gt: value } };
      case '>=':
      case QueryOperators['>=']:
        return { [field]: { $gte: value } };
      case '!=':
      case QueryOperators['!=']:
        return { [field]: { $ne: value } };
      case 'in':
      case QueryOperators['in']:
        return { [field]: { $in: value } };
      case 'not-in':
      case QueryOperators['not-in']:
        return { [field]: { $nin: value } };
      case 'exists':
      case QueryOperators.exists:
        return { [field]: { $exists: value === true } };
      default:
        return { [field]: value };
    }
  }

  /**
   * Pre-create all known collections and their indexes so that concurrent
   * requests on a fresh database don't race to implicitly create them.
   */
  async EnsureCollections(): Promise<void> {
    const collections = [
      'AccountLinks',
      'Accounts',
      'ApiKeys',
      'AppSecrets',
      'BalanceTransactions',
      'Balances',
      'Charges',
      'CheckoutQuotes',
      'CheckoutSessions',
      'Coupons',
      'Customers',
      'DeletedCustomers',
      'Discounts',
      'Events',
      'ExternalWallets',
      'IdempotencyKeys',
      'InvoiceItems',
      'Invoices',
      'Locks',
      'LoginLinks',
      'PaymentIntents',
      'PaymentLinks',
      'Payouts',
      'Persons',
      'Prices',
      'Products',
      'PromotionCodes',
      'Refunds',
      'SettledTransactions',
      'SponsoredAccounts',
      'SponsoredFees',
      'SubscriptionItems',
      'Subscriptions',
      'TelemetryConfigs',
      'TopUps',
      'TransferReversals',
      'Transfers',
      'UsageCounters',
      'VerificationSessions',
      'WebhookDeliveries',
      'WebhookEndpoints',
    ];

    for (const name of collections) {
      const model = this.GetModel(name);
      await model.createCollection();
      if (name === 'Prices') {
        await this.KeepEachLookupKeyOnOnePrice();
      }
      await model.ensureIndexes();
    }
  }

  /**
   * Before #418 a lookup key could be on more than one price of a platform,
   * and the index that keeps it to one cannot be built while it is. The key
   * stays on the newest of them, which a list of prices by the key gives
   * first, and is taken off the others.
   */
  private async KeepEachLookupKeyOnOnePrice(): Promise<void> {
    const model = this.GetModel('Prices');
    const shared: { prices: string[] }[] = await model.aggregate([
      { $match: { lookup_key: { $type: 'string' } } },
      { $sort: { created: -1, _id: -1 } },
      {
        $group: {
          _id: { platform: '$platform_account', key: '$lookup_key' },
          prices: { $push: '$id' },
        },
      },
      { $match: { 'prices.1': { $exists: true } } },
    ]);
    const others = shared.flatMap(({ prices }) => prices.slice(1));
    if (others.length === 0) {
      return;
    }
    await model.updateMany(
      { id: { $in: others } },
      { $set: { lookup_key: null } }
    );
    Logger.warn('Took lookup keys off prices that shared them', {
      prices: others,
    });
  }

  /**
   * Get or create a Mongoose model for a collection
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private GetModel(collectionName: string): mongoose.Model<any> {
    if (mongoose.models[collectionName]) {
      return mongoose.models[collectionName];
    }

    const flexibleSchema = new mongoose.Schema(
      {},
      {
        strict: false,
        collection: collectionName.toLowerCase(),
        autoCreate: false,
        autoIndex: false,
        // Mongoose gives a document an `id` of its own making, which would
        // take the place of the one it is written with.
        id: false,
      }
    );

    flexibleSchema.index({ id: 1 }, { unique: true, sparse: true });

    // A platform chooses the IDs of its coupons, so another can have the same
    // one, and it can use an ID again once the coupon that had it is deleted.
    if (collectionName === 'Coupons') {
      flexibleSchema.index(
        { platform_account: 1, live_id: 1 },
        {
          unique: true,
          partialFilterExpression: { live_id: { $exists: true } },
        }
      );
    }

    // A lookup key belongs to one price of a platform. A price without one
    // has null, which `$exists` would count.
    if (collectionName === 'Prices') {
      flexibleSchema.index(
        { platform_account: 1, lookup_key: 1 },
        {
          unique: true,
          partialFilterExpression: { lookup_key: { $type: 'string' } },
        }
      );
    }

    if (collectionName === 'CheckoutQuotes') {
      flexibleSchema.index({ session: 1 });
      flexibleSchema.index({ coupon_ref: 1, expires_at: 1 });
    }

    if (collectionName === 'PromotionCodes') {
      flexibleSchema.index({ platform_account: 1, code_key: 1 });
      flexibleSchema.index({ coupon_ref: 1 });
    }

    if (collectionName === 'WebhookDeliveries') {
      flexibleSchema.index({ status: 1, next_attempt_at: 1 });
    }

    // Per-platform lists filter by platform and sort newest first, with `_id`
    // ordering the documents created in the same second.
    if (
      collectionName === 'Events' ||
      collectionName === 'BalanceTransactions' ||
      collectionName === 'Refunds'
    ) {
      flexibleSchema.index({ platform_account: 1, created: -1, _id: -1 });
    }

    // Each change to a refund reads every refund of its charge.
    if (collectionName === 'Refunds') {
      flexibleSchema.index({ charge: 1 });
    }

    // The reversals of a transfer are listed with the newest first.
    if (collectionName === 'TransferReversals') {
      flexibleSchema.index({ transfer: 1, created: -1, _id: -1 });
    }

    return mongoose.model(collectionName, flexibleSchema);
  }

  /**
   * Strips MongoDB internal fields from a document
   */
  private StripMongoFields<T>(doc: T): T {
    if (!doc || typeof doc !== 'object') return doc;

    const result = { ...doc } as Record<string, unknown>;
    delete result._id;
    delete result.__v;

    return result as T;
  }
}

// Export singleton instance
export const db = new Database();
