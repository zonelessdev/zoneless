/**
 * @fileOverview Stripe-style expandable fields.
 *
 * Resources register expansion descriptors keyed by their `object` string.
 * The `ExpandResponses` middleware hydrates the `expand[]=...` paths of a
 * request in what its route answers with.
 *
 * @module Expand
 */

import * as express from 'express';
import { AppError } from './AppError';
import { ParseQueryArray } from './ListHelper';
import { ERRORS } from '../utils/Errors';

/** Allows list paths such as `data.items.data.price.product`. */
const MAX_EXPAND_DEPTH = 5;

export interface ExpandContext {
  platformAccount: string;
  cache: Map<string, unknown>;
}

export interface ExpansionField {
  /**
   * Field on the parent object that holds the id (and where we write the hydrated
   * object). Dot-separated paths are supported for nested ids
   * (e.g. `parent.subscription_details.subscription`). Where a path leads
   * through an array, as `discounts.coupon` does, every item of it is expanded.
   */
  sourcePath: string;
  /**
   * Where the ID to load by is, when it is not in the field itself: a field
   * that a response leaves out unless it is expanded is loaded by the `id` of
   * its parent.
   */
  idPath?: string;
  /**
   * `object` string of the linked resource. Used to recurse via the registry.
   * A field that holds one of several objects, as the `source` of a balance
   * transaction does, lists them.
   */
  targetObject: string | string[];
  /**
   * When true, the field is already an embedded list object (`{ object: 'list', data }`)
   * on the parent. Expand walks into it instead of batch-loading by id.
   */
  embeddedList?: boolean;
  /** Batch-load ids → records, scoped to the requesting platform. */
  BatchLoad: (
    ids: string[],
    ctx: ExpandContext
  ) => Promise<Map<string, unknown>>;
}

export type ResourceExpansions = Record<string, ExpansionField>;

const registry = new Map<string, ResourceExpansions>();

export function RegisterExpansions(
  objectType: string,
  fields: ResourceExpansions
): void {
  const existing = registry.get(objectType) ?? {};
  registry.set(objectType, { ...existing, ...fields });
}

function GetExpansion(
  objectType: string,
  fieldName: string
): ExpansionField | undefined {
  return registry.get(objectType)?.[fieldName];
}

/**
 * Pull `expand` from query (`?expand[]=foo`, `?expand=foo`) or the body. It
 * is one path or a list of them, and anything else is refused.
 */
export function ParseExpand(req: express.Request): string[] {
  const given = req.query?.expand ?? req.body?.expand;
  const entries =
    typeof given === 'object' && given !== null
      ? Object.values(given)
      : [given];
  if (
    given !== undefined &&
    entries.some((entry) => typeof entry !== 'string')
  ) {
    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      'Validation Error: expand: expected a list of the fields to expand'
    );
  }
  return ParseQueryArray(given) ?? [];
}

/**
 * The registered field a path starts with, and what is left of the path
 * after it. A field can be nested, as `transfer_data.destination` is, so the
 * longest name that is registered is the field.
 */
function LeadingField(
  objectType: string,
  segments: string[]
): { name: string; field: ExpansionField; rest: string[] } | undefined {
  for (let length = segments.length; length > 0; length--) {
    const name = segments.slice(0, length).join('.');
    const field = GetExpansion(objectType, name);
    if (field) {
      return { name, field, rest: segments.slice(length) };
    }
  }
  return undefined;
}

/**
 * Validate every path: depth cap, list-prefix rule, and field-by-field
 * resolution through the registry.
 */
export function ValidateExpandPaths(
  paths: string[],
  rootObject: string,
  isList: boolean
): void {
  for (const path of paths) {
    const segments = path.split('.');
    if (segments.some((s) => s.length === 0)) {
      throw InvalidExpand(path);
    }
    ValidateFrom(path, segments, rootObject, isList, 0);
  }
}

/**
 * Follows what is left of a path from an object. Where a field holds one of
 * several objects, the rest of the path has to fit one of them.
 */
function ValidateFrom(
  path: string,
  segments: string[],
  cursor: string,
  cursorIsList: boolean,
  levels: number
): void {
  if (segments.length === 0) return;
  if (levels >= MAX_EXPAND_DEPTH) {
    throw InvalidExpand(
      path,
      `Expand paths cannot exceed ${MAX_EXPAND_DEPTH} levels`
    );
  }

  if (cursorIsList) {
    if (segments[0] !== 'data') {
      throw InvalidExpand(
        path,
        `Expand paths on a list must start with 'data'`
      );
    }
    ValidateFrom(path, segments.slice(1), cursor, false, levels + 1);
    return;
  }

  const leading = LeadingField(cursor, segments);
  if (!leading) {
    throw InvalidExpand(
      path,
      `'${segments[0]}' is not an expandable field of '${cursor}'`
    );
  }
  const { field, rest } = leading;
  const targets = [field.targetObject].flat();
  const failures = targets.flatMap((target) => {
    try {
      ValidateFrom(path, rest, target, Boolean(field.embeddedList), levels + 1);
      return [];
    } catch (error) {
      return [error];
    }
  });
  if (failures.length === targets.length) {
    throw failures[0];
  }
}

function InvalidExpand(path: string, detail?: string): AppError {
  const message = detail
    ? `${detail} (path: '${path}')`
    : `Invalid expand path: '${path}'`;
  return AppError.From(ERRORS.INVALID_REQUEST, message);
}

type AnyObject = Record<string, unknown>;

/**
 * Resolve `expand` paths on a fetched response (single object or list) and
 * return the hydrated result. No-op when no paths are present.
 */
