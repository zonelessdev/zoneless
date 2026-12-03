import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import { InvoiceItemDiscountSchema } from './InvoiceItemSchema';
import { PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { RecurringIntervalSchema } from './PriceSchema';

const PAYMENT_BEHAVIOR_DESCRIPTION =
  'Controls how to handle payment when a subscription update requires payment and `collection_method=charge_automatically`. `allow_incomplete` transitions the subscription to `past_due` if payment fails. `default_incomplete` transitions it to `past_due` without attempting payment. `error_if_incomplete` returns an HTTP 402 error and does not update the subscription. `pending_if_incomplete` creates a pending update that applies only if the payment succeeds.\n\nAn item change takes effect immediately and no payment is attempted for it, so this value is accepted and ignored.';
const PRORATION_BEHAVIOR_DESCRIPTION =
  'Determines how to handle prorations when the billing cycle changes or when an item quantity changes. Defaults to `create_prorations`.\n\nProration invoice items are not created, so this value is accepted and ignored.';
const PRORATION_DATE_DESCRIPTION =
  'Only used when `proration_behavior` creates prorations. Prorations are not created for item changes, so this value is accepted and ignored.';
const PRICE_DATA_DESCRIPTION =
  'Data used to generate a new Price object inline. Unlike invoice item `price_data`, `recurring` is required.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Controls how Zoneless handles payment when a subscription update requires payment
 * and `collection_method=charge_automatically`.
 */
export const SubscriptionPaymentBehaviorSchema = z.enum([
  'allow_incomplete',
  'default_incomplete',
  'error_if_incomplete',
  'pending_if_incomplete',
]);

/**
 * Determines how to handle prorations when the billing cycle changes or an item's
 * quantity changes. Defaults to `create_prorations`.
 */
export const SubscriptionProrationBehaviorSchema = z.enum([
  'always_invoice',
  'create_prorations',
  'none',
]);

/**
 * Define thresholds at which an invoice will be sent, and the subscription advanced
 * to a new billing period. Pass an empty string to remove previously-defined thresholds.
 */
export const SubscriptionItemBillingThresholdsSchema = z.union([
  z.object({
    usage_gte: z
      .number()
      .int()
      .describe(
        'Usage threshold that triggers the subscription to create an invoice.'
      ),
  }),
  z.literal(''),
]);

/**
 * Data used to generate a new Price object inline when creating a subscription item.
 * Unlike checkout/invoice item `price_data`, recurring is required.
 * @see https://docs.stripe.com/api/subscription_items/create#create_subscription_item-price_data
 */
export const SubscriptionItemPriceDataSchema = z
  .object({
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .describe('Currency code, in lowercase. Use `usdc`.'),
    product: z
      .string()
      .min(1)
      .describe('The ID of the product that this price will belong to.'),
    recurring: z
      .object({
        interval: RecurringIntervalSchema.describe(
          'Specifies billing frequency. One of `hour`, `day`, `week`, `month`, or `year`.'
        ),
        interval_count: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            'The number of intervals between subscription billings. For example, `interval=month` with `interval_count=3` bills every 3 months.'
          ),
      })
      .describe(
        'The recurring components of the price. A subscription item always bills on a recurring price, so this is required.'
      ),
    tax_behavior: z
      .enum(['exclusive', 'inclusive', 'unspecified'])
      .optional()
      .describe(
        'Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.'
      ),
    unit_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'A positive integer in the smallest currency unit representing how much to charge. For USDC this is cents (100 = 1 USDC).'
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

// ─────────────────────────────────────────────────────────────────────────────
// Create Subscription Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating a Subscription Item.
 * Adds a new item to an existing subscription. No existing items will be changed
 * or replaced.
 * @see https://docs.stripe.com/api/subscription_items/create
 */
export const CreateSubscriptionItemSchema = z
  .object({
    subscription: z
      .string()
      .min(1)
      .describe('The identifier of the subscription to modify.'),
    billing_thresholds:
      SubscriptionItemBillingThresholdsSchema.optional().describe(
        'Define thresholds at which an invoice will be sent for this item. Pass an empty string to remove previously-defined thresholds.'
      ),
    discounts: z
      .array(InvoiceItemDiscountSchema)
      .optional()
      .describe(
        'The coupons and promotion codes to redeem into discounts for the subscription item. Specify exactly one of `coupon`, `discount`, or `promotion_code` per entry.'
      ),
    metadata: MetadataSchema,
    payment_behavior: SubscriptionPaymentBehaviorSchema.optional().describe(
      PAYMENT_BEHAVIOR_DESCRIPTION
    ),
    price: z.string().optional().meta({
      description: 'The ID of the price object.',
      'x-zoneless-required': 'Required unless price_data is provided',
    }),
    price_data: SubscriptionItemPriceDataSchema.optional().describe(
      PRICE_DATA_DESCRIPTION
    ),
    proration_behavior: SubscriptionProrationBehaviorSchema.optional().describe(
      PRORATION_BEHAVIOR_DESCRIPTION
    ),
    proration_date: z
      .number()
      .int()
      .optional()
      .describe(PRORATION_DATE_DESCRIPTION),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        "The quantity you'd like to apply to the subscription item you're creating. Defaults to `1`."
      ),
    tax_rates: z
      .array(z.string())
      .optional()
      .describe(
        'The tax rates which apply to the subscription item. When set, the `default_tax_rates` on the subscription do not apply to this item.'
      ),
  })
  .merge(ExpandableSchema)
  .refine((data) => !!data.price || !!data.price_data, {
    message: 'Either `price` or `price_data` is required',
  })
  .refine((data) => !(data.price && data.price_data), {
    message: 'Only one of `price` or `price_data` may be specified',
  });

export type CreateSubscriptionItemInput = z.infer<
  typeof CreateSubscriptionItemSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Subscription Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating a Subscription Item.
 * Updates the plan or quantity of an item on a current subscription.
 * @see https://docs.stripe.com/api/subscription_items/update
 */
export const UpdateSubscriptionItemSchema = z
  .object({
    billing_thresholds:
      SubscriptionItemBillingThresholdsSchema.optional().describe(
        'Define thresholds at which an invoice will be sent for this item. Pass an empty string to remove previously-defined thresholds.'
      ),
    discounts: z
      .union([z.array(InvoiceItemDiscountSchema), z.literal('')])
      .optional()
      .describe(
        'The coupons, promotion codes and existing discounts which apply to the subscription item. Item discounts are applied before subscription discounts. Specify exactly one of `coupon`, `discount`, or `promotion_code` per entry. Pass an empty string to remove previously-defined discounts.'
      ),
    metadata: MetadataSchema,
    off_session: z
      .boolean()
      .optional()
      .describe(
        'Indicates that you intend to make future payments with the payment method collected for this subscription. The item change is not charged, so this value is accepted and ignored.'
      ),
    payment_behavior: SubscriptionPaymentBehaviorSchema.optional().describe(
      PAYMENT_BEHAVIOR_DESCRIPTION
    ),
    price: z
      .string()
      .optional()
      .describe(
        'The ID of the price object. Changing the price resets `quantity` to `1` unless the same request sends a `quantity`.'
      ),
    price_data: SubscriptionItemPriceDataSchema.optional().describe(
      PRICE_DATA_DESCRIPTION
    ),
    proration_behavior: SubscriptionProrationBehaviorSchema.optional().describe(
      PRORATION_BEHAVIOR_DESCRIPTION
    ),
    proration_date: z
      .number()
      .int()
      .optional()
      .describe(PRORATION_DATE_DESCRIPTION),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'The quantity you would like to apply to the subscription item.'
      ),
    tax_rates: z
      .union([z.array(z.string()), z.literal('')])
      .optional()
      .describe(
        'The tax rates which apply to the subscription item. When set, the `default_tax_rates` on the subscription do not apply to this item. Pass an empty string to remove previously-defined tax rates.'
      ),
  })
  .merge(ExpandableSchema)
  .refine((data) => !(data.price && data.price_data), {
    message: 'Only one of `price` or `price_data` may be specified',
  });

