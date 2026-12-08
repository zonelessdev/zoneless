import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { OpenApiDocument } from '../src/lib/OpenApi';

// The spec of both versions of Stripe's API. The one in `openapi/` is v1 only.
const STRIPE_SPEC_URL =
  'https://raw.githubusercontent.com/stripe/openapi/master/latest/openapi.spec3.json';

export const CACHE_DIR = join(__dirname, '../../../dist/openapi');
const stripeSpecPath = join(CACHE_DIR, 'stripe-openapi.spec3.json');

/** Stripe's spec, downloaded once and then read from `dist/openapi`. */
export async function LoadStripeSpec(
  refresh: boolean
): Promise<OpenApiDocument> {
  mkdirSync(dirname(stripeSpecPath), { recursive: true });
  if (refresh || !existsSync(stripeSpecPath)) {
    const response = await fetch(STRIPE_SPEC_URL);
    if (!response.ok) {
      throw new Error(`Could not download Stripe's spec: ${response.status}`);
    }
    writeFileSync(stripeSpecPath, await response.text());
  }
  return JSON.parse(readFileSync(stripeSpecPath, 'utf8'));
}
