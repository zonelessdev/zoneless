import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

/**
 * Billing frequency for a recurring price. Stripe has no `hour`: it is for
 * subscription periods on Solana.
 */
export const RecurringIntervalSchema = z
  .enum(['hour', 'day', 'week', 'month', 'year'])
  .meta({ 'x-zoneless-extension-values': ['hour'] });
export type RecurringIntervalInput = z.infer<typeof RecurringIntervalSchema>;

const UNIT_AMOUNT_DESCRIPTION =
  'The unit amount in the smallest currency unit to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.';
const UNIT_AMOUNT_DECIMAL_DESCRIPTION =
  'The unit amount in the smallest currency unit to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.';
const USAGE_TYPE_VALUES = ['metered', 'licensed'] as const;
const WHOLE_DIGITS = /^\d+$/;

/**
 * The `unit_amount` that a `unit_amount_decimal` given without one stands for,
 * or null when it is not a positive whole number.
 */
export function WholeUnitAmount(unitAmountDecimal: string): number | null {
  if (!WHOLE_DIGITS.test(unitAmountDecimal)) return null;
  const amount = Number(unitAmountDecimal);
  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}

/**
 * Checks the amount of a price or default price being created. One of the two
 * fields is required, and a `unit_amount_decimal` given alone has to be whole,
 * since `unit_amount` is read from it.
 */
export function CheckUnitAmount(
  data: { unit_amount?: number; unit_amount_decimal?: string },
  ctx: z.RefinementCtx
): void {
  if (data.unit_amount !== undefined) return;
  if (data.unit_amount_decimal === undefined) {
    ctx.addIssue({
      code: 'custom',
      message: 'Either `unit_amount` or `unit_amount_decimal` is required',
      path: ['unit_amount'],
    });
  } else if (WholeUnitAmount(data.unit_amount_decimal) === null) {
    ctx.addIssue({
      code: 'custom',
      message:
        'Must be a positive whole number when `unit_amount` is not provided',
      path: ['unit_amount_decimal'],
    });
  }
}

export const PriceCurrencySchema = z
  .string()
  .min(1)
  .max(4)
  .describe('ISO currency code, in lowercase. Should always be `usdc`.');

export const PriceTaxBehaviorSchema = z
  .enum(['exclusive', 'inclusive', 'unspecified'])
  .optional()
  .describe(
    'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.'
  );

export const PriceCustomUnitAmountSchema = z
  .object({
    enabled: z
      .boolean()
      .default(true)
      .describe('Whether the custom unit amount is enabled.'),
    maximum: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The maximum unit amount the customer can specify for this item.'
      ),
    minimum: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.'
      ),
    preset: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The starting unit amount which can be updated by the customer.'
      ),
  })
  .optional()
  .describe(
    'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.'
  );

const PriceTiersSchema = z
  .array(
    z.object({
      flat_amount: z
        .number()
        .int()
        .positive()
        .optional()
        .describe('Price for the entire tier.'),
      flat_amount_decimal: z
        .string()
        .optional()
        .describe(
          'Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.'
        ),
      unit_amount: z
        .number()
        .int()
        .positive()
        .optional()
        .describe('Per unit price for units relevant to the tier.'),
      unit_amount_decimal: z
        .string()
        .optional()
        .describe(
          'Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.'
        ),
      up_to: z
        .number()
        .int()
        .positive()
        .describe(
          'Up to and including to this quantity will be contained in the tier.'
        ),
    })
  )
  .optional()
  .describe(
    'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`.'
  );

export const PriceCurrencyOptionsSchema = z
  .record(
    z.string(),
    z.object({
      custom_unit_amount: PriceCustomUnitAmountSchema,
      tax_behavior: PriceTaxBehaviorSchema,
      tiers: PriceTiersSchema,
      unit_amount: z
        .number()
        .int()
        .positive()
        .optional()
        .describe(UNIT_AMOUNT_DESCRIPTION),
      unit_amount_decimal: z
        .string()
        .optional()
        .describe(UNIT_AMOUNT_DECIMAL_DESCRIPTION),
    })
  )
  .optional()
  .describe(
    'Prices defined in each available currency option. Each key must be a three-letter ISO currency code and a supported currency.'
  );

