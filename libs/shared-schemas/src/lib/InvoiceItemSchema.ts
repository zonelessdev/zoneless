import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const CURRENCY_DESCRIPTION = 'Currency code, in lowercase. Use `usdc`.';
const TAX_BEHAVIOR_VALUES = ['exclusive', 'inclusive', 'unspecified'] as const;
const TAX_BEHAVIOR_DESCRIPTION =
  'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.';
const DISCOUNTS_DESCRIPTION =
  'The coupons, promotion codes, and existing discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Specify exactly one of `coupon`, `discount`, or `promotion_code` per entry.';
const TAX_RATES_DESCRIPTION =
  'The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Coupon / promotion code / existing discount reference used when attaching
 * discounts on invoice items and invoices.
 */
export const InvoiceItemDiscountSchema = z
  .object({
    coupon: z
      .string()
      .optional()
      .describe('ID of the coupon to create a new discount for.'),
    discount: z
      .string()
      .optional()
      .describe(
        'ID of an existing discount on the object (or one of its ancestors) to reuse.'
      ),
    promotion_code: z
      .string()
      .optional()
      .describe('ID of the promotion code to create a new discount for.'),
  })
  .refine(
    (discount) => {
      const count = [
        discount.coupon,
        discount.discount,
        discount.promotion_code,
      ].filter(Boolean).length;
      return count === 1;
    },
    {
      message:
        'Exactly one of `coupon`, `discount`, or `promotion_code` must be specified',
    }
  );

const InvoiceItemPeriodSchema = z
  .object({
    end: z
      .number()
      .int()
      .describe(
        'The end of the period, which must be greater than or equal to the start. This value is inclusive.'
      ),
    start: z
      .number()
      .int()
      .describe('The start of the period. This value is inclusive.'),
  })
  .refine((period) => period.end >= period.start, {
    message: '`period.end` must be greater than or equal to `period.start`',
    path: ['end'],
  });

const InvoiceItemPriceDataSchema = z
  .object({
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .describe(CURRENCY_DESCRIPTION),
    product: z
      .string()
      .min(1)
      .describe('The ID of the product that this price will belong to.'),
    tax_behavior: z
      .enum(TAX_BEHAVIOR_VALUES)
      .optional()
      .describe(TAX_BEHAVIOR_DESCRIPTION),
    unit_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'A positive integer in the smallest currency unit (or 0 for a free price) representing how much to charge. For USDC this is cents (100 = 1 USDC).'
      ),
    unit_amount_decimal: z.string().optional().meta({
      description:
        'Same as `unit_amount`, but accepts a decimal value in the smallest currency unit with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
      'x-zoneless-required': 'Required unless unit_amount is provided',
    }),
  })
  .refine(
    (priceData) =>
      priceData.unit_amount !== undefined ||
      priceData.unit_amount_decimal !== undefined,
    { message: 'Either `unit_amount` or `unit_amount_decimal` is required' }
  )
  .refine(
    (priceData) =>
      !(
        priceData.unit_amount !== undefined &&
        priceData.unit_amount_decimal !== undefined
      ),
    {
      message:
        'Only one of `unit_amount` or `unit_amount_decimal` may be specified',
    }
  );

const InvoiceItemPricingSchema = z.object({
  price: z.string().optional().describe('The ID of the price object.'),
});

