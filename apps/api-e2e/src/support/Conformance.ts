import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import Stripe from 'stripe';
import { ConformanceRequest } from '@zoneless/openapi';
import { CreatePlatform } from './Api';
import { StripeClient } from './StripeClient';

/** True when the conformance tests run against Stripe and not the API under test. */
export const AGAINST_STRIPE = process.env.CONFORMANCE_TARGET === 'stripe';

/** The currency a price is in on the side the tests run against. */
export const CURRENCY = AGAINST_STRIPE ? 'usd' : 'usdc';

/**
 * Stripe's own client for the side a conformance test runs against: a new
 * platform on the API under test, or Stripe's test mode. A test that passes
 * against both shows the API behaving as Stripe does. A live key is refused,
 * so a test can never touch real money.
 */
export async function ConformanceClient(name: string): Promise<Stripe> {
  if (!AGAINST_STRIPE) {
    const platform = await CreatePlatform(name);
    return StripeClient(platform.apiKey);
  }

  const key = process.env.STRIPE_TEST_KEY ?? '';
  if (!/^(sk|rk)_test_/.test(key)) {
    throw new Error(
      'Set STRIPE_TEST_KEY to a test-mode key of Stripe. A live key is refused.'
    );
  }
  return new Stripe(key, {
    maxNetworkRetries: 2,
    telemetry: false,
    httpClient: Stripe.createFetchHttpClient(LoggedFetch),
  });
}

const CONFORMANCE_ROOT = join(__dirname, '../conformance');

/** Where a run against Stripe writes the requests its tests made, a line each. */
export const REQUEST_LOG = join(
  __dirname,
  '../../../../dist/conformance/requests.jsonl'
);

/**
 * Sends a request to Stripe and notes which test made it, to which endpoint
 * and with which parameters: what the page on Stripe parity counts as
 * checked. Nothing of what was sent or returned is kept but those names.
 */
const LoggedFetch: typeof fetch = async (input, init) => {
  const url = new URL(String(input));
  const sent = new URLSearchParams(
    typeof init?.body === 'string' ? init.body : ''
  );
  const request = ConformanceRequest(init?.method ?? 'GET', url.pathname, [
    ...url.searchParams.keys(),
    ...sent.keys(),
  ]);
  mkdirSync(dirname(REQUEST_LOG), { recursive: true });
  appendFileSync(
    REQUEST_LOG,
    `${JSON.stringify({
      test: relative(CONFORMANCE_ROOT, expect.getState().testPath ?? ''),
      ...request,
    })}\n`
  );
  return fetch(input, init);
};

/**
 * A test of something the API does not do yet. Against Stripe it has to
 * pass, which shows the test is right. Against the API it has to fail: when
 * it passes, the gap is closed, and the test becomes an ordinary one.
 */
export function Gap(name: string, test: jest.ProvidesCallback): void {
  if (AGAINST_STRIPE) {
    it(name, test);
  } else {
    it.failing(`${name} (a known gap)`, test);
  }
}
