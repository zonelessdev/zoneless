/**
 * Shared test setup and mock factories for Zoneless API unit tests.
 *
 * Provides a consistent `MockDatabase` and deterministic ID/timestamp
 * helpers so every test file can spin up modules the same way.
 */

import { Database } from '../modules/Database';

// ---------------------------------------------------------------------------
// Deterministic ID generator
// ---------------------------------------------------------------------------
let idCounter = 0;

export function ResetIdCounter(): void {
  idCounter = 0;
}

/**
 * Returns a deterministic ID using the given prefix.
 * Counter increments per call so multiple IDs in the same test are unique.
 */
export function DeterministicId(prefix: string): string {
  idCounter++;
  return `${prefix}_test${String(idCounter).padStart(3, '0')}`;
}

/**
 * Returns a deterministic public URL slug (test-mode shaped).
 */
export function DeterministicUrlSlug(): string {
  idCounter++;
  return `test_slug${String(idCounter).padStart(3, '0')}`;
}

// ---------------------------------------------------------------------------
// Fixed timestamp
// ---------------------------------------------------------------------------
const FIXED_TIMESTAMP = 1700000000; // 2023-11-14T22:13:20Z

export function GetFixedTimestamp(): number {
  return FIXED_TIMESTAMP;
}

// ---------------------------------------------------------------------------
// Mock Database factory
// ---------------------------------------------------------------------------
export function CreateMockDatabase(): jest.Mocked<Database> {
  const mockDb = new Database() as jest.Mocked<Database>;

  mockDb.Set = jest.fn().mockResolvedValue(undefined);
  mockDb.Insert = jest.fn().mockResolvedValue(true);
  mockDb.Get = jest.fn().mockResolvedValue(null);
  mockDb.Update = jest.fn().mockResolvedValue(undefined);
  mockDb.FindOneAndUpdateByFilter = jest.fn().mockResolvedValue(null);
  mockDb.Delete = jest.fn().mockResolvedValue({ deletedCount: 1 });
  mockDb.Find = jest.fn().mockResolvedValue([]);
  mockDb.Find2Custom = jest.fn().mockResolvedValue([]);
  mockDb.FindCustom = jest.fn().mockResolvedValue([]);
  mockDb.Query = jest.fn().mockResolvedValue([]);
  mockDb.Aggregate = jest.fn().mockResolvedValue([]);
  const afterCommit: Array<() => Promise<void>> = [];
  mockDb.AfterCommit = jest.fn().mockImplementation((_session, task) => {
    afterCommit.push(task);
  });
  mockDb.RunTransaction = jest.fn().mockImplementation(async (fn) => {
    const fakeSession = {} as any;
    afterCommit.length = 0;
    const result = await fn(fakeSession);
    for (const task of afterCommit.splice(0)) {
      await task();
    }
    return result;
  });

  mockDb.RunInTurn = jest
    .fn()
    .mockImplementation((_name, fn) => mockDb.RunTransaction(fn));

  return mockDb;
}