export const PriceRecurringSchema = z
  .object({
    interval: RecurringIntervalSchema.describe(
      'The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month` or `year`.'
    ),
    interval_count: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.'
      ),
    trial_period_days: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The number of trial days before the customer is charged for the first time.'
      ),
    usage_type: z
      .enum(USAGE_TYPE_VALUES)
      .optional()
      .describe(
        'Configures how the quantity per period should be determined. `licensed` automatically bills the quantity set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.'
      ),
    meter: z
      .string()
      .optional()
      .describe('The meter tracking the usage of a metered price.'),
  })
  .optional()
  .describe(
    'The recurring components of a price such as `interval` and `usage_type`.'
  );

export const ProductTaxDetailsSchema = z
  .object({
    performance_location: z
      .string()
      .optional()
      .describe(
        'A tax location ID. Depending on the tax code, this is required, optional, or not supported.'
      ),
    tax_code: z.string().optional().describe('A tax code ID.'),
  })
  .optional()
  .describe(
    'Tax details for this product, including the tax code and an optional performance location.'
  );

const PriceActiveSchema = z
  .boolean()
  .default(true)
  .optional()
  .describe('Whether the price can be used for new purchases.');

const PriceNicknameSchema = z
  .string()
  .max(22)
  .nullable()
  .optional()
  .describe('A brief description of the price, hidden from customers.');

const PriceLookupKeySchema = z
  .string()
  .max(200)
  .nullable()
  .optional()
  .describe(
    'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.'
  );

const PriceTransferLookupKeySchema = z
  .boolean()
  .optional()
  .describe(
    'If set to true, atomically removes the lookup key from the existing price and assigns it to this price.'
  );

/**
 * Schema for retrieving a price.
 */
export const RetrievePriceSchema = ExpandableSchema;
export type RetrievePriceInput = z.infer<typeof RetrievePriceSchema>;

/**
 * Schema for creating a price.
 */
export const CreatePriceSchema = z
  .object({
    currency: PriceCurrencySchema,
    active: PriceActiveSchema,
    metadata: MetadataSchema,
    nickname: PriceNicknameSchema,
    product: z.string().min(1).max(32).optional().meta({
      description: 'The ID of the product this price is associated with.',
      'x-zoneless-required': 'Required unless product_data is provided',
    }),
    recurring: PriceRecurringSchema,
    tax_behavior: PriceTaxBehaviorSchema,
    unit_amount: z.number().int().positive().optional().meta({
      description: UNIT_AMOUNT_DESCRIPTION,
      'x-zoneless-required': 'Required unless unit_amount_decimal is provided',
    }),
    billing_scheme: z
      .enum(['per_unit', 'tiered'])
      .optional()
      .describe(
        'Describes how to compute the price per period. `per_unit` charges the fixed amount in `unit_amount` or `unit_amount_decimal` per unit of `quantity` (for `usage_type=licensed`) or per unit of total usage (for `usage_type=metered`). `tiered` computes the unit pricing with a tiering strategy defined by `tiers` and `tiers_mode`.'
      ),
    currency_options: PriceCurrencyOptionsSchema,
    custom_unit_amount: PriceCustomUnitAmountSchema,
    lookup_key: PriceLookupKeySchema,
    product_data: z
      .object({
        name: z
          .string()
          .min(1)
          .max(200)
          .describe(
            "The product's name, meant to be displayable to the customer."
          ),
        active: z
          .boolean()
          .default(true)
          .optional()
          .describe(
            'Whether the product is currently available for purchase. Defaults to `true`.'
          ),
        metadata: MetadataSchema,
        statement_descriptor: z
          .string()
          .max(22)
          .optional()
          .describe(
            "An arbitrary string to appear on your customer's statements."
          ),
        tax_code: z.string().optional().describe('A tax code ID.'),
        tax_details: ProductTaxDetailsSchema,
        unit_label: z
          .string()
          .max(12)
          .optional()
          .describe(
            "A label that represents units of this product. When set, this is included in customers' receipts, invoices, Checkout, and the customer portal. The maximum length is 12 characters."
          ),
      })
      .optional()
      .meta({
        description:
          'These fields can be used to create a new product that this price will belong to.',
        'x-zoneless-required': 'Required unless product is provided',
      }),
    tiers: PriceTiersSchema,
    tiers_mode: z
      .enum(['graduated', 'volume'])
      .optional()
      .describe(
        'Defines if the tiering price should be `graduated` or `volume` based. In volume-based tiering, the maximum quantity within a period determines the per unit price. In graduated tiering, pricing can change as the quantity grows.'
      ),
    transfer_lookup_key: PriceTransferLookupKeySchema,
    transform_quantity: z
      .object({
        divide_by: z
          .number()
          .int()
          .positive()
          .describe('Divide usage by this number.'),
        round: z
          .enum(['up', 'down'])
          .describe('After division, either round the result `up` or `down`.'),
      })
      .optional()
      .describe(
        'Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with `tiers`.'
      ),
    unit_amount_decimal: z
      .string()
      .optional()
      .describe(UNIT_AMOUNT_DECIMAL_DESCRIPTION),
  })
  .merge(ExpandableSchema)
  .superRefine(CheckUnitAmount);

