import { Request, Response, NextFunction } from 'express';
import { ALTERNATIVE_PATHS } from '@zoneless/shared-types';

const PLACEHOLDER = /\{\w+\}/g;

/** The routes are mounted below `/v1`, so a request's URL starts after it. */
function Mounted(path: string): string {
  return path.replace(/^\/v1/, '');
}

/**
 * Each alternative path as a pattern that matches the start of a URL, and
 * what that start is in the path the API serves.
 */
const REWRITES = ALTERNATIVE_PATHS.map(({ path, servedBy }) => {
  let placeholders = 0;
  const start = Mounted(path).replace(PLACEHOLDER, '([^/?]+)');
  return {
    pattern: new RegExp(`^${start}(?=[/?]|$)`),
    servedBy: Mounted(servedBy).replace(PLACEHOLDER, () => {
      placeholders += 1;
      return `$${placeholders}`;
    }),
  };
});

/** The URL a request to an alternative path is answered at. */
export function ServedUrl(url: string): string {
  const rewrite = REWRITES.find(({ pattern }) => pattern.test(url));
  return rewrite ? url.replace(rewrite.pattern, rewrite.servedBy) : url;
}

/**
 * Stripe serves some resources at two paths, such as the people of an
 * account at `/persons` and at `/people`. The API has routes for one of each
 * pair, and this answers a request to the other with them.
 */
export function ServeAlternativePaths(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  req.url = ServedUrl(req.url);
  next();
}
