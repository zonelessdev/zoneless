import {
  CreateIdentityVerificationSessionSchema,
  ListIdentityVerificationSessionsSchema,
  UpdateIdentityVerificationSessionSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Identity Verification Sessions';

export const IDENTITY_VERIFICATION_SESSION_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/identity/verification_sessions',
    tag: TAG,
    summary: 'Create a VerificationSession',
    description:
      'Creates a VerificationSession object. Send the seller to the returned `url` to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.',
    body: CreateIdentityVerificationSessionSchema,
    response: { type: 'IdentityVerificationSession' },
    status: 201,
  },
  {
    method: 'get',
    path: '/v1/identity/verification_sessions',
    tag: TAG,
    summary: 'List VerificationSessions',
    description:
      'Returns a list of VerificationSessions your platform created. The sessions are returned sorted by creation date, with the most recent appearing first.',
    query: ListIdentityVerificationSessionsSchema,
    response: { list: 'IdentityVerificationSession' },
  },
  {
    method: 'get',
    path: '/v1/identity/verification_sessions/{session}',
    tag: TAG,
    summary: 'Retrieve a VerificationSession',
    description: 'Retrieves a VerificationSession object.',
    response: { type: 'IdentityVerificationSession' },
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}',
    tag: TAG,
    summary: 'Update a VerificationSession',
    description:
      'Updates a VerificationSession object. Only sessions with the `requires_input` status can be updated. Metadata is merged into the values already on the session.',
    body: UpdateIdentityVerificationSessionSchema,
    response: { type: 'IdentityVerificationSession' },
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}/cancel',
    tag: TAG,
    summary: 'Cancel a VerificationSession',
    description:
      'Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already `canceled` or `verified` cannot be canceled.',
    response: { type: 'IdentityVerificationSession' },
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}/redact',
    tag: TAG,
    summary: 'Redact a VerificationSession',
    description:
      'Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.',
    response: { type: 'IdentityVerificationSession' },
  },
];