export type CreatePriceInput = z.infer<typeof CreatePriceSchema>;

/**
 * Schema for updating a price.
 */
export const UpdatePriceSchema = z
  .object({
    // No default: an update that leaves `active` out leaves it as it is.
    active: z
      .boolean()
      .optional()
      .describe('Whether the price can be used for new purchases.'),
    metadata: MetadataSchema,
    nickname: PriceNicknameSchema,
    tax_behavior: PriceTaxBehaviorSchema,
    currency_options: PriceCurrencyOptionsSchema,
    lookup_key: PriceLookupKeySchema,
    transfer_lookup_key: PriceTransferLookupKeySchema,
  })
  .merge(ExpandableSchema);

export type UpdatePriceInput = z.infer<typeof UpdatePriceSchema>;

const PriceFilterFields = {
  active: z
    .boolean()
    .optional()
    .describe(
      'Only return prices that are active or inactive (for example, pass `false` to list all inactive prices).'
    ),
  currency: z
    .string()
    .min(1)
    .max(4)
    .optional()
    .describe('Only return prices for the given currency.'),
  product: z
    .string()
    .min(1)
    .max(32)
    .optional()
    .describe('Only return prices for the given product.'),
  type: z
    .enum(['one_time', 'recurring'])
    .optional()
    .describe('Only return prices of type `recurring` or `one_time`.'),
  lookup_keys: z
    .array(z.string())
    .optional()
    .describe(
      'Only return the prices with these lookup keys, if any exist. You can specify up to 10 lookup keys.'
    ),
  recurring: z
    .object({
      interval: RecurringIntervalSchema.optional().describe(
        'Filter by billing frequency. One of `hour`, `day`, `week`, `month` or `year`.'
      ),
      meter: z.string().optional().describe("Filter by the price's meter."),
      usage_type: z
        .enum(USAGE_TYPE_VALUES)
        .optional()
        .describe(
          'Filter by the usage type for this price. Can be either `metered` or `licensed`.'
        ),
    })
    .optional()
    .describe('Only return prices with these recurring fields.'),
};

/**
 * Schema for listing prices.
 */
export const ListPricesSchema = z
  .object({
    ...PriceFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return prices that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListPricesInput = z.infer<typeof ListPricesSchema>;

export const ListPricesFiltersSchema = z.object(PriceFilterFields);
export type ListPricesFiltersInput = z.infer<typeof ListPricesFiltersSchema>;
