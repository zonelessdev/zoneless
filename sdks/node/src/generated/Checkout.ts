// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { HttpClient } from '../HttpClient';
import { CheckoutSessions } from './CheckoutSessions';

export class Checkout {
  readonly sessions: CheckoutSessions;

  constructor(client: HttpClient) {
    this.sessions = new CheckoutSessions(client);
  }
}
