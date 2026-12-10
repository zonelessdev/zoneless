import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

/**
 * Schemas for Identity VerificationSessions.
 * @see https://docs.stripe.com/api/identity/verification_sessions
 */

const VerificationSessionTypeEnum = z.enum([
  'document',
  'id_number',
  'address',
  'verification_flow',
]);

const ProvidedDetailsSchema = z
  .object({
    email: z
      .string()
      .email()
      .nullable()
      .describe(
        'Email address the seller can be reached at. The provider emails the seller here when the flow needs attention.'
      ),
    phone: z
      .string()
      .max(32)
      .nullable()
      .describe(
        'Phone number the seller can be reached at. Must be 32 characters or fewer.'
      ),
  })
  .partial();

const DocumentOptionsSchema = z
  .object({
    require_live_capture: z
      .boolean()
      .describe(
        'Whether the seller must capture the document with a camera instead of uploading a file.'
      ),
    require_matching_selfie: z
      .boolean()
      .describe(
        'Whether the seller must take a selfie that matches the photo on the document.'
      ),
    allowed_types: z
      .array(z.enum(['driving_license', 'id_card', 'passport']))
      .describe(
        'The document types the seller may present. Defaults to all supported types.'
      ),
  })
  .partial();

const OptionsSchema = z
  .object({
    document: DocumentOptionsSchema.describe(
      'Options for a document verification session.'
    ),
  })
  .partial();

/**
 * Create a VerificationSession.
 * @see https://docs.stripe.com/api/identity/verification_sessions/create
 */
export const CreateIdentityVerificationSessionSchema = z.object({
  type: VerificationSessionTypeEnum.default('document').describe(
    'The type of verification check. Defaults to `document`.'
  ),
  related_account: z.string().min(1, 'related_account is required').meta({
    description:
      'The connected account to verify. A platform can verify any account it owns; a connected account can only verify itself.',
    'x-zoneless-extension': true,
  }),
  related_person: z.string().min(1).optional().meta({
    description:
      "The person on the account to verify. Defaults to the account's individual.",
    'x-zoneless-extension': true,
  }),
  client_reference_id: z
    .string()
    .max(5000)
    .optional()
    .describe(
      'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.'
    ),
  metadata: MetadataSchema,
  options: OptionsSchema.optional().describe(
    'A set of options for the verification session.'
  ),
  provided_details: ProvidedDetailsSchema.optional().describe(
    'Details about the seller, so the provider does not ask for them again.'
  ),
  return_url: z
    .string()
    .url()
    .refine(IsHttpUrl, HTTP_URL_MESSAGE)
    .optional()
    .describe(
      'The URL the seller is redirected to when they finish or leave the verification flow.'
    ),
  ...ExpandableSchema.shape,
});

export type CreateIdentityVerificationSessionInput = z.infer<
  typeof CreateIdentityVerificationSessionSchema
>;

/**
 * Update a VerificationSession (metadata / provided_details only while requires_input).
 * @see https://docs.stripe.com/api/identity/verification_sessions/update
 */
export const UpdateIdentityVerificationSessionSchema = z
  .object({
    metadata: MetadataSchema,
    provided_details: ProvidedDetailsSchema.describe(
      'Updated details about the seller.'
    ),
    options: OptionsSchema.describe(
      'A set of updated options for the verification session.'
    ),
  })
  .merge(ExpandableSchema)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdateIdentityVerificationSessionInput = z.infer<
  typeof UpdateIdentityVerificationSessionSchema
>;

export const ListIdentityVerificationSessionsSchema = z
  .object({
    ...PaginationFields,
    client_reference_id: z
      .string()
      .describe(
        'Only return sessions with this reference, which was set when the session was created.'
      ),
    related_account: z.string().meta({
      description: 'Only return sessions that verify this connected account.',
      'x-zoneless-extension': true,
    }),
    status: z
      .enum([
        'requires_input',
        'processing',
        'verified',
        'canceled',
        'requires_action',
      ])
      .describe('Only return sessions with the given status.'),
    created: CreatedFilterSchema.describe(
      'Only return sessions that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema)
  .partial();

export type ListIdentityVerificationSessionsInput = z.infer<
  typeof ListIdentityVerificationSessionsSchema
>;
