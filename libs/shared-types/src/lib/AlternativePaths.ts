/**
 * A path Stripe serves a resource at, besides the path the API uses for it.
 * A request to `path`, or to anything below it, is answered as the same
 * request to `servedBy`.
 */
export interface AlternativePath {
  path: string;
  servedBy: string;
}

export const ALTERNATIVE_PATHS: AlternativePath[] = [
  {
    path: '/v1/accounts/{account}/people',
    servedBy: '/v1/accounts/{account}/persons',
  },
  { path: '/v1/balance/history', servedBy: '/v1/balance_transactions' },
];
