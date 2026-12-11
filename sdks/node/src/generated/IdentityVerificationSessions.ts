// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { IdentityVerificationSession } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreateIdentityVerificationSessionInput,
  ExpandableInput,
  ListIdentityVerificationSessionsInput,
  UpdateIdentityVerificationSessionInput,
} from './Inputs';

export class IdentityVerificationSessions extends BaseResource {
  /**
   * Creates a VerificationSession object. Send the seller to the returned `url` to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/create
   */
  create(
    params: CreateIdentityVerificationSessionInput,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession> {
    return this.Send<IdentityVerificationSession>(
      'POST',
      `/identity/verification_sessions`,
      params,
      options
    );
  }

  /**
   * Returns a list of VerificationSessions your platform created. The sessions are returned sorted by creation date, with the most recent appearing first.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/list
   */
  list(
    options?: RequestExtraOptions
  ): ApiListPromise<IdentityVerificationSession>;
  list(
    params?: ListIdentityVerificationSessionsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<IdentityVerificationSession>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<IdentityVerificationSession> {
    return this.SendList<IdentityVerificationSession>(
      `/identity/verification_sessions`,
      params,
      options
    );
  }

  /**
   * Retrieves a VerificationSession object.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/retrieve
   */
  retrieve(
    id: string,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession> {
    return this.Send<IdentityVerificationSession>(
      'GET',
      `/identity/verification_sessions/${id}`,
      params,
      options
    );
  }

  /**
   * Updates a VerificationSession object. Only sessions with the `requires_input` status can be updated. Metadata is merged into the values already on the session.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/update
   */
  update(
    id: string,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  update(
    id: string,
    params?: UpdateIdentityVerificationSessionInput,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession> {
    return this.Send<IdentityVerificationSession>(
      'POST',
      `/identity/verification_sessions/${id}`,
      params,
      options
    );
  }

  /**
   * Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already `canceled` or `verified` cannot be canceled.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/cancel
   */
  cancel(
    id: string,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  cancel(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession> {
    return this.Send<IdentityVerificationSession>(
      'POST',
      `/identity/verification_sessions/${id}/cancel`,
      params,
      options
    );
  }

  /**
   * Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.
   *
   * @see https://docs.zoneless.com/identity-verification-sessions/redact
   */
  redact(
    id: string,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  redact(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession>;
  redact(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<IdentityVerificationSession> {
    return this.Send<IdentityVerificationSession>(
      'POST',
      `/identity/verification_sessions/${id}/redact`,
      params,
      options
    );
  }
}
