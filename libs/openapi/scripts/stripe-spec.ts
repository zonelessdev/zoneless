import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { OpenApiDocument } from '../src/lib/OpenApi';

/**
 * The commit of github.com/stripe/openapi the committed page on Stripe parity
 * is compared with, so that the page does not change with the day it was
 * generated. To compare with a later one, change it and run
 * `npx nx run docs:generate-parity`.
 */
const STRIPE_SPEC_COMMIT = '0f6d4dfafe157c10df393ce8a27d00b186ab3955';

// The spec of both versions of Stripe's API. The one in `openapi/` is v1 only.
const StripeSpecUrl = (ref: string) =>
  `https://raw.githubusercontent.com/stripe/openapi/${ref}/latest/openapi.spec3.json`;

export const CACHE_DIR = join(__dirname, '../../../dist/openapi');

/**
 * Stripe's spec as it was at `STRIPE_SPEC_COMMIT`, downloaded once and then
 * read from `dist/openapi`. With `latest`, Stripe's spec as it is now,
 * downloaded each time.
 */
export async function LoadStripeSpec(
  latest: boolean
): Promise<OpenApiDocument> {
  const ref = latest ? 'master' : STRIPE_SPEC_COMMIT;
  const path = join(CACHE_DIR, `stripe-openapi.${ref}.spec3.json`);
  mkdirSync(CACHE_DIR, { recursive: true });
  if (latest || !existsSync(path)) {
    const response = await fetch(StripeSpecUrl(ref));
    if (!response.ok) {
      throw new Error(`Could not download Stripe's spec: ${response.status}`);
    }
    writeFileSync(path, await response.text());
  }
  return JSON.parse(readFileSync(path, 'utf8'));
}