export type UpdateSubscriptionItemInput = z.infer<
  typeof UpdateSubscriptionItemSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Subscription Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving a Subscription Item.
 * @see https://docs.stripe.com/api/subscription_items/retrieve
 */
export const RetrieveSubscriptionItemSchema = ExpandableSchema;
export type RetrieveSubscriptionItemInput = z.infer<
  typeof RetrieveSubscriptionItemSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Subscription Items Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for listing Subscription Items.
 * Returns a list of subscription items for a given subscription.
 * @see https://docs.stripe.com/api/subscription_items/list
 */
const SubscriptionItemFilterFields = {
  subscription: z
    .string()
    .min(1)
    .describe('The identifier of the subscription whose items to return.'),
};

export const ListSubscriptionItemsSchema = z
  .object({ ...SubscriptionItemFilterFields, ...PaginationFields })
  .merge(ExpandableSchema);

export type ListSubscriptionItemsInput = z.infer<
  typeof ListSubscriptionItemsSchema
>;

export const ListSubscriptionItemsFiltersSchema = z.object(
  SubscriptionItemFilterFields
);
export type ListSubscriptionItemsFiltersInput = z.infer<
  typeof ListSubscriptionItemsFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Delete Subscription Item Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for deleting a Subscription Item.
 * Removes an item from the subscription. Does not cancel the subscription.
 * @see https://docs.stripe.com/api/subscription_items/delete
 */
export const DeleteSubscriptionItemSchema = z.object({
  clear_usage: z
    .boolean()
    .optional()
    .describe(
      'Delete all usage for the given subscription item. The item is removed immediately, so this value is accepted and ignored.'
    ),
  payment_behavior: SubscriptionPaymentBehaviorSchema.optional().describe(
    PAYMENT_BEHAVIOR_DESCRIPTION
  ),
  proration_behavior: SubscriptionProrationBehaviorSchema.optional().describe(
    PRORATION_BEHAVIOR_DESCRIPTION
  ),
  proration_date: z
    .number()
    .int()
    .optional()
    .describe(PRORATION_DATE_DESCRIPTION),
});
export type DeleteSubscriptionItemInput = z.infer<
  typeof DeleteSubscriptionItemSchema
>;
