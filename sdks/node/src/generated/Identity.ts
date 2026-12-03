// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { HttpClient } from '../HttpClient';
import { IdentityVerificationSessions } from './IdentityVerificationSessions';

export class Identity {
  readonly verificationSessions: IdentityVerificationSessions;

  constructor(client: HttpClient) {
    this.verificationSessions = new IdentityVerificationSessions(client);
  }
}