export async function ApplyExpand<T>(
  result: T,
  paths: string[],
  platformAccount: string
): Promise<T> {
  if (paths.length === 0) return result;

  const root = result as unknown as AnyObject;
  const rootObject = root?.object as string | undefined;
  if (!rootObject) return result;

  const isList = rootObject === 'list';
  const innerObject = isList ? FirstListObject(root) : rootObject;
  if (!innerObject) return result;

  ValidateExpandPaths(paths, innerObject, isList);

  const ctx: ExpandContext = { platformAccount, cache: new Map() };

  if (isList) {
    const data = (root.data as AnyObject[]) ?? [];
    await ExpandObjects(data, paths.map(StripDataPrefix), ctx);
  } else {
    await ExpandObjects([root], paths, ctx);
  }

  return result;
}

function FirstListObject(list: AnyObject): string | undefined {
  const data = list.data as AnyObject[] | undefined;
  return data?.[0]?.object as string | undefined;
}

function StripDataPrefix(path: string): string {
  return path.startsWith('data.') ? path.slice('data.'.length) : path;
}

/**
 * Core engine. Mutates the given items in place, hydrating registered fields
 * and recursing into nested paths. Uses a per-request cache to dedupe loads
 * across items and paths.
 */
async function ExpandObjects(
  items: AnyObject[],
  paths: string[],
  ctx: ExpandContext
): Promise<void> {
  if (items.length === 0 || paths.length === 0) return;

  const sampleObject = items[0].object as string | undefined;
  if (!sampleObject) return;

  const groups = new Map<string, string[]>();
  for (const path of paths) {
    const segments = path.split('.');
    const leading =
      segments[0] === 'data'
        ? { name: 'data', rest: segments.slice(1) }
        : LeadingField(sampleObject, segments);
    if (!leading) continue;
    const { name: head, rest } = leading;
    const list = groups.get(head) ?? [];
    if (rest.length > 0) list.push(rest.join('.'));
    groups.set(head, list);
  }

  for (const [head, tails] of groups) {
    if (head === 'data') {
      const nested: AnyObject[] = [];
      for (const item of items) {
        const data = item.data;
        if (Array.isArray(data)) nested.push(...(data as AnyObject[]));
      }
      await ExpandObjects(nested, tails, ctx);
      continue;
    }

    const field = GetExpansion(sampleObject, head);
    if (!field) continue;

    if (field.embeddedList) {
      const nested: AnyObject[] = [];
      for (const item of items) {
        const value = GetByPath(item, field.sourcePath);
        if (value && typeof value === 'object') {
          nested.push(value as AnyObject);
        }
      }
      if (tails.length > 0 && nested.length > 0) {
        await ExpandObjects(nested, tails, ctx);
      }
      continue;
    }

    const idToParents = new Map<string, FieldHolder[]>();
    // What a response already holds in full, as an item of a subscription
    // holds its price: the rest of a path is followed from it.
    const included: AnyObject[] = [];
    for (const item of items) {
      for (const holder of HoldersOf(item, field.sourcePath)) {
        const value = holder.object[holder.key];
        if (value && typeof value === 'object') {
          if (tails.length > 0) included.push(value as AnyObject);
          continue;
        }
        const id = field.idPath ? GetByPath(item, field.idPath) : value;
        if (typeof id !== 'string') continue;
        idToParents.set(id, [...(idToParents.get(id) ?? []), holder]);
      }
    }

    const missingIds: string[] = [];
    for (const id of idToParents.keys()) {
      if (!ctx.cache.has(CacheKey(field.targetObject, id))) {
        missingIds.push(id);
      }
    }
    if (missingIds.length > 0) {
      const loaded = await field.BatchLoad(missingIds, ctx);
      for (const [id, obj] of loaded) {
        ctx.cache.set(CacheKey(field.targetObject, id), obj);
      }
    }

    const nextItems: AnyObject[] = [...included];
    for (const [id, parents] of idToParents) {
      const loaded = ctx.cache.get(CacheKey(field.targetObject, id));
      // What the account that asks may not read, or what is gone, stays an ID.
      if (!loaded) continue;
      for (const parent of parents) {
        // Each parent gets a copy of its own. A path that leads back to an
        // object would otherwise put that object inside itself.
        const expanded: AnyObject = JSON.parse(JSON.stringify(loaded));
        parent.object[parent.key] = expanded;
        if (tails.length > 0) {
          nextItems.push(expanded);
        }
      }
    }

    // What a field expands into can be one of several objects, and each has
    // expandable fields of its own.
    const byObject = new Map<unknown, AnyObject[]>();
    for (const item of nextItems) {
      byObject.set(item.object, [...(byObject.get(item.object) ?? []), item]);
    }
    for (const group of byObject.values()) {
      await ExpandObjects(group, tails, ctx);
    }
  }
}

function GetByPath(obj: AnyObject, path: string): unknown {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (
      current === null ||
      current === undefined ||
      typeof current !== 'object'
    ) {
      return undefined;
    }
    current = (current as AnyObject)[part];
  }
  return current;
}

/** The object that has a field, and the name it has it by. */
interface FieldHolder {
  object: AnyObject;
  key: string;
}

/**
 * Where the field at a path is: in one object, or in each item of the arrays
 * the path leads through.
 */
function HoldersOf(item: AnyObject, path: string): FieldHolder[] {
  const parts = path.split('.');
  const key = parts.pop() as string;
  const objects = parts.reduce<unknown[]>(
    (held, part) =>
      held.flatMap((each) => (each as AnyObject | null)?.[part] ?? []),
    [item]
  );
  return objects
    .filter((each): each is AnyObject => typeof each === 'object')
    .map((object) => ({ object, key }));
}

function CacheKey(objectType: string | string[], id: string): string {
  return `${objectType}:${id}`;
}
