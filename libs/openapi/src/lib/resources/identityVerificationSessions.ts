import type { IdentityVerificationSession } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: IdentityVerificationSession = {
  id: 'vs_z_7Kd2mQxT4Rb9LpVn',
  object: 'identity.verification_session',
  client_reference_id: null,
  client_secret: 'vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL',
  created: 1784572800,
  last_error: null,
  last_verification_report: null,
  livemode: false,
  metadata: {},
  options: null,
  provided_details: null,
  redaction: null,
  status: 'requires_input',
  type: 'document',
  url: 'https://verify.didit.me/session/9f2c7a1d4e6b',
  related_account: 'acct_z_1Nv0FGQ9RKHgCVdK',
  related_person: 'person_z_1Nv0FGQ9RKHgCVdK',
  platform_account: 'acct_z_Platform123abc',
  provider: 'didit',
  provider_session_id: '3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046',
};

export const VERIFICATION_SESSION_ID = EXAMPLE.id;

export const IDENTITY_VERIFICATION_SESSION_RESOURCE: ApiResource = {
  tag: 'Identity Verification Sessions',
  name: 'VerificationSession',
  type: 'IdentityVerificationSession',
  description:
    'A VerificationSession guides a connected account through an identity check and reports the result. It records the type of verification and the provider-hosted link the seller completes the check on.\n\nZoneless runs the check through [the identity provider configured for your platform](https://docs.zoneless.com/identity-verification). The session holds the provider session ID and a link the seller completes the check on, and reports the outcome back on `status`.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'A session moves between `requires_input`, `processing`, `verified` and `canceled`. Create one, redirect the seller to its `url`, then follow the result through the session webhook events rather than polling.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/identity/verification_sessions',
};
