import {
  CreateIdentityVerificationSessionSchema,
  ListIdentityVerificationSessionsSchema,
  UpdateIdentityVerificationSessionSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { VERIFICATION_SESSION_ID } from '../resources/identityVerificationSessions';

const TAG = 'Identity Verification Sessions';
const EXAMPLE_PATH = { session: VERIFICATION_SESSION_ID };
const ERRORS_URL = 'https://docs.zoneless.com/errors';

export const IDENTITY_VERIFICATION_SESSION_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/identity/verification_sessions',
    tag: TAG,
    summary: 'Create a VerificationSession',
    description:
      'Creates a VerificationSession object. Send the seller to the returned `url` to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.\n\nPlatforms create sessions for their connected accounts. A connected account can create a session for itself only, and must pass its own ID as `related_account`.',
    body: CreateIdentityVerificationSessionSchema,
    response: { type: 'IdentityVerificationSession' },
    status: 201,
    notes: [
      {
        variant: 'warning',
        title: 'Provider credentials:',
        text: 'Zoneless starts the check with the API key and workflow ID saved in your platform identity settings. Without them the request is rejected.',
      },
    ],
    example: {
      params: {
        type: 'document',
        related_account: 'acct_z_1Nv0FGQ9RKHgCVdK',
        return_url: 'https://example.com/identity/return',
      },
    },
    returns: `Returns a \`VerificationSession\` object with the status the provider reports for the new session, typically \`requires_input\`. Raises [an error](${ERRORS_URL}) if the account is not owned by your platform or identity verification is not configured.`,
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/create',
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
    notes: [
      {
        variant: 'info',
        title: 'Platform only:',
        text: 'Listing sessions requires your secret key. Connected accounts can create a session for themselves but cannot list sessions.',
      },
    ],
    example: { params: { limit: 3, status: 'verified' } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` verification sessions, starting after session `starting_after`. Each entry in the array is a separate `VerificationSession` object. If no more sessions are available, the resulting array is empty.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/list',
  },
  {
    method: 'get',
    path: '/v1/identity/verification_sessions/{session}',
    tag: TAG,
    summary: 'Retrieve a VerificationSession',
    description: 'Retrieves a VerificationSession object.',
    response: { type: 'IdentityVerificationSession' },
    example: { path: EXAMPLE_PATH },
    returns: `Returns a \`VerificationSession\` object for a session your platform owns. Raises [an error](${ERRORS_URL}) if the session does not exist.`,
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/retrieve',
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}',
    tag: TAG,
    summary: 'Update a VerificationSession',
    description:
      'Updates a VerificationSession object. Only sessions with the `requires_input` status can be updated. Metadata is merged into the values already on the session.\n\nThe session `type` cannot be changed once it is created, and a request with no parameters is rejected.',
    body: UpdateIdentityVerificationSessionSchema,
    response: { type: 'IdentityVerificationSession' },
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '6735' } },
    },
    returns: 'Returns the updated `VerificationSession` object.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/update',
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}/cancel',
    tag: TAG,
    summary: 'Cancel a VerificationSession',
    description:
      'Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already `canceled` or `verified` cannot be canceled.',
    response: { type: 'IdentityVerificationSession' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns the `VerificationSession` object with `status` set to `canceled`. The `url` and `client_secret` are cleared, and the person on the account goes back to unverified so a new session can be created.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/cancel',
  },
  {
    method: 'post',
    path: '/v1/identity/verification_sessions/{session}/redact',
    tag: TAG,
    summary: 'Redact a VerificationSession',
    description:
      'Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.\n\nThe session is marked `redacted` as soon as the request succeeds, rather than reporting a redaction in progress.',
    response: { type: 'IdentityVerificationSession' },
    notes: [
      {
        variant: 'warning',
        title: 'Redaction is irreversible:',
        text: 'The session cannot be used again once it is redacted. Redact sessions when you no longer need the check, for example after your retention period ends.',
      },
    ],
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns the redacted `VerificationSession` object with empty `metadata`, a `null` `url`, `client_secret` and `provided_details`, and `redaction.status` set to `redacted`.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/redact',
  },
];
