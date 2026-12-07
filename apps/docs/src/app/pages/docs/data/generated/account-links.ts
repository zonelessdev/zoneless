// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const ACCOUNT_LINKS_SUBSECTION: DocSubSection = {
  id: 'account-links',
  title: 'Account Links',
  children: [
    { id: 'object', title: 'The Account Link object' },
    { id: 'create', title: 'Create an account link' },
  ],
};

export const ACCOUNT_LINKS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The Account Link object',
    description:
      'Account Links are the means by which a platform grants a connected account permission to access Zoneless-hosted applications, such as the onboarding flow.',
    stripeDocsUrl: 'https://docs.stripe.com/api/account_links',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/account_links',
        pageId: 'create',
        title: 'Create an account link',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'Account links are single-use URLs that expire after 1 hour. When the user visits the URL, they are taken through the Connect Onboarding flow to complete their account setup and connect their Solana wallet.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'After creating a connected account, create an account link and redirect the user to the <code>url</code> to guide them through onboarding. Once they complete onboarding or leave the flow, they will be redirected to your <code>return_url</code>.',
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
                  "String representing the object's type. Objects of the same type share the same value. Always <code>account_link</code>.",
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'expires_at',
                type: 'timestamp',
                description:
                  'The timestamp at which this account link will expire. Account links expire after 1 hour.',
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL for the account link. Redirect the connected account holder to this URL to take them through the onboarding flow.',
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE ACCOUNT LINK OBJECT',
            code: '{\n  "object": "account_link",\n  "created": 1704067200,\n  "expires_at": 1704070800,\n  "url": "https://dashboard.yourdomain.com/onboard?token=al_z_abc123..."\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create an account link',
    description:
      'Creates an AccountLink object that includes a single-use URL that the platform can redirect their user to in order to take them through the onboarding flow. Account links expire after 1 hour.',
    endpoints: [{ method: 'POST', path: '/v1/account_links' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Tip: ',
            text: 'Account links are single-use and expire after 1 hour. Always generate a new link when redirecting users to onboarding.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'account',
                type: 'string',
                description:
                  'The identifier of the account to create an account link for.',
                required: true,
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'refresh_url',
                type: 'string',
                description:
                  "The URL the user will be redirected to if the account link is expired, has been previously visited, or is otherwise invalid. It should generate a new account link with the same parameters and redirect the user to that link's URL.",
              },
              {
                name: 'return_url',
                type: 'string',
                description:
                  'The URL that the user will be redirected to upon leaving or completing the linked flow.',
              },
              {
                name: 'type',
                type: 'enum',
                description: 'The type of account link the user is requesting.',
                required: true,
                enumValues: [
                  {
                    value: 'account_onboarding',
                    description:
                      'Provides a form for inputting outstanding requirements. Send the user to the form in this mode to collect the information you need.',
                  },
                  {
                    value: 'account_update',
                    description:
                      'Displays the fields that are already populated on the account object, and allows your user to edit previously provided information.',
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns an <code>AccountLink</code> object if the call succeeds.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: { method: 'POST', path: '/v1/account_links' },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/account_links \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "refresh_url": "https://example.com/reauth",\n    "return_url": "https://example.com/return",\n    "type": "account_onboarding"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst accountLink = await zoneless.accountLinks.create({\n  account: 'acct_z_1Nv0FGQ9RKHgCVdK',\n  refresh_url: 'https://example.com/reauth',\n  return_url: 'https://example.com/return',\n  type: 'account_onboarding',\n});",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount_link = client.v1.account_links.create({\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "refresh_url": "https://example.com/reauth",\n  "return_url": "https://example.com/return",\n  "type": "account_onboarding",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$accountLink = $zoneless->accountLinks->create([\n  'account' => 'acct_z_1Nv0FGQ9RKHgCVdK',\n  'refresh_url' => 'https://example.com/reauth',\n  'return_url' => 'https://example.com/return',\n  'type' => 'account_onboarding',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "account_link",\n  "created": 1704067200,\n  "expires_at": 1704070800,\n  "url": "https://dashboard.yourdomain.com/onboard?token=al_z_abc123..."\n}',
          },
        ],
      },
    ],
  },
];