/** Parameters accepted when both creating and updating an invoice item. */
const InvoiceItemWritableFields = {
  amount: z
    .number()
    .int()
    .optional()
    .describe(
      'The integer amount in the smallest currency unit of the charge to be applied to the upcoming invoice. A negative amount reduces the `amount_due` on the invoice. For USDC this is cents (100 = 1 USDC).'
    ),
  description: z
    .string()
    .nullable()
    .optional()
    .describe(
      'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.'
    ),
  discountable: z
    .boolean()
    .optional()
    .describe(
      'Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.'
    ),
  metadata: MetadataSchema,
  period: InvoiceItemPeriodSchema.optional().describe(
    'The period associated with this invoice item. When set to different values, the period is rendered on the invoice.'
  ),
  price_data: InvoiceItemPriceDataSchema.optional().describe(
    'Data used to generate a new Price object inline.'
  ),
  pricing: InvoiceItemPricingSchema.optional().describe(
    'The pricing information for the invoice item.'
  ),
  quantity: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      'Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` to provide decimal precision.'
    ),
  quantity_decimal: z
    .string()
    .optional()
    .describe(
      'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.'
    ),
  tax_behavior: z
    .enum(TAX_BEHAVIOR_VALUES)
    .optional()
    .describe(TAX_BEHAVIOR_DESCRIPTION),
  tax_code: z.string().nullable().optional().describe('A tax code ID.'),
  unit_amount_decimal: z
    .string()
    .optional()
    .describe(
      'The decimal unit amount in the smallest currency unit of the charge to be applied to the upcoming invoice. It is multiplied by the quantity to get the full amount. A negative value reduces the `amount_due` on the invoice. Accepts at most 12 decimal places.'
    ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Create Invoice Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating an Invoice Item.
 * Creates an item to be added to a draft invoice (up to 250 items per invoice).
 * If no invoice is specified, the item will be on the next invoice created for
 * the customer specified.
 * @see https://docs.stripe.com/api/invoiceitems/create
 */
export const CreateInvoiceItemSchema = z
  .object({
    ...InvoiceItemWritableFields,
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .optional()
      .describe(CURRENCY_DESCRIPTION),
    customer: z.string().max(500).optional().meta({
      description: 'The ID of the customer to bill for this invoice item.',
      'x-zoneless-required': 'Required unless customer_account is provided',
    }),
    customer_account: z.string().optional().meta({
      description:
        'The ID of the account representing the customer to bill for this invoice item.',
      'x-zoneless-required': 'Required unless customer is provided',
    }),
    discounts: z
      .array(InvoiceItemDiscountSchema)
      .optional()
      .describe(DISCOUNTS_DESCRIPTION),
    invoice: z
      .string()
      .optional()
      .describe(
        'The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item is added to the next upcoming scheduled invoice. You can only add invoice items to draft invoices, and there is a maximum of 250 items per invoice.'
      ),
    subscription: z
      .string()
      .optional()
      .describe(
        'The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for other subscriptions ignore the invoice item.'
      ),
    tax_rates: z.array(z.string()).optional().describe(TAX_RATES_DESCRIPTION),
  })
  .merge(ExpandableSchema)
  .refine((data) => !!data.customer || !!data.customer_account, {
    message: 'Either `customer` or `customer_account` is required',
  })
  .refine((data) => !(data.customer && data.customer_account), {
    message: 'Only one of `customer` or `customer_account` may be specified',
  })
  .refine(
    (data) =>
      !(data.quantity !== undefined && data.quantity_decimal !== undefined),
    {
      message: 'Only one of `quantity` or `quantity_decimal` may be specified',
    }
  );

export type CreateInvoiceItemInput = z.infer<typeof CreateInvoiceItemSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Invoice Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating an Invoice Item.
 * Updating an invoice item is only possible before the invoice it's attached to
 * is closed.
 * @see https://docs.stripe.com/api/invoiceitems/update
 */
export const UpdateInvoiceItemSchema = z
  .object({
    ...InvoiceItemWritableFields,
    discounts: z
      .union([z.array(InvoiceItemDiscountSchema), z.literal('')])
      .optional()
      .describe(
        `${DISCOUNTS_DESCRIPTION} Pass an empty string to remove previously-defined discounts.`
      ),
    tax_rates: z
      .union([z.array(z.string()), z.literal('')])
      .optional()
      .describe(
        `${TAX_RATES_DESCRIPTION} Pass an empty string to remove previously-defined tax rates.`
      ),
  })
  .merge(ExpandableSchema)
  .refine(
    (data) =>
      !(data.quantity !== undefined && data.quantity_decimal !== undefined),
    {
      message: 'Only one of `quantity` or `quantity_decimal` may be specified',
    }
  );

export type UpdateInvoiceItemInput = z.infer<typeof UpdateInvoiceItemSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Invoice Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving an Invoice Item.
 * @see https://docs.stripe.com/api/invoiceitems/retrieve
 */
export const RetrieveInvoiceItemSchema = ExpandableSchema;
export type RetrieveInvoiceItemInput = z.infer<
  typeof RetrieveInvoiceItemSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Invoice Items Schema
// ─────────────────────────────────────────────────────────────────────────────

const InvoiceItemFilterFields = {
  customer: z
    .string()
    .optional()
    .describe(
      'The identifier of the customer whose invoice items to return. If none is provided, returns all invoice items.'
    ),
  customer_account: z
    .string()
    .optional()
    .describe(
      'The identifier of the account representing the customer whose invoice items to return. If none is provided, returns all invoice items.'
    ),
  invoice: z
    .string()
    .optional()
    .describe(
      'Only return invoice items belonging to this invoice. If none is provided, all invoice items are returned. If specifying an invoice, no customer identifier is needed.'
    ),
  pending: z
    .boolean()
    .optional()
    .describe(
      'Set to `true` to only show pending invoice items, which are not yet attached to any invoices. Set to `false` to only show invoice items already attached to invoices. If unspecified, no filter is applied.'
    ),
};

/**
 * Schema for listing Invoice Items.
 * Invoice items are returned sorted by creation date, with the most recently
 * created invoice items appearing first.
 * @see https://docs.stripe.com/api/invoiceitems/list
 */
export const ListInvoiceItemsSchema = z
  .object({
    ...InvoiceItemFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return invoice items that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListInvoiceItemsInput = z.infer<typeof ListInvoiceItemsSchema>;

export const ListInvoiceItemsFiltersSchema = z.object(InvoiceItemFilterFields);
export type ListInvoiceItemsFiltersInput = z.infer<
  typeof ListInvoiceItemsFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Delete Invoice Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for deleting an Invoice Item.
 * Deleting invoice items is only possible when they're not attached to invoices,
 * or if they're attached to a draft invoice.
 * @see https://docs.stripe.com/api/invoiceitems/delete
 */
export const DeleteInvoiceItemSchema = z.object({});
export type DeleteInvoiceItemInput = z.infer<typeof DeleteInvoiceItemSchema>;
