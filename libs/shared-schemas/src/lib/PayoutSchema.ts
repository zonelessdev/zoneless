import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

/**
 * Schema for creating a payout.
 * Amount is required, destination is optional (uses default wallet if not specified).
 * Matches Stripe's POST /v1/payouts parameters.
 *
 * @see https://docs.stripe.com/api/payouts/create
 */
export const CreatePayoutSchema = z.object({
  amount: z
    .number()
    .int('Amount must be an integer (cents)')
    .positive('Amount must be positive')
    .describe('A positive integer in cents representing how much to payout.'),
  currency: z
    .string()
    .default('usdc')
    .describe(
      'Currency code, in lowercase. Defaults to `usdc`.\n\n**Difference from Stripe:** Zoneless uses `usdc` for USDC stablecoin payouts.'
    ),
  destination: z
    .string()
    .min(1, 'Destination wallet ID is required')
    .optional()
    .describe(
      "The ID of an external wallet to send the payout to. If not provided, the account's default external wallet is used.\n\n**Difference from Stripe:** Stripe uses bank account or card IDs. Zoneless uses external wallet IDs (`wa_z_` prefix)."
    ),
  description: z
    .string()
    .nullable()
    .optional()
    .describe(
      'An arbitrary string attached to the object. Often useful for displaying to users.'
    ),
  method: z
    .enum(['standard', 'instant'])
    .default('instant')
    .optional()
    .meta({
      description:
        'The method used to send this payout. Defaults to `instant`.',
      'x-enumDescriptions': {
        standard: 'Standard transfer timing.',
        instant: 'Immediate transfer to the destination wallet.',
      },
    }),
  metadata: MetadataSchema,
  statement_descriptor: z
    .string()
    .max(22, 'Statement descriptor must be 22 characters or less')
    .optional()
    .describe(
      'A string for internal reference, up to 22 characters. It is stored for record-keeping but does not appear on blockchain transactions.'
    ),
  ...ExpandableSchema.shape,
});

export type CreatePayoutInput = z.infer<typeof CreatePayoutSchema>;

/**
 * Schema for updating a payout.
 * Only metadata can be updated after creation (matching Stripe's API).
 *
 * @see https://docs.stripe.com/api/payouts/update
 */
export const UpdatePayoutSchema = z
  .object({
    metadata: MetadataSchema,
  })
  .merge(ExpandableSchema)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdatePayoutInput = z.infer<typeof UpdatePayoutSchema>;

/**
 * Schema for listing payouts.
 * @see https://docs.stripe.com/api/payouts/list
 */
export const ListPayoutsSchema = z.object({
  ...PaginationFields,
  destination: z
    .string()
    .optional()
    .describe(
      'The ID of an external wallet. Only return payouts sent to this wallet.'
    ),
  status: z
    .enum(['pending', 'in_transit', 'paid', 'failed', 'canceled'])
    .optional()
    .describe('Only return payouts that have the given status.'),
  arrival_date: CreatedFilterSchema.optional().describe(
    'Only return payouts that arrived during the given date interval.'
  ),
  created: CreatedFilterSchema.optional().describe(
    'Only return payouts that were created during the given date interval.'
  ),
  ...ExpandableSchema.shape,
});

export type ListPayoutsInput = z.infer<typeof ListPayoutsSchema>;

const PayoutIdsSchema = z
  .array(z.string().min(1, 'Payout ID cannot be empty'))
  .min(1, 'At least one payout ID is required')
  .max(10, 'Maximum 10 payouts per batch transaction')
  .refine((ids) => new Set(ids).size === ids.length, {
    message: 'A payout can be named once in a batch',
  });

/**
 * Schema for building a batch payout transaction.
 * Takes an array of pending payout IDs and returns an unsigned transaction.
 */
export const BuildPayoutsBatchSchema = z.object({
  payouts: PayoutIdsSchema.describe(
    'The IDs of the pending payouts to include in the batch transaction. Maximum 10 payouts per batch.'
  ),
});

export type BuildPayoutsBatchInput = z.infer<typeof BuildPayoutsBatchSchema>;

/**
 * Schema for broadcasting a signed batch payout transaction.
 * Takes the signed transaction and the payout IDs it contains.
 * Optionally accepts blockhash info from the build step to avoid a redundant RPC call.
 */
export const BroadcastPayoutsBatchSchema = z.object({
  signed_transaction: z
    .string()
    .min(1, 'Signed transaction is required')
    .describe(
      "The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint using your platform's Solana wallet."
    ),
  payouts: PayoutIdsSchema.describe(
    'The IDs of the payouts included in the transaction. Must match the payouts used in the build request.'
  ),
  blockhash: z
    .string()
    .optional()
    .describe(
      'The blockhash used when building the transaction. Pass the `blockhash` value returned by the build endpoint to avoid a redundant lookup.'
    ),
  last_valid_block_height: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'The last valid block height for the transaction. Pass the `last_valid_block_height` value returned by the build endpoint.'
    ),
});

export type BroadcastPayoutsBatchInput = z.infer<
  typeof BroadcastPayoutsBatchSchema
>;
