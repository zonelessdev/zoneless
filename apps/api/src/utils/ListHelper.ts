/**
 * @fileOverview Modular list helper for cursor-based pagination
 *
 * Provides reusable list functionality for all collection endpoints.
 * Follows Stripe's list API pattern with cursor-based pagination.
 *
 *
 * @module ListHelper
 */

import { Database } from '../modules/Database';
import { AppError } from './AppError';
import { ERRORS } from './Errors';
import { QueryParameters, QueryOperators } from '@zoneless/shared-types';

/** What the request asked of a list that no list can do. */
const InvalidRequest = (message: string): AppError =>
  AppError.From(ERRORS.INVALID_REQUEST, message);

export interface ListOptions {
  /** Account ID to filter by. Omit for unscoped lists (e.g. operator-wide). */
  account?: string;
  /** Maximum number of items to return (1-100, default 10) */
  limit?: number;
  /** Cursor for pagination - returns items after this ID */
  startingAfter?: string;
  /** Cursor for pagination - returns items before this ID */
  endingBefore?: string;
  /** Filter by created timestamp */
  created?: TimestampFilter;
  /** Filter other numeric fields, such as `arrival_date`, by a value or a range */
  ranges?: Record<string, TimestampFilter | undefined>;
  /** Additional filters — plain values use equality, or pass { operator, value } for other comparisons */
  filters?: Record<string, unknown | FilterCondition>;
}

export interface FilterCondition {
  operator: QueryOperators;
  value: unknown;
}

export interface ListResult<T> {
  object: 'list';
  data: T[];
  has_more: boolean;
  url: string;
}

export interface ListConfig {
  /** Collection name in database */
  collection: string;
  /** Field to order by (default: 'created') */
  orderByField?: string;
  /** Order direction (default: 'desc') */
  orderDirection?: 'asc' | 'desc';
  /** URL path for the resource (e.g., '/v1/balance_transactions') */
  urlPath: string;
  /** Field name to filter by account (default: 'account') */
  accountField?: string;
}

/** What a request for a page of a list gives to say which page. */
export type PageOptions = Pick<
  ListOptions,
  'limit' | 'startingAfter' | 'endingBefore'
>;

function AssertOneCursor({ startingAfter, endingBefore }: PageOptions): void {
  if (startingAfter && endingBefore) {
    throw InvalidRequest(
      'You cannot parameterize both starting_after and ending_before.'
    );
  }
}

/**
 * How many items a page holds. A limit below 1 is read as 1 and one above 100
 * as 100, as on Stripe. What is not a whole number, as a limit read from
 * `?limit=abc` is not, would leave a query with no limit.
 */
function PageSize(limit = 10): number {
  return Number.isInteger(limit) ? Math.min(Math.max(limit, 1), 100) : 10;
}

/** A page of a list that is kept on another object, and so is at hand. */
export function PageOf<T extends { id: string }>(
  items: T[],
  options: PageOptions,
  url: string
): ListResult<T> {
  AssertOneCursor(options);
  const { startingAfter, endingBefore } = options;
  const size = PageSize(options.limit);
  const cursor = startingAfter ?? endingBefore;
  const index = items.findIndex(({ id }) => id === cursor);
  if (cursor && index === -1) {
    throw AppError.OfParameter(
      startingAfter ? 'starting_after' : 'ending_before',
      ERRORS.INVALID_REQUEST,
      `The list has no item ${cursor}`,
      'resource_missing'
    );
  }

  const left = endingBefore ? items.slice(0, index) : items.slice(index + 1);
  return {
    object: 'list',
    data: endingBefore ? left.slice(-size) : left.slice(0, size),
    has_more: left.length > size,
    url,
  };
}

/**
 * Generic list helper that provides cursor-based pagination
 */
export class ListHelper<T extends { id: string; created: number }> {
  private readonly db: Database;
  private readonly config: Required<ListConfig>;

  constructor(db: Database, config: ListConfig) {
    this.db = db;
    this.config = {
      orderByField: 'created',
      orderDirection: 'desc',
      accountField: 'account',
      ...config,
    };
  }

