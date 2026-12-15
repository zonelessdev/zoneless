import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

/**
 * Schema for creating a refund. It is strict, so that a parameter that says
 * where the money comes from, and that nothing acts on, is refused and not
 * passed over.
 */
export const CreateRefundSchema = z
  .object({
    amount: z
      .number()
      .int('Amount must be an integer (cents)')
      .positive('Amount must be positive')
      .optional()
      .describe(
        'A positive integer in cents representing how much of the payment to refund. It cannot be more than what is left to refund. Defaults to all that is left.'
      ),
    charge: z.string().min(1).optional().meta({
      description: 'The ID of the charge to refund.',
      'x-zoneless-required': 'Required unless `payment_intent` is provided',
    }),
    payment_intent: z.string().min(1).optional().meta({
      description: 'The ID of the PaymentIntent to refund.',
      'x-zoneless-required': 'Required unless `charge` is provided',
    }),
    reason: z
      .enum(['duplicate', 'fraudulent', 'requested_by_customer'])
      .optional()
      .meta({
        description: 'Why you refund the payment.',
        'x-enumDescriptions': {
          duplicate: 'The customer was charged twice.',
          fraudulent: 'The payment was fraudulent.',
          requested_by_customer: 'The customer asked for the refund.',
        },
      }),
    metadata: MetadataSchema,
    ...ExpandableSchema.shape,
  })
  .strict();

export type CreateRefundInput = z.infer<typeof CreateRefundSchema>;

/**
 * Schema for creating a refund of the charge in the path.
 */
export const CreateChargeRefundSchema = CreateRefundSchema.omit({
  charge: true,
  payment_intent: true,
});

/**
 * Schema for updating a refund. Only its metadata can be changed.
 */
export const UpdateRefundSchema = z.object({
  metadata: MetadataSchema,
  ...ExpandableSchema.shape,
});

export type UpdateRefundInput = z.infer<typeof UpdateRefundSchema>;

/**
 * Schema for listing refunds.
 */
export const ListRefundsSchema = z.object({
  ...PaginationFields,
  charge: z
    .string()
    .optional()
    .describe('Only return refunds of the charge with this ID.'),
  payment_intent: z
    .string()
    .optional()
    .describe('Only return refunds of the PaymentIntent with this ID.'),
  status: z
    .enum(['canceled', 'failed', 'pending', 'requires_action', 'succeeded'])
    .optional()
    .meta({
      description: 'Only return refunds that have the given status.',
      'x-zoneless-extension': true,
    }),
  created: CreatedFilterSchema.optional().describe(
    'Only return refunds that were created during the given date interval.'
  ),
  ...ExpandableSchema.shape,
});

export type ListRefundsInput = z.infer<typeof ListRefundsSchema>;

/**
 * Schema for listing the refunds of the charge in the path.
 */
export const ListChargeRefundsSchema = ListRefundsSchema.pick({
  ending_before: true,
  limit: true,
  starting_after: true,
  expand: true,
});

const RefundIdsSchema = z
  .array(z.string().min(1, 'Refund ID cannot be empty'))
  .min(1, 'At least one refund ID is required')
  .max(10, 'Maximum 10 refunds per batch transaction')
  .refine((ids) => new Set(ids).size === ids.length, {
    message: 'A refund can be named once in a batch',
  });

/**
 * Schema for building the transaction of a batch of refunds.
 */
export const BuildRefundsBatchSchema = z.object({
  refunds: RefundIdsSchema.describe(
    'The IDs of the refunds to send in one transaction, each with the status `requires_action`. Maximum 10 refunds per batch.'
  ),
});

export type BuildRefundsBatchInput = z.infer<typeof BuildRefundsBatchSchema>;

/**
 * Schema for broadcasting the signed transaction of a batch of refunds.
 */
export const BroadcastRefundsBatchSchema = z.object({
  signed_transaction: z
    .string()
    .min(1, 'Signed transaction is required')
    .describe(
      "The signed Solana transaction as a base64-encoded string. Sign the unsigned transaction from the build endpoint with your platform's wallet."
    ),
  refunds: RefundIdsSchema.describe(
    'The IDs of the refunds the transaction sends. Must match the refunds used in the build request.'
  ),
});

export type BroadcastRefundsBatchInput = z.infer<
  typeof BroadcastRefundsBatchSchema
>;
