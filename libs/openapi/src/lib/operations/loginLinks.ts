import type { ApiOperation } from '../OpenApi';

export const LOGIN_LINK_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/accounts/{account}/login_links',
    tag: 'Login Links',
    summary: 'Create a login link',
    description:
      'Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.',
    response: { type: 'LoginLink' },
  },
];
