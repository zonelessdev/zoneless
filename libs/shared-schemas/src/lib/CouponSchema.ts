import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { PriceCurrencySchema } from './PriceSchema';

/** What the ID of a coupon and the text of a promotion code are made of. */
export const CODE_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const CODE_MESSAGE =
  'can only contain letters, digits, dashes and underscores';

const CouponNameSchema = z.string().min(1).max(40);

/**
 * Schema for creating a coupon.
 */
export const CreateCouponSchema = z
  .object({
    amount_off: z.number().int().positive().optional().meta({
      description:
        'Amount to take off, in the smallest currency unit. It is taken off once, whatever the quantity of what is bought.',
      'x-zoneless-required': 'Required unless percent_off is provided',
    }),
    applies_to: z
      .object({
        products: z
          .array(z.string())
          .optional()
          .describe('The IDs of the products the coupon applies to.'),
      })
      .optional()
      .describe(
        'What the coupon applies to. It applies to every product unless you name some.'
      ),
    currency: PriceCurrencySchema.optional().meta({
      description:
        'ISO currency code of `amount_off`, in lowercase. Should always be `usdc`.',
      'x-zoneless-required': 'Required if amount_off is provided',
    }),
    duration: z
      .enum(['forever', 'once', 'repeating'])
      .optional()
      .meta({
        description:
          'How long a customer who uses the coupon has the discount. Defaults to `once`. A one-time payment has it once, whatever the duration.',
        'x-enumDescriptions': {
          forever:
            'The discount applies to every payment, for as long as the customer has it.',
          once: 'The discount applies to the first payment.',
          repeating:
            'The discount applies to the payments of the first `duration_in_months` months.',
        },
      }),
    duration_in_months: z.number().int().positive().optional().meta({
      description:
        'The number of months the coupon applies for. Give it only when `duration` is `repeating`.',
      'x-zoneless-required': 'Required if duration is repeating',
    }),
    id: z
      .string()
      .max(200)
      .regex(CODE_PATTERN, CODE_MESSAGE)
      .optional()
      .describe(
        'An ID of your choice, such as `SPRING25`. One is generated if you give none.'
      ),
    max_redemptions: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The number of times the coupon can be redeemed, by all customers together.'
      ),
    metadata: MetadataSchema,
    name: CouponNameSchema.optional().describe(
      'The name of the coupon, which a customer sees at checkout. Up to 40 characters long.'
    ),
    percent_off: z
      .number()
      .min(0.01)
      .max(100)
      .refine((value) => Number(value.toFixed(2)) === value, {
        message: 'can have at most two decimal places',
      })
      .optional()
      .meta({
        description:
          'Percentage to take off, from 0.01 to 100, with at most two decimal places.',
        'x-zoneless-required': 'Required unless amount_off is provided',
      }),
    redeem_by: z
      .number()
      .int()
      .optional()
      .describe(
        'Time after which the coupon can no longer be redeemed, as a Unix timestamp at most five years away.'
      ),
  })
  .merge(ExpandableSchema);

export type CreateCouponInput = z.infer<typeof CreateCouponSchema>;

/**
 * Schema for updating a coupon.
 */
export const UpdateCouponSchema = z
  .object({
    metadata: MetadataSchema,
    name: CouponNameSchema.optional().describe(
      'The name of the coupon, which a customer sees at checkout. Up to 40 characters long.'
    ),
  })
  .merge(ExpandableSchema);

export type UpdateCouponInput = z.infer<typeof UpdateCouponSchema>;

/**
 * Schema for listing coupons.
 */
export const ListCouponsSchema = z
  .object({
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return coupons that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListCouponsInput = z.infer<typeof ListCouponsSchema>;
