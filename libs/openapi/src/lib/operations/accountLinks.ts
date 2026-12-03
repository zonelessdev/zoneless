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
    notes: [
      {
        variant: 'info',
        title: 'Tip:',
        text: 'Account links are single-use and expire after 1 hour. Always generate a new link when redirecting users to onboarding.',
      },
    ],
    example: {
      params: {
        account: 'acct_z_1Nv0FGQ9RKHgCVdK',
        refresh_url: 'https://example.com/reauth',
        return_url: 'https://example.com/return',
        type: 'account_onboarding',
      },
    },
  },
];
