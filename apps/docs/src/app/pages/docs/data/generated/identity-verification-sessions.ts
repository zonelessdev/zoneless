// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import { DocPage, DocSubSection } from '../types';

export const IDENTITY_VERIFICATION_SESSIONS_SUBSECTION: DocSubSection = {
  id: 'identity-verification-sessions',
  title: 'Identity Verification Sessions',
  children: [
    { id: 'object', title: 'The VerificationSession object' },
    { id: 'create', title: 'Create a VerificationSession' },
    { id: 'update', title: 'Update a VerificationSession' },
    { id: 'retrieve', title: 'Retrieve a VerificationSession' },
    { id: 'list', title: 'List VerificationSessions' },
    { id: 'cancel', title: 'Cancel a VerificationSession' },
    { id: 'redact', title: 'Redact a VerificationSession' },
  ],
};

export const IDENTITY_VERIFICATION_SESSIONS_PAGES: DocPage[] = [
  {
    id: 'object',
    title: 'The VerificationSession object',
    description:
      'A VerificationSession guides a connected account through an identity check and reports the result. It records the type of verification and the provider-hosted link the seller completes the check on.',
    stripeDocsUrl: 'https://docs.stripe.com/api/identity/verification_sessions',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions',
        pageId: 'create',
        title: 'Create a VerificationSession',
      },
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions/:session',
        pageId: 'update',
        title: 'Update a VerificationSession',
      },
      {
        method: 'GET',
        path: '/v1/identity/verification_sessions/:session',
        pageId: 'retrieve',
        title: 'Retrieve a VerificationSession',
      },
      {
        method: 'GET',
        path: '/v1/identity/verification_sessions',
        pageId: 'list',
        title: 'List VerificationSessions',
      },
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions/:session/cancel',
        pageId: 'cancel',
        title: 'Cancel a VerificationSession',
      },
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions/:session/redact',
        pageId: 'redact',
        title: 'Redact a VerificationSession',
      },
    ],
    events: [
      {
        name: 'identity.verification_session.created',
        type: 'event',
        description: 'Occurs whenever a verification session is created.',
      },
      {
        name: 'identity.verification_session.processing',
        type: 'event',
        description:
          'Occurs whenever a verification session transitions to <code>processing</code>, once the seller submits their documents or moves through the flow.',
      },
      {
        name: 'identity.verification_session.requires_input',
        type: 'event',
        description:
          'Occurs whenever a verification session transitions to <code>requires_input</code>, when the seller needs to provide more information or try again.',
      },
      {
        name: 'identity.verification_session.verified',
        type: 'event',
        description:
          'Occurs whenever a verification session transitions to <code>verified</code>, once the check passes.',
      },
      {
        name: 'identity.verification_session.canceled',
        type: 'event',
        description: 'Occurs whenever a verification session is canceled.',
      },
      {
        name: 'identity.verification_session.redacted',
        type: 'event',
        description: 'Occurs whenever a verification session is redacted.',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Key concept: ',
            text: 'A session moves between <code>requires_input</code>, <code>processing</code>, <code>verified</code> and <code>canceled</code>. Create one, redirect the seller to its <code>url</code>, then follow the result through the session webhook events rather than polling.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Zoneless runs the check through <a href="/identity-verification">the identity provider configured for your platform</a>. The session holds the provider session ID and a link the seller completes the check on, and reports the outcome back on <code>status</code>.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Attributes' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'id',
                type: 'string',
                description:
                  'Unique identifier for the object. Zoneless verification session IDs are prefixed with <code>vs_z_</code>.',
              },
              {
                name: 'object',
                type: 'string',
                description:
                  "String representing the object's type. Objects of the same type share the same value. Always <code>identity.verification_session</code>.",
              },
              {
                name: 'client_secret',
                type: 'string',
                description:
                  'A short-lived secret that lets your client open the verification flow without your secret key. Zoneless returns the provider session token, or <code>null</code> once the session is canceled or redacted.',
                nullable: true,
              },
              {
                name: 'created',
                type: 'timestamp',
                description:
                  'Time at which the object was created. Measured in seconds since the Unix epoch.',
              },
              {
                name: 'last_error',
                type: 'object',
                description:
                  'The most recent error that occurred during the verification.',
                nullable: true,
                children: [
                  {
                    name: 'code',
                    type: 'string',
                    description:
                      'A short machine-readable string giving the reason for the error.',
                    nullable: true,
                  },
                  {
                    name: 'reason',
                    type: 'string',
                    description:
                      'A human-readable message giving the reason for the error. These messages can be shown to the seller.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'last_verification_report',
                type: 'string',
                description:
                  'ID of the most recent verification report. Zoneless returns <code>null</code>: the outcome of the check is reported through <code>status</code> and the session webhook events.',
                nullable: true,
              },
              {
                name: 'livemode',
                type: 'boolean',
                description:
                  'Has the value <code>true</code> if the object exists in live mode or the value <code>false</code> if the object exists in test mode.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
              },
              {
                name: 'options',
                type: 'object',
                description: 'A set of options for the verification session.',
                nullable: true,
                children: [
                  {
                    name: 'document',
                    type: 'object',
                    description: 'Options for a document verification session.',
                    children: [
                      {
                        name: 'require_live_capture',
                        type: 'boolean',
                        description:
                          'Whether the seller must capture the document with a camera instead of uploading a file.',
                      },
                      {
                        name: 'require_matching_selfie',
                        type: 'boolean',
                        description:
                          'Whether the seller must take a selfie that matches the photo on the document.',
                      },
                      {
                        name: 'allowed_types',
                        type: 'array of enums',
                        description:
                          'The document types the seller may present. Defaults to all supported types.',
                        enumValues: ['driving_license', 'id_card', 'passport'],
                      },
                    ],
                  },
                ],
              },
              {
                name: 'platform_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The platform account that owns this session.',
              },
              {
                name: 'provided_details',
                type: 'object',
                description:
                  'Details about the seller that the provider already has, so the seller is not asked for them again.',
                nullable: true,
                children: [
                  {
                    name: 'email',
                    type: 'string',
                    description:
                      'Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.',
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description:
                      'Phone number the seller can be reached at. Must be 32 characters or fewer.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'provider',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The identity provider that fulfils this session.',
              },
              {
                name: 'provider_session_id',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The provider's own ID for this session. Use it to match a session against the provider's dashboard or webhook payloads.",
              },
              {
                name: 'redaction',
                type: 'object',
                description:
                  'Redaction status of the session. Zoneless sets <code>redacted</code> as soon as the request succeeds, and never reports a redaction in progress.',
                nullable: true,
                children: [
                  {
                    name: 'status',
                    type: 'enum',
                    description: 'Whether the session has been redacted.',
                    enumValues: [
                      'processing',
                      {
                        value: 'redacted',
                        description: 'The session has been redacted.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'related_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The connected account this session verifies.',
              },
              {
                name: 'related_person',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The person on the connected account this session verifies. Defaults to the account's individual.",
              },
              {
                name: 'status',
                type: 'enum',
                description:
                  'The status of the verification session. Zoneless never sets <code>requires_action</code>.',
                enumValues: [
                  {
                    value: 'requires_input',
                    description:
                      'The verification has not been completed. Either the seller has not yet finished the flow, or the provider asked for another attempt.',
                  },
                  {
                    value: 'processing',
                    description:
                      'The provider is reviewing the submitted documents or the seller is midway through the flow.',
                  },
                  {
                    value: 'verified',
                    description:
                      'The verification check passed and the seller is verified.',
                  },
                  {
                    value: 'canceled',
                    description:
                      'The session was canceled and can no longer be used.',
                  },
                  'requires_action',
                ],
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'The type of verification check. Defaults to <code>document</code>. The check the seller completes follows the workflow configured for your platform, which is the KYB workflow when the account is a business and a KYB workflow is set.',
                enumValues: [
                  {
                    value: 'document',
                    description:
                      'The seller presents a government-issued document such as a passport or driving license.',
                  },
                  {
                    value: 'id_number',
                    description: 'The seller is verified against an ID number.',
                  },
                  {
                    value: 'address',
                    description: 'The seller is verified against an address.',
                  },
                  {
                    value: 'verification_flow',
                    description:
                      'The checks are picked by the provider workflow.',
                  },
                ],
              },
              {
                name: 'url',
                type: 'string',
                description:
                  'The URL for the hosted verification flow. Redirect the seller to this URL to start the check. Zoneless returns <code>null</code> once the session is canceled or redacted.',
                nullable: true,
              },
            ],
            moreAttributes: [
              {
                name: 'client_reference_id',
                type: 'string',
                description:
                  'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
                nullable: true,
              },
            ],
          },
        ],
        right: [
          {
            type: 'object',
            title: 'THE VERIFICATIONSESSION OBJECT',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'create',
    title: 'Create a VerificationSession',
    description:
      'Creates a VerificationSession object. Send the seller to the returned <code>url</code> to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/create',
    endpoints: [{ method: 'POST', path: '/v1/identity/verification_sessions' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Provider credentials: ',
            text: 'Zoneless starts the check with the API key and workflow ID saved in your platform identity settings. Without them the request is rejected.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'Platforms create sessions for their connected accounts. A connected account can create a session for itself only, and must pass its own ID as <code>related_account</code>.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'client_reference_id',
                type: 'string',
                description:
                  'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'options',
                type: 'object',
                description: 'A set of options for the verification session.',
                children: [
                  {
                    name: 'document',
                    type: 'object',
                    description: 'Options for a document verification session.',
                    children: [
                      {
                        name: 'allowed_types',
                        type: 'array of enums',
                        description:
                          'The document types the seller may present. Defaults to all supported types.',
                        enumValues: ['driving_license', 'id_card', 'passport'],
                      },
                      {
                        name: 'require_live_capture',
                        type: 'boolean',
                        description:
                          'Whether the seller must capture the document with a camera instead of uploading a file.',
                      },
                      {
                        name: 'require_matching_selfie',
                        type: 'boolean',
                        description:
                          'Whether the seller must take a selfie that matches the photo on the document.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'provided_details',
                type: 'object',
                description:
                  'Details about the seller, so the provider does not ask for them again.',
                children: [
                  {
                    name: 'email',
                    type: 'string',
                    description:
                      'Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.',
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description:
                      'Phone number the seller can be reached at. Must be 32 characters or fewer.',
                    nullable: true,
                  },
                ],
              },
              {
                name: 'related_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> The connected account to verify. A platform can verify any account it owns; a connected account can only verify itself.',
                required: true,
              },
              {
                name: 'related_person',
                type: 'string',
                description:
                  "<strong>Zoneless extension:</strong> The person on the account to verify. Defaults to the account's individual.",
              },
              {
                name: 'return_url',
                type: 'string',
                description:
                  'The URL the seller is redirected to when they finish or leave the verification flow.',
              },
              {
                name: 'type',
                type: 'enum',
                description:
                  'The type of verification check. Defaults to <code>document</code>.',
                enumValues: [
                  'document',
                  'id_number',
                  'address',
                  'verification_flow',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns a <code>VerificationSession</code> object with the status the provider reports for the new session, typically <code>requires_input</code>. Raises <a href="/errors">an error</a> if the account is not owned by your platform or identity verification is not configured.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/identity/verification_sessions',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/identity/verification_sessions \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "type": "document",\n    "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "return_url": "https://example.com/identity/return"\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst verificationSession = await zoneless.identity.verificationSessions.create(\n  {\n    type: 'document',\n    related_account: 'acct_z_1Nv0FGQ9RKHgCVdK',\n    return_url: 'https://example.com/identity/return',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nverification_session = client.v1.identity.verification_sessions.create({\n  "type": "document",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "return_url": "https://example.com/identity/return",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$verificationSession = $zoneless->identity->verificationSessions->create([\n  'type' => 'document',\n  'related_account' => 'acct_z_1Nv0FGQ9RKHgCVdK',\n  'return_url' => 'https://example.com/identity/return',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'update',
    title: 'Update a VerificationSession',
    description:
      'Updates a VerificationSession object. Only sessions with the <code>requires_input</code> status can be updated. Metadata is merged into the values already on the session.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/update',
    endpoints: [
      { method: 'POST', path: '/v1/identity/verification_sessions/:session' },
    ],
    sections: [
      {
        left: [
          {
            type: 'paragraph',
            text: 'The session <code>type</code> cannot be changed once it is created, and a request with no parameters is rejected.',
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
              {
                name: 'metadata',
                type: 'object',
                description:
                  'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
                nullable: true,
                enumNote:
                  'To remove a key, give it an empty value. To remove every key, give <code>metadata</code> an empty value.',
              },
              {
                name: 'options',
                type: 'object',
                description:
                  'A set of updated options for the verification session.',
                children: [
                  {
                    name: 'document',
                    type: 'object',
                    description: 'Options for a document verification session.',
                    children: [
                      {
                        name: 'allowed_types',
                        type: 'array of enums',
                        description:
                          'The document types the seller may present. Defaults to all supported types.',
                        enumValues: ['driving_license', 'id_card', 'passport'],
                      },
                      {
                        name: 'require_live_capture',
                        type: 'boolean',
                        description:
                          'Whether the seller must capture the document with a camera instead of uploading a file.',
                      },
                      {
                        name: 'require_matching_selfie',
                        type: 'boolean',
                        description:
                          'Whether the seller must take a selfie that matches the photo on the document.',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'provided_details',
                type: 'object',
                description: 'Updated details about the seller.',
                children: [
                  {
                    name: 'email',
                    type: 'string',
                    description:
                      'Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.',
                    nullable: true,
                  },
                  {
                    name: 'phone',
                    type: 'string',
                    description:
                      'Phone number the seller can be reached at. Must be 32 characters or fewer.',
                    nullable: true,
                  },
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'Returns the updated <code>VerificationSession</code> object.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/identity/verification_sessions/:session',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/identity/verification_sessions/vs_z_7Kd2mQxT4Rb9LpVn \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "metadata": {\n      "order_id": "6735"\n    }\n  }\'',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst verificationSession = await zoneless.identity.verificationSessions.update(\n  'vs_z_7Kd2mQxT4Rb9LpVn',\n  {\n    metadata: {\n      order_id: '6735',\n    },\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nverification_session = client.v1.identity.verification_sessions.update(\n  "vs_z_7Kd2mQxT4Rb9LpVn",\n  {"metadata": {"order_id": "6735"}},\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$verificationSession = $zoneless->identity->verificationSessions->update(\n  'vs_z_7Kd2mQxT4Rb9LpVn',\n  ['metadata' => ['order_id' => '6735']]\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'retrieve',
    title: 'Retrieve a VerificationSession',
    description: 'Retrieves a VerificationSession object.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/retrieve',
    endpoints: [
      { method: 'GET', path: '/v1/identity/verification_sessions/:session' },
    ],
    sections: [
      {
        left: [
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
            text: 'Returns a <code>VerificationSession</code> object for a session your platform owns. Raises <a href="/errors">an error</a> if the session does not exist.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/identity/verification_sessions/:session',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl https://api.yourdomain.com/v1/identity/verification_sessions/vs_z_7Kd2mQxT4Rb9LpVn \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst verificationSession = await zoneless.identity.verificationSessions.retrieve(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nverification_session = client.v1.identity.verification_sessions.retrieve(\n  "vs_z_7Kd2mQxT4Rb9LpVn",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$verificationSession = $zoneless->identity->verificationSessions->retrieve(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'list',
    title: 'List VerificationSessions',
    description:
      'Returns a list of VerificationSessions your platform created. The sessions are returned sorted by creation date, with the most recent appearing first.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/list',
    endpoints: [{ method: 'GET', path: '/v1/identity/verification_sessions' }],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Platform only: ',
            text: 'Listing sessions requires your secret key. Connected accounts can create a session for themselves but cannot list sessions.',
            html: true,
          },
          { type: 'heading', level: 2, text: 'Parameters' },
          {
            type: 'attributes',
            attributes: [
              {
                name: 'client_reference_id',
                type: 'string',
                description:
                  'Only return sessions with this reference, which was set when the session was created.',
              },
              {
                name: 'created',
                type: 'integer | object',
                description:
                  'Only return sessions that were created during the given date interval.',
                children: [
                  {
                    name: 'gt',
                    type: 'integer',
                    description: 'Minimum value to filter by (exclusive).',
                  },
                  {
                    name: 'gte',
                    type: 'integer',
                    description: 'Minimum value to filter by (inclusive).',
                  },
                  {
                    name: 'lt',
                    type: 'integer',
                    description: 'Maximum value to filter by (exclusive).',
                  },
                  {
                    name: 'lte',
                    type: 'integer',
                    description: 'Maximum value to filter by (inclusive).',
                  },
                ],
              },
              {
                name: 'ending_before',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>ending_before</code> is an object ID that defines your place in the list. If a list request returns 100 objects starting with <code>obj_bar</code>, pass <code>ending_before=obj_bar</code> to fetch the previous page.',
              },
              {
                name: 'expand',
                type: 'array of strings',
                description:
                  'Specifies which fields in the response should be expanded.',
              },
              {
                name: 'limit',
                type: 'integer',
                description:
                  'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
              },
              {
                name: 'related_account',
                type: 'string',
                description:
                  '<strong>Zoneless extension:</strong> Only return sessions that verify this connected account.',
              },
              {
                name: 'starting_after',
                type: 'string',
                description:
                  'A cursor for use in pagination. <code>starting_after</code> is an object ID that defines your place in the list. If a list request returns 100 objects ending with <code>obj_foo</code>, pass <code>starting_after=obj_foo</code> to fetch the next page.',
              },
              {
                name: 'status',
                type: 'enum',
                description: 'Only return sessions with the given status.',
                enumValues: [
                  'requires_input',
                  'processing',
                  'verified',
                  'canceled',
                  'requires_action',
                ],
              },
            ],
            parameters: true,
          },
          { type: 'heading', level: 2, text: 'Returns' },
          {
            type: 'paragraph',
            text: 'A dictionary with a <code>data</code> property that contains an array of up to <code>limit</code> verification sessions, starting after session <code>starting_after</code>. Each entry in the array is a separate <code>VerificationSession</code> object. If no more sessions are available, the resulting array is empty.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'GET',
              path: '/v1/identity/verification_sessions',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl "https://api.yourdomain.com/v1/identity/verification_sessions?limit=3&status=verified" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst identityVerificationSessions = await zoneless.identity.verificationSessions.list(\n  {\n    limit: 3,\n    status: 'verified',\n  }\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nidentity_verification_sessions = client.v1.identity.verification_sessions.list({\n  "limit": 3,\n  "status": "verified",\n})',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$identityVerificationSessions = $zoneless->identity->verificationSessions->all([\n  'limit' => 3,\n  'status' => 'verified',\n]);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "object": "list",\n  "url": "/v1/identity/verification_sessions",\n  "has_more": false,\n  "data": [\n    {\n      "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n      "object": "identity.verification_session",\n      "client_reference_id": null,\n      "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n      "created": 1784572800,\n      "last_error": null,\n      "last_verification_report": null,\n      "livemode": false,\n      "metadata": {},\n      "options": null,\n      "provided_details": null,\n      "redaction": null,\n      "status": "requires_input",\n      "type": "document",\n      "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n      "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n      "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n      "platform_account": "acct_z_Platform123abc",\n      "provider": "didit",\n      "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n    }\n  ]\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'Cancel a VerificationSession',
    description:
      'Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already <code>canceled</code> or <code>verified</code> cannot be canceled.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/cancel',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions/:session/cancel',
      },
    ],
    sections: [
      {
        left: [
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
            text: 'Returns the <code>VerificationSession</code> object with <code>status</code> set to <code>canceled</code>. The <code>url</code> and <code>client_secret</code> are cleared, and the person on the account goes back to unverified so a new session can be created.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/identity/verification_sessions/:session/cancel',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/identity/verification_sessions/vs_z_7Kd2mQxT4Rb9LpVn/cancel \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst verificationSession = await zoneless.identity.verificationSessions.cancel(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nverification_session = client.v1.identity.verification_sessions.cancel(\n  "vs_z_7Kd2mQxT4Rb9LpVn",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$verificationSession = $zoneless->identity->verificationSessions->cancel(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'redact',
    title: 'Redact a VerificationSession',
    description:
      'Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.',
    stripeDocsUrl:
      'https://docs.stripe.com/api/identity/verification_sessions/redact',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/identity/verification_sessions/:session/redact',
      },
    ],
    sections: [
      {
        left: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Redaction is irreversible: ',
            text: 'The session cannot be used again once it is redacted. Redact sessions when you no longer need the check, for example after your retention period ends.',
            html: true,
          },
          {
            type: 'paragraph',
            text: 'The session is marked <code>redacted</code> as soon as the request succeeds, rather than reporting a redaction in progress.',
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
            text: 'Returns the redacted <code>VerificationSession</code> object with empty <code>metadata</code>, a <code>null</code> <code>url</code>, <code>client_secret</code> and <code>provided_details</code>, and <code>redaction.status</code> set to <code>redacted</code>.',
            html: true,
          },
        ],
        right: [
          {
            type: 'code',
            endpoint: {
              method: 'POST',
              path: '/v1/identity/verification_sessions/:session/redact',
            },
            tabs: [
              {
                id: 'curl',
                label: 'cURL',
                code: 'curl -X POST https://api.yourdomain.com/v1/identity/verification_sessions/vs_z_7Kd2mQxT4Rb9LpVn/redact \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
              },
              {
                id: 'node',
                label: 'Node.js',
                code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst verificationSession = await zoneless.identity.verificationSessions.redact(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
              {
                id: 'python',
                label: 'Python',
                code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nverification_session = client.v1.identity.verification_sessions.redact(\n  "vs_z_7Kd2mQxT4Rb9LpVn",\n)',
              },
              {
                id: 'php',
                label: 'PHP',
                code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$verificationSession = $zoneless->identity->verificationSessions->redact(\n  'vs_z_7Kd2mQxT4Rb9LpVn'\n);",
              },
            ],
          },
          {
            type: 'object',
            title: 'RESPONSE',
            code: '{\n  "id": "vs_z_7Kd2mQxT4Rb9LpVn",\n  "object": "identity.verification_session",\n  "client_reference_id": null,\n  "client_secret": "vs_z_7Kd2mQxT4Rb9LpVn_token_5fJ2qL",\n  "created": 1784572800,\n  "last_error": null,\n  "last_verification_report": null,\n  "livemode": false,\n  "metadata": {},\n  "options": null,\n  "provided_details": null,\n  "redaction": null,\n  "status": "requires_input",\n  "type": "document",\n  "url": "https://verify.didit.me/session/9f2c7a1d4e6b",\n  "related_account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "related_person": "person_z_1Nv0FGQ9RKHgCVdK",\n  "platform_account": "acct_z_Platform123abc",\n  "provider": "didit",\n  "provider_session_id": "3f8a1c92-7b64-4d0e-9a51-2c7e5b8d1046"\n}',
          },
        ],
      },
    ],
  },
];
