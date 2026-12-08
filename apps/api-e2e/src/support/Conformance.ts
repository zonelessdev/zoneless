import Stripe from 'stripe';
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
  return new Stripe(key, { maxNetworkRetries: 2, telemetry: false });
}
