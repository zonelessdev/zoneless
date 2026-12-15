import type { Request } from 'express';
import type { AppError } from './AppError';

/** The name of a parameter as a form writes it: `shipping[address][line1]`. */
export function ParameterName(path: PropertyKey[]): string {
  const [first, ...rest] = path.map(String);
  return first + rest.map((part) => `[${part}]`).join('');
}

/** Where a value is in the parameters of a request. Metadata is the caller's own, and names no object. */
function PathOf(parameters: unknown, value: string): string[] | null {
  if (!parameters || typeof parameters !== 'object') return null;
  for (const [key, held] of Object.entries(parameters)) {
    if (key === 'metadata') continue;
    if (held === value) return [key];
    const inner = PathOf(held, value);
    if (inner) return [key, ...inner];
  }
  return null;
}

/**
 * The parameter of a request that named the object an error says is missing.
 * An object the request did not name itself, such as the customer of an
 * invoice it did name, has none.
 */
export function MissingParameter(
  req: Request,
  { missing }: AppError
): string | undefined {
  if (!missing) return undefined;
  const { id, pathParam } = missing;
  // The router has cleared `req.params` by the time an error is answered.
  if (req.path.split('/').includes(encodeURIComponent(id))) {
    return pathParam;
  }
  const path = PathOf(req.body, id) ?? PathOf(req.query, id);
  return path ? ParameterName(path) : undefined;
}
