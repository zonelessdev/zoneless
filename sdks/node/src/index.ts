import { Services } from './generated/Services';
import { HttpClient } from './HttpClient';
import { LoginLinks } from './resources/LoginLinks';
import { Webhooks } from './resources/Webhooks';

export interface ZonelessConfig {
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
}

/**
 * Zoneless SDK client for interacting with the Zoneless API.
 *
 * @example
 * ```typescript
 * import { Zoneless } from '@zoneless/node';
 *
 * const zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.yourdomain.com');
 *
 * // Create an account
 * const account = await zoneless.accounts.create({
 *   country: 'US',
 *   email: 'jenny.rosen@example.com',
 *   controller: {
 *     fees: { payer: 'application' },
 *     losses: { payments: 'application' },
 *     zoneless_dashboard: { type: 'express' },
 *   },
 * });
 * ```
 */
export class Zoneless extends Services {
  /** @deprecated Use `accounts.createLoginLink`. */
  readonly loginLinks: LoginLinks;

  /** Webhooks utility for signature verification */
  readonly webhooks: Webhooks;

  /**
   * Creates a new Zoneless SDK instance.
   *
   * @param apiKey - Your Zoneless API secret key
   * @param baseUrl - The base URL of your Zoneless API instance
   * @param config - Optional configuration options
   */
  constructor(apiKey: string, baseUrl: string, config: ZonelessConfig = {}) {
    if (!apiKey) {
      throw new Error('Zoneless API key is required');
    }
    if (!baseUrl) {
      throw new Error('Zoneless API base URL is required');
    }

    const client = new HttpClient({ apiKey, baseUrl, timeout: config.timeout });
    super(client);
    this.loginLinks = new LoginLinks(client);
    this.webhooks = new Webhooks();
  }
}

// Default export for convenient usage: import Zoneless from '@zoneless/node'
export default Zoneless;

// Named exports
export { ZonelessApiError } from './HttpClient';
export type { RequestExtraOptions } from './HttpClient';
export type { ApiListPromise, AutoPagingHandler } from './ListPromise';
export { WebhookSignatureVerificationError } from './resources/Webhooks';
export * from '@zoneless/shared-types';
