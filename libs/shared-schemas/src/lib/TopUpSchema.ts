import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

const DESCRIPTION_DESCRIPTION =
  'An arbitrary string attached to the object. Often useful for displaying to users.';

/**
 * Schema for creating a TopUp via the API.
 * Matches Stripe's POST /v1/topups endpoint.
 * @see https://docs.stripe.com/api/topups/create
 */
export const CreateTopUpSchema = z.object({
  amount: z
    .number()
    .int()
    .positive()
    .describe(
      'A positive integer representing how much to transfer in the smallest currency unit. For USDC this is cents (100 = 1 USDC).'
    ),
  currency: z
    .string()
    .min(3)
    .max(4)
    .transform((val) => val.toLowerCase())
    .describe('Currency code, in lowercase. Use `usdc`.'),
  description: z
    .string()
    .max(500)
    .nullable()
    .optional()
    .describe(DESCRIPTION_DESCRIPTION),
  metadata: MetadataSchema,
  source: z
    .string()
    .optional()
    .describe('The ID of a source to transfer funds from.'),
  statement_descriptor: z
    .string()
    .max(15)
    .regex(/^[\x20-\x7E]*$/, 'Must contain only ASCII characters')
    .optional()
    .describe(
      'Extra information about a top-up. Limited to 15 ASCII characters.\n\nThis field is retained for API compatibility but is not displayed on blockchain transactions.'
    ),
  transfer_group: z
    .string()
    .max(255)
    .optional()
    .describe('A string that identifies this top-up as part of a group.'),
  ...ExpandableSchema.shape,
});

export type CreateTopUpInput = z.infer<typeof CreateTopUpSchema>;

/**
 * Schema for updating a TopUp.
 * Only description and metadata are editable by design (matches Stripe).
 * @see https://docs.stripe.com/api/topups/update
 */
export const UpdateTopUpSchema = z.object({
  description: z
    .string()
    .max(500)
    .nullable()
    .optional()
    .describe(DESCRIPTION_DESCRIPTION),
  metadata: MetadataSchema,
  ...ExpandableSchema.shape,
});

export type UpdateTopUpInput = z.infer<typeof UpdateTopUpSchema>;

/**
 * Schema for list query parameters.
 * Matches Stripe's GET /v1/topups endpoint.
 * @see https://docs.stripe.com/api/topups/list
 */
export const ListTopUpsQuerySchema = z.object({
  /** Number of results to return (1-100, default: 10) */
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().int().min(1).max(100))
    .optional(),
  /** Cursor for forward pagination */
  starting_after: z.string().optional(),
  /** Cursor for backward pagination */
  ending_before: z.string().optional(),
  /** Filter by status */
  status: z
    .enum(['canceled', 'failed', 'pending', 'reversed', 'succeeded'])
    .optional(),
});

export type ListTopUpsQuery = z.infer<typeof ListTopUpsQuerySchema>;

/**
 * Schema for listing top-ups.
 * @see https://docs.zoneless.com/topups/list
 */
export const ListTopUpsSchema = z.object({
  ...PaginationFields,
  status: z
    .enum(['canceled', 'failed', 'pending', 'reversed', 'succeeded'])
    .optional()
    .meta({
      description: 'Only return top-ups that have the given status.',
      'x-zoneless-extension-values': ['reversed'],
    }),
  amount: CreatedFilterSchema.optional().describe(
    'Only return top-ups whose `amount` falls in the given range.'
  ),
  created: CreatedFilterSchema.optional().describe(
    'Only return top-ups that were created during the given date interval.'
  ),
  ...ExpandableSchema.shape,
});

export type ListTopUpsInput = z.infer<typeof ListTopUpsSchema>;