  /**
   * List items with cursor-based pagination
   */
  async List(options: ListOptions): Promise<ListResult<T>> {
    const {
      account,
      limit,
      startingAfter,
      endingBefore,
      created,
      ranges,
      filters = {},
    } = options;

    AssertOneCursor(options);
    const effectiveLimit = PageSize(limit);

    // Paging backwards reads the list in reverse from the cursor. The page
    // is put back into the list's order before it is returned.
    const isReversed = Boolean(endingBefore);
    const isAscending = (this.config.orderDirection === 'asc') !== isReversed;
    const direction = isAscending ? 'asc' : 'desc';

    const parameters: NonNullable<QueryParameters['parameters']> = account
      ? [
          {
            key: this.config.accountField,
            operator: QueryOperators['=='],
            value: account,
          },
        ]
      : [];

    // Build query parameters
    const queryParams: QueryParameters = {
      collection: this.config.collection,
      method: 'READ',
      orderBy: [
        { key: this.config.orderByField, direction },
        // Orders the items that share a timestamp, so a cursor skips none.
        { key: '_id', direction },
      ],
      parameters,
      // Fetch one extra to determine has_more
      limit: effectiveLimit + 1,
    };

    // Handle cursor pagination
    const cursor = startingAfter ?? endingBefore;
    if (cursor) {
      // The cursor has to be an item of the list it is a cursor of. One of
      // another account would say, by being accepted, that its ID exists.
      const item = await this.db.Get<Record<string, unknown>>(
        this.config.collection,
        cursor
      );
      const inList =
        item !== null &&
        (!account || item[this.config.accountField] === account);
      if (!inList) {
        throw InvalidRequest(
          `Invalid ${startingAfter ? 'starting_after' : 'ending_before'} ID`
        );
      }
      queryParams.startAfter = cursor;
    }

    // Add created and the other range filters
    for (const [key, range] of Object.entries({ created, ...ranges })) {
      if (range !== undefined) {
        parameters.push(...RangeConditions(key, range));
      }
    }

    // Add additional filters
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null) {
        if (IsFilterCondition(value)) {
          parameters.push({
            key,
            operator: value.operator,
            value: value.value,
          });
        } else {
          parameters.push({
            key,
            operator: QueryOperators['=='],
            value,
          });
        }
      }
    }

    // Execute query
    const results = await this.db.Query<T>(queryParams);

    // Determine has_more and trim results
    const hasMore = results.length > effectiveLimit;
    const page = results.slice(0, effectiveLimit);

    return {
      object: 'list',
      data: isReversed ? page.reverse() : page,
      has_more: hasMore,
      url: this.config.urlPath,
    };
  }
}

function IsFilterCondition(value: unknown): value is FilterCondition {
  return (
    typeof value === 'object' &&
    value !== null &&
    'operator' in value &&
    'value' in value
  );
}

/**
 * Timestamp filter type used for created, arrival_date, etc.
 */
export type TimestampFilter =
  | {
      gt?: number;
      gte?: number;
      lt?: number;
      lte?: number;
    }
  | number;

const RANGE_OPERATORS = {
  gt: QueryOperators['>'],
  gte: QueryOperators['>='],
  lt: QueryOperators['<'],
  lte: QueryOperators['<='],
} as const;

/** The query conditions for an exact value, or for each bound of a range. */
function RangeConditions(
  key: string,
  range: TimestampFilter
): NonNullable<QueryParameters['parameters']> {
  if (typeof range === 'number') {
    return [{ key, operator: QueryOperators['=='], value: range }];
  }
  return (Object.keys(RANGE_OPERATORS) as (keyof typeof RANGE_OPERATORS)[])
    .filter((bound) => range[bound] !== undefined)
    .map((bound) => ({
      key,
      operator: RANGE_OPERATORS[bound],
      value: range[bound],
    }));
}

/**
 * Parse a generic timestamp filter from request query parameters.
 * Supports simple timestamp format: ?field=123
 * And object notation: ?field[gt]=123&field[gte]=456
 * And nested objects from Express/qs: field: { gt, gte, lt, lte }
 *
 * @param query - The query parameters object
 * @param fieldName - The name of the timestamp field (e.g., 'created', 'arrival_date')
 * @returns The parsed filter or undefined
 */
