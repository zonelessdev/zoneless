import { z } from 'zod';
import { PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

/**
 * Schema for address object (nested in Person).
 * All fields are optional, but can be null when provided.
 * Deeper postal/name sanity checks run in IdentityLite (requirements), not Zod.
 */
export const PersonAddressSchema = z.object({
  line1: z
    .string()
    .max(200)
    .nullable()
    .optional()
    .describe(
      'Address line 1, such as the street, PO Box, or company name. Maximum 200 characters.'
    ),
  line2: z
    .string()
    .max(200)
    .nullable()
    .optional()
    .describe(
      'Address line 2, such as the apartment, suite, unit, or building. Maximum 200 characters.'
    ),
  city: z
    .string()
    .max(100)
    .nullable()
    .optional()
    .describe(
      'City, district, suburb, town, or village. Maximum 100 characters.'
    ),
  state: z
    .string()
    .max(100)
    .nullable()
    .optional()
    .describe('State, county, province, or region (ISO 3166-2).'),
  postal_code: z
    .string()
    .max(20)
    .nullable()
    .optional()
    .describe('ZIP or postal code.'),
  country: z
    .string()
    .length(2, 'Country must be a 2-character ISO 3166-1 alpha-2 code')
    .nullable()
    .optional()
    .describe('Two-letter country code (ISO 3166-1 alpha-2).'),
});

/**
 * Schema for date of birth object.
 * All fields required when dob is provided, but can be null.
 * Age range is enforced by IdentityLite (requirements), not Zod.
 */
export const PersonDobSchema = z.object({
  day: z
    .number()
    .int()
    .min(1)
    .max(31)
    .nullable()
    .describe('The day of birth, between 1 and 31.'),
  month: z
    .number()
    .int()
    .min(1)
    .max(12)
    .nullable()
    .describe('The month of birth, between 1 and 12.'),
  year: z
    .number()
    .int()
    .min(1900)
    .max(new Date().getFullYear())
    .nullable()
    .describe('The four-digit year of birth.'),
});

/** Phone may be null; E.164 normalization happens in IdentityLite. */
export const PersonPhoneSchema = z.string().max(30).nullable();

/**
 * Schema for relationship object describing the person's relationship to the account.
 */
const RelationshipSchema = z.object({
  authorizer: z
    .boolean()
    .nullable()
    .optional()
    .describe(
      "Whether the person is the authorizer of the account's representative."
    ),
  director: z
    .boolean()
    .nullable()
    .optional()
    .describe(
      "Whether the person is a director of the account's legal entity."
    ),
  executive: z
    .boolean()
    .nullable()
    .optional()
    .describe(
      'Whether the person has significant responsibility to control, manage, or direct the organization.'
    ),
  legal_guardian: z
    .boolean()
    .nullable()
    .optional()
    .describe(
      "Whether the person is the legal guardian of the account's representative."
    ),
  owner: z
    .boolean()
    .nullable()
    .optional()
    .describe("Whether the person is an owner of the account's legal entity."),
  percent_ownership: z
    .number()
    .min(0)
    .max(100)
    .nullable()
    .optional()
    .describe("The percent owned by the person of the account's legal entity."),
  representative: z
    .boolean()
    .nullable()
    .optional()
    .describe(
      'Whether the person is authorized as the primary representative of the account. There can only be one representative at any given time.'
    ),
  title: z
    .string()
    .max(100)
    .nullable()
    .optional()
    .describe(
      "The person's title, for example CEO or Support Engineer. Maximum 100 characters."
    ),
});

/**
 * Schema for verification document object.
 */
const VerificationDocumentSchema = z.object({
  back: z
    .string()
    .max(500)
    .optional()
    .describe(
      'The back of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.'
    ),
  front: z
    .string()
    .max(500)
    .optional()
    .describe(
      'The front of an ID returned by a file upload with a `purpose` value of `identity_document`. Maximum 500 characters.'
    ),
});

/**
 * Schema for verification object.
 */
const VerificationSchema = z.object({
  additional_document: VerificationDocumentSchema.optional().describe(
    'A document showing address, either a passport, local ID card, or utility bill.'
  ),
  document: VerificationDocumentSchema.optional().describe(
    'An identifying document, either a passport or local ID card.'
  ),
});

/** Parameters accepted when both creating and updating a person. */
const PersonWritableFields = {
  address: PersonAddressSchema.optional().describe("The person's address."),
  dob: PersonDobSchema.nullable()
    .optional()
    .describe("The person's date of birth."),
  email: z
    .string()
    .email('Email must be valid')
    .max(800)
    .nullable()
    .optional()
    .describe("The person's email address. Maximum 800 characters."),
  first_name: z
    .string()
    .max(100)
    .nullable()
    .optional()
    .describe("The person's first name. Maximum 100 characters."),
  last_name: z
    .string()
    .max(100)
    .nullable()
    .optional()
    .describe("The person's last name. Maximum 100 characters."),
  phone: PersonPhoneSchema.optional().describe("The person's phone number."),
  relationship: RelationshipSchema.optional().describe(
    "The relationship that this person has with the account's legal entity."
  ),
  ssn_last_4: z
    .string()
    .length(4)
    .optional()
    .describe(
      "The last four digits of the person's Social Security number (U.S. only). The value is not stored; only a flag indicating it was provided is set."
    ),
  id_number: z
    .string()
    .optional()
    .describe(
      "The person's ID number, as appropriate for their country, such as a social security number in the U.S. The value is not stored; only a flag indicating it was provided is set."
    ),
  metadata: MetadataSchema,
  verification: VerificationSchema.optional().describe(
    "The person's verification documents."
  ),
};

/**
 * Schema for creating a person.
 * Follows Stripe API: POST /v1/accounts/:id/persons
 *
 * All fields are optional - Stripe allows creating a minimal person
 * and updating it later.
 */
export const CreatePersonSchema = z
  .object(PersonWritableFields)
  .merge(ExpandableSchema)
  .strict();

export type CreatePersonInput = z.infer<typeof CreatePersonSchema>;

/**
 * Schema for updating a person.
 * Follows Stripe API: POST /v1/accounts/:id/persons/:personId
 *
 * All fields are optional - only provided fields will be updated.
 * Protected fields (id, object, account, created) are not included.
 */
export const UpdatePersonSchema = z
  .object(PersonWritableFields)
  .merge(ExpandableSchema)
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdatePersonInput = z.infer<typeof UpdatePersonSchema>;

/**
 * Schema for listing persons with filters.
 * Follows Stripe API: GET /v1/accounts/:id/persons
 */
export const ListPersonsQuerySchema = z.object({
  limit: z.coerce.number().min(1).max(100).default(10).optional(),
  starting_after: z.string().optional(),
  ending_before: z.string().optional(),
  // Relationship filters
  'relationship[authorizer]': z.coerce.boolean().optional(),
  'relationship[director]': z.coerce.boolean().optional(),
  'relationship[executive]': z.coerce.boolean().optional(),
  'relationship[legal_guardian]': z.coerce.boolean().optional(),
  'relationship[owner]': z.coerce.boolean().optional(),
  'relationship[representative]': z.coerce.boolean().optional(),
});

export type ListPersonsQuery = z.infer<typeof ListPersonsQuerySchema>;

// ─────────────────────────────────────────────────────────────────────────────
// List Persons Schema (SDK-specific, not from API)
// ─────────────────────────────────────────────────────────────────────────────

export const ListPersonsSchema = z
  .object({
    ...PaginationFields,
    relationship: z
      .object({
        authorizer: z
          .boolean()
          .describe(
            "Only return people who are authorizers of the account's representative."
          ),
        director: z
          .boolean()
          .describe(
            "Only return people who are directors of the account's company."
          ),
        executive: z
          .boolean()
          .describe(
            "Only return people who are executives of the account's company."
          ),
        legal_guardian: z
          .boolean()
          .describe(
            "Only return people who are legal guardians of the account's representative."
          ),
        owner: z
          .boolean()
          .describe(
            "Only return people who are owners of the account's company."
          ),
        representative: z
          .boolean()
          .describe(
            "Only return the person who is the representative of the account's company."
          ),
      })
      .partial()
      .describe(
        "Filters on the list of people returned based on the person's relationship to the account's company."
      ),
  })
  .merge(ExpandableSchema)
  .partial();

export type ListPersonsInput = z.infer<typeof ListPersonsSchema>;

/**
 * Helper type for relationship filters extracted from query params.
 */
export interface RelationshipFilters {
  authorizer?: boolean;
  director?: boolean;
  executive?: boolean;
  legal_guardian?: boolean;
  owner?: boolean;
  representative?: boolean;
}

/**
 * Parse relationship filters from query parameters.
 *
 * @param query - The query parameters object
 * @returns Relationship filters object
 */
export function ParseRelationshipFilters(
  query: Record<string, unknown>
): RelationshipFilters {
  const filters: RelationshipFilters = {};

  if (query['relationship[authorizer]'] !== undefined) {
    filters.authorizer = query['relationship[authorizer]'] === 'true';
  }
  if (query['relationship[director]'] !== undefined) {
    filters.director = query['relationship[director]'] === 'true';
  }
  if (query['relationship[executive]'] !== undefined) {
    filters.executive = query['relationship[executive]'] === 'true';
  }
  if (query['relationship[legal_guardian]'] !== undefined) {
    filters.legal_guardian = query['relationship[legal_guardian]'] === 'true';
  }
  if (query['relationship[owner]'] !== undefined) {
    filters.owner = query['relationship[owner]'] === 'true';
  }
  if (query['relationship[representative]'] !== undefined) {
    filters.representative = query['relationship[representative]'] === 'true';
  }

  return filters;
}
