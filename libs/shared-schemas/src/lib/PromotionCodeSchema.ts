import { z } from 'zod';
import { CODE_MESSAGE, CODE_PATTERN } from './CouponSchema';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { PriceCurrencySchema } from './PriceSchema';

/**
 * Schema for creating a promotion code.
 */
export const CreatePromotionCodeSchema = z
  .object({
    active: z
      .boolean()
      .optional()
      .describe('Whether the code can be used. Defaults to `true`.'),
    code: z
      .string()
      .max(500)
      .regex(CODE_PATTERN, CODE_MESSAGE)
      .optional()
      .describe(
        'The code a customer enters, in any case. No two active codes for the same customer can have the same text. One is generated if you give none.'
      ),
    customer: z
      .string()
      .optional()
      .describe(
        'The ID of the customer who can use the code. Every customer can if you give none.'
      ),
    expires_at: z
      .number()
      .int()
      .optional()
      .describe(
        'Time at which the code can no longer be used, as a Unix timestamp. It cannot be later than the `redeem_by` of the coupon, which it defaults to.'
      ),
    max_redemptions: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The number of times the code can be used, by all customers together. It cannot be more than the `max_redemptions` of the coupon.'
      ),
    metadata: MetadataSchema,
    promotion: z
      .object({
        coupon: z.string().optional().meta({
          description: 'The ID of the coupon the code is for.',
          'x-zoneless-required': 'Required if type is coupon',
        }),
        type: z.enum(['coupon']).describe('The type of promotion.'),
      })
      .describe('What the code gives to a customer who uses it.'),
    restrictions: z
      .object({
        first_time_transaction: z
          .boolean()
          .optional()
          .describe(
            'Whether the code is only for customers who have not paid before.'
          ),
        minimum_amount: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            'The least an order can come to before the discount, in the smallest currency unit.'
          ),
        minimum_amount_currency: PriceCurrencySchema.optional().meta({
          description:
            'ISO currency code of `minimum_amount`, in lowercase. Should always be `usdc`.',
          'x-zoneless-required': 'Required if minimum_amount is provided',
        }),
      })
      .optional()
      .describe('What an order has to be for the code to be used on it.'),
  })
  .merge(ExpandableSchema);

export type CreatePromotionCodeInput = z.infer<
  typeof CreatePromotionCodeSchema
>;

/**
 * Schema for updating a promotion code.
 */
export const UpdatePromotionCodeSchema = z
  .object({
    active: z
      .boolean()
      .optional()
      .describe(
        'Whether the code can be used. It can be turned on again only while its coupon is valid and the code has not expired or been used as often as it can be.'
      ),
    metadata: MetadataSchema,
  })
  .merge(ExpandableSchema);

export type UpdatePromotionCodeInput = z.infer<
  typeof UpdatePromotionCodeSchema
>;

const PromotionCodeFilterFields = {
  active: z
    .boolean()
    .optional()
    .describe('Only return promotion codes that can, or cannot, be used.'),
  code: z
    .string()
    .optional()
    .describe('Only return promotion codes with this text, in any case.'),
  coupon: z
    .string()
    .optional()
    .describe('Only return promotion codes for this coupon.'),
  customer: z
    .string()
    .optional()
    .describe('Only return promotion codes that are for this customer alone.'),
};

/**
 * Schema for listing promotion codes.
 */
export const ListPromotionCodesSchema = z
  .object({
    ...PromotionCodeFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return promotion codes that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListPromotionCodesInput = z.infer<typeof ListPromotionCodesSchema>;
