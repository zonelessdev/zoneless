import { Request } from 'express';

/** What a request authenticates with. */
export interface Credential {
  type: 'api_key' | 'session';
  token: string;
}

const BEARER = /^Bearer\s+/i;

/** Every API key starts with this: `sk_live_z_` or `sk_test_z_`. The token of a session never does. */
const API_KEY_PREFIX = 'sk_';

/**
 * Reads the credential of a request. An API key is sent in `x-api-key`, or as
 * a bearer token in `Authorization`, the way Stripe's clients send theirs. A
 * dashboard session sends its token as a bearer token too, and the two are
 * told apart by how an API key starts.
 */
export function ReadCredential(req: Request): Credential | null {
  const header = req.headers['x-api-key'] || req.headers['authorization'];
  if (!header || typeof header !== 'string') {
    return null;
  }
  if (!BEARER.test(header)) {
    return { type: 'api_key', token: header };
  }
  const token = header.replace(BEARER, '').trim();
  return {
    type: token.startsWith(API_KEY_PREFIX) ? 'api_key' : 'session',
    token,
  };
}
