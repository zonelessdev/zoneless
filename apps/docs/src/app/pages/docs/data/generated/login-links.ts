// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const LOGIN_LINKS_SUBSECTION: DocSubSection = {
  id: 'login-links',
  title: 'Login Links',
  children: [
    { id: 'object', title: 'The Login Link object' },
    { id: 'create', title: 'Create a login link' },
  ],
};

export const LOGIN_LINKS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Login Link object',
    description:
      'Login Links are single-use URLs that take an Express account directly to the login page for their Zoneless dashboard. A Login Link differs from an Account Link in that it takes the user directly to their Express dashboard rather than through an onboarding flow.',
    stripeDocsUrl: 'https://docs.stripe.com/api/account/login_link',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/accounts/:account/login_links',
        pageId: 'create',
        title: 'Create a login link',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Login links are for returning users who have already completed onboarding. For new accounts that need to complete onboarding, use <a href="/account-links/object">Account Links</a> instead.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'You can only create login links for Express accounts that are connected to your platform. The connected account must have already completed onboarding and have access to the Express Dashboard.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value. Always <code>login_link</code>.",
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL for the login link. Redirect the connected account holder to this URL to take them directly to the Express Dashboard.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE LOGIN LINK OBJECT',
            code: '{\n  "object": "login_link",\n  "created": 1704067200,\n  "url": "https://dashboard.yourdomain.com/login?token=ll_z_abc123..."\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a login link',
    description:
      'Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.',
    endpoints: [{ method: 'POST', path: '/v1/accounts/:account/login_links' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Important: ',
            text: 'Login links are single-use and expire after 5 minutes. Always generate a new link when redirecting users to the dashboard.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'You can only create login links for accounts that use the Express Dashboard and are connected to your platform.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>LoginLink</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/accounts/:account/login_links',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/accounts/acct_z_1Nv0FGQ9RKHgCVdK/login_links \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst loginLink = await zoneless.accounts.createLoginLink(\n  'acct_z_1Nv0FGQ9RKHgCVdK'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nlogin_link = client.v1.accounts.login_links.create("acct_z_1Nv0FGQ9RKHgCVdK")',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$loginLink = $zoneless->accounts->createLoginLink('acct_z_1Nv0FGQ9RKHgCVdK');",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "login_link",\n  "created": 1704067200,\n  "url": "https://dashboard.yourdomain.com/login?token=ll_z_abc123..."\n}',
          },
        ],
      },
    ],
  },
];