export function ParseTimestampFilter(
  query: Record<string, unknown>,
  fieldName: string
): TimestampFilter | undefined {
  if (query[fieldName] === undefined && !HasBracketNotation(query, fieldName)) {
    return undefined;
  }

  // Simple value: ?field=123
  if (
    typeof query[fieldName] === 'string' ||
    typeof query[fieldName] === 'number'
  ) {
    return parseInt(String(query[fieldName]), 10);
  }

  // Object notation: field[gt], field[gte], field[lt], field[lte]
  const filter: {
    gt?: number;
    gte?: number;
    lt?: number;
    lte?: number;
  } = {};

  if (query[`${fieldName}[gt]`]) {
    filter.gt = parseInt(String(query[`${fieldName}[gt]`]), 10);
  }
  if (query[`${fieldName}[gte]`]) {
    filter.gte = parseInt(String(query[`${fieldName}[gte]`]), 10);
  }
  if (query[`${fieldName}[lt]`]) {
    filter.lt = parseInt(String(query[`${fieldName}[lt]`]), 10);
  }
  if (query[`${fieldName}[lte]`]) {
    filter.lte = parseInt(String(query[`${fieldName}[lte]`]), 10);
  }

  MergeNestedTimestampBounds(query[fieldName], filter);

  return Object.keys(filter).length > 0 ? filter : undefined;
}

/**
 * Reads gt/gte/lt/lte from a nested query object (Express qs shape for field[gt]=…).
 */
function MergeNestedTimestampBounds(
  raw: unknown,
  filter: {
    gt?: number;
    gte?: number;
    lt?: number;
    lte?: number;
  }
): void {
  const timestampBoundKeys = ['gt', 'gte', 'lt', 'lte'] as const;
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return;
  }
  const o = raw as Record<string, unknown>;
  for (const key of timestampBoundKeys) {
    const v = o[key];
    if (v === undefined || v === null || v === '') {
      continue;
    }
    const first = Array.isArray(v) && v.length > 0 ? v[0] : v;
    if (first === undefined || first === '') {
      continue;
    }
    const n = parseInt(String(first), 10);
    if (Number.isFinite(n)) {
      filter[key] = n;
    }
  }
}

/**
 * Check if query has bracket notation for a field
 */
function HasBracketNotation(
  query: Record<string, unknown>,
  fieldName: string
): boolean {
  return (
    query[`${fieldName}[gt]`] !== undefined ||
    query[`${fieldName}[gte]`] !== undefined ||
    query[`${fieldName}[lt]`] !== undefined ||
    query[`${fieldName}[lte]`] !== undefined
  );
}

/**
 * Parse created filter from request query parameters.
 * Convenience wrapper around ParseTimestampFilter for the common 'created' field.
 *
 * @param query - The query parameters object
 * @returns The parsed filter or undefined
 */
export function ParseCreatedFilter(
  query: Record<string, unknown>
): ListOptions['created'] | undefined {
  return ParseTimestampFilter(query, 'created');
}

/**
 * The list a query parameter gives, in any of the forms Stripe accepts:
 * `ids=a,b`, `ids[]=a&ids[]=b` or `ids[0]=a&ids[1]=b`. Undefined when the
 * parameter gives no item.
 */
export function ParseQueryArray(value: unknown): string[] | undefined {
  // The query parser gives a list as an array, or as an object when its
  // indexes are far apart.
  const entries =
    typeof value === 'string'
      ? [value]
      : Array.isArray(value)
      ? value
      : typeof value === 'object' && value !== null
      ? Object.values(value)
      : [];
  const items = entries
    .filter((entry): entry is string => typeof entry === 'string')
    .flatMap((entry) => entry.split(','))
    .map((item) => item.trim())
    .filter(Boolean);
  return items.length > 0 ? [...new Set(items)] : undefined;
}

/**
 * Parse optional boolean from Express query values (strings or string[]).
 * Supports ?key=true and ?key=false. Unknown or empty values yield undefined.
 */
export function ParseOptionalQueryBoolean(value: unknown): boolean | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  const first =
    typeof value === 'string'
      ? value
      : Array.isArray(value) && typeof value[0] === 'string'
      ? value[0]
      : undefined;
  if (first === undefined || first === '') {
    return undefined;
  }
  if (first === 'true') {
    return true;
  }
  if (first === 'false') {
    return false;
  }
  return undefined;
}
