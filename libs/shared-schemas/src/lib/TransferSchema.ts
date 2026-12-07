import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

const DESCRIPTION_DESCRIPTION =
  'An arbitrary string attached to the object. Often useful for displaying to users.';

/**
 * Schema for creating a transfer.
 * @see https://docs.stripe.com/api/transfers/create
 */
export const CreateTransferSchema = z.object({
  amount: z
    .number()
    .int('Amount must be an integer (cents)')
    .positive('Amount must be positive')
    .describe('A positive integer in cents representing how much to transfer.'),
  currency: z
    .string()
    .min(1, 'Currency is required')
    .toLowerCase()
    .describe('Currency code, in lowercase. Use `usdc`.'),
  destination: z
    .string()
    .min(1, 'Destination account is required')
    .describe(
      'The ID of a connected account. The destination account must belong to your platform.'
    ),
  description: z
    .string()
    .nullable()
    .optional()
    .describe(DESCRIPTION_DESCRIPTION),
  metadata: MetadataSchema,
  source_transaction: z
    .string()
    .optional()
    .describe(
      'Transfers funds from a charge before they are added to your available balance. A pending balance transfers immediately, but the funds do not become available until the original charge becomes available.'
    ),
  source_type: z
    .enum(['bank_account', 'card', 'fpx', 'wallet'])
    .optional()
    .meta({
      description:
        "The source balance to use for this transfer. Defaults to `wallet`, the platform's USDC wallet balance.\n\n**Difference from Stripe:** Stripe supports `card`, `bank_account`, and `fpx`. Zoneless only uses `wallet`. The other values are accepted for migration compatibility but should not be used.",
      'x-zoneless-extension-values': ['wallet'],
    }),
  transfer_group: z
    .string()
    .optional()
    .describe(
      'A string that identifies this transaction as part of a group. Useful for tracking transfers related to the same order.'
    ),
  ...ExpandableSchema.shape,
});

export type CreateTransferInput = z.infer<typeof CreateTransferSchema>;

/**
 * Schema for updating a transfer.
 * Only description and metadata can be updated.
 * @see https://docs.stripe.com/api/transfers/update
 */
export const UpdateTransferSchema = z.object({
  description: z
    .string()
    .nullable()
    .optional()
    .describe(DESCRIPTION_DESCRIPTION),
  metadata: MetadataSchema,
  ...ExpandableSchema.shape,
});

export type UpdateTransferInput = z.infer<typeof UpdateTransferSchema>;

/**
 * Schema for listing transfers.
 * @see https://docs.stripe.com/api/transfers/list
 */
export const ListTransfersSchema = z.object({
  ...PaginationFields,
  destination: z
    .string()
    .optional()
    .describe(
      'Only return transfers for the destination specified by this account ID.'
    ),
  transfer_group: z
    .string()
    .optional()
    .describe('Only return transfers with the specified transfer group.'),
  created: CreatedFilterSchema.optional().describe(
    'Only return transfers that were created during the given date interval.'
  ),
  ...ExpandableSchema.shape,
});

export type ListTransfersInput = z.infer<typeof ListTransfersSchema>;
