import type { ApiOperation } from '../OpenApi';

export const LOGIN_LINK_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/accounts/{account}/login_links',
    tag: 'Login Links',
    summary: 'Create a login link',
    description:
      'Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.\n\nYou can only create login links for accounts that use the Express Dashboard and are connected to your platform.',
    response: { type: 'LoginLink' },
    notes: [
      {
        variant: 'warning',
        title: 'Important:',
        text: 'Login links are single-use and expire after 5 minutes. Always generate a new link when redirecting users to the dashboard.',
      },
    ],
    example: { path: { account: 'acct_z_1Nv0FGQ9RKHgCVdK' } },
  },
];
