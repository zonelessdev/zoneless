import Stripe from 'stripe';
import { API_URL } from './Config';

/** Stripe's own Node client, pointed at the API under test. */
export function StripeClient(apiKey: string): Stripe {
  const { hostname, port, protocol } = new URL(API_URL);
  return new Stripe(apiKey, {
    host: hostname,
    port,
    protocol: protocol === 'https:' ? 'https' : 'http',
    maxNetworkRetries: 0,
    telemetry: false,
  });
}
