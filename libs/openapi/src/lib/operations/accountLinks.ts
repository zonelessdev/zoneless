import { CreateAccountLinkSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

export const ACCOUNT_LINK_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/account_links',
    tag: 'Account Links',
    summary: 'Create an account link',
    description:
      'Creates an AccountLink object that includes a single-use URL that the platform can redirect their user to in order to take them through the onboarding flow. Account links expire after 1 hour.',
    body: CreateAccountLinkSchema,
    response: { type: 'AccountLink' },
  },
];
