import { z } from 'zod';
import { CheckoutSessionAutomaticTaxSchema } from './CheckoutSessionSchema';
import { ExpandableSchema } from './ExpandableSchema';
import { InvoiceItemDiscountSchema } from './InvoiceItemSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { RecurringIntervalSchema } from './PriceSchema';
import {
  SubscriptionItemBillingThresholdsSchema,
  SubscriptionItemPriceDataSchema,
  SubscriptionPaymentBehaviorSchema,
  SubscriptionProrationBehaviorSchema,
} from './SubscriptionItemSchema';

const CURRENCY_DESCRIPTION = 'Currency code, in lowercase. Use `usdc`.';
const TAX_BEHAVIOR_DESCRIPTION =
  'Specifies whether the price is considered inclusive of taxes or exclusive of taxes.';
const PRICE_DESCRIPTION = 'The ID of the price object.';
const PRICE_REQUIRED = 'Required unless price_data is provided';
const PRICE_DATA_REQUIRED = 'Required unless price is provided';
const ITEM_QUANTITY_DESCRIPTION = 'Quantity for this item.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Payment behavior for subscription creation.
 * `pending_if_incomplete` is exclusive to subscription updates and cannot be used here.
 * @see https://docs.stripe.com/api/subscriptions/create#create_subscription-payment_behavior
 */
export const SubscriptionCreatePaymentBehaviorSchema = z.enum([
  'allow_incomplete',
  'default_incomplete',
  'error_if_incomplete',
]);

/**
 * Proration behavior for subscription creation.
 * `always_invoice` is unsupported for subscription creation.
 * @see https://docs.stripe.com/api/subscriptions/create#create_subscription-proration_behavior
 */
export const SubscriptionCreateProrationBehaviorSchema = z.enum([
  'create_prorations',
  'none',
]);

/**
 * Define thresholds at which an invoice will be sent, and the subscription advanced to a new
 * billing period. When updating, pass an empty string to remove previously-defined thresholds.
 */
export const SubscriptionBillingThresholdsSchema = z.object({
  amount_gte: z
    .number()
    .int()
    .optional()
    .describe(
      'Monetary threshold that triggers the subscription to create an invoice.'
    ),
  reset_billing_cycle_anchor: z
    .boolean()
    .optional()
    .describe(
      'Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached.'
    ),
});

/**
 * Mutually exclusive with `billing_cycle_anchor`. Only valid with monthly and yearly price
 * intervals. When provided, the billing_cycle_anchor is set to the next occurrence of the
 * day_of_month at the hour, minute, and second UTC.
 */
export const SubscriptionBillingCycleAnchorConfigSchema = z.object({
  day_of_month: z
    .number()
    .int()
    .min(1)
    .max(31)
    .describe('The day of the month of the `billing_cycle_anchor` (1–31).'),
  hour: z
    .number()
    .int()
    .min(0)
    .max(23)
    .optional()
    .describe('The hour of the day of the `billing_cycle_anchor` (0–23).'),
  minute: z
    .number()
    .int()
    .min(0)
    .max(59)
    .optional()
    .describe('The minute of the hour of the `billing_cycle_anchor` (0–59).'),
  month: z
    .number()
    .int()
    .min(1)
    .max(12)
    .optional()
    .describe('The month to start full cycle billing periods (1–12).'),
  second: z
    .number()
    .int()
    .min(0)
    .max(59)
    .optional()
    .describe('The second of the minute of the `billing_cycle_anchor` (0–59).'),
});

const BillingModeFlexibleSchema = z
  .object({
    proration_discounts: z
      .enum(['included', 'itemized'])
      .optional()
      .describe(
        'Controls how invoices and invoice items display proration amounts and discount amounts. With `included`, amounts are net of discounts and discount amounts are zero. With `itemized`, amounts are gross of discounts and discount amounts are accurate.'
      ),
  })
  .optional()
  .describe('Configure behavior for flexible billing mode.');

/**
 * Controls how prorations and invoices for subscriptions are calculated and orchestrated.
 */
export const SubscriptionBillingModeSchema = z.object({
  type: z
    .enum(['classic', 'flexible'])
    .describe(
      'Controls how prorations and invoices for subscriptions are calculated and orchestrated.'
    ),
  flexible: BillingModeFlexibleSchema,
});

const SubscriptionBillingScheduleDurationSchema = z.object({
  interval: RecurringIntervalSchema.describe(
    'Specifies billing duration. One of `hour`, `day`, `week`, `month`, or `year`.'
  ),
  interval_count: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The multiplier applied to the interval.'),
});

const SubscriptionBillingScheduleBillUntilSchema = z
  .object({
    type: z
      .enum(['duration', 'timestamp'])
      .describe(
        'How the end date is determined: after a relative `duration`, or at an absolute `timestamp`.'
      ),
    duration: SubscriptionBillingScheduleDurationSchema.optional().describe(
      'Required when `type` is `duration`.'
    ),
    timestamp: z
      .number()
      .int()
      .optional()
      .describe('Required when `type` is `timestamp`.'),
  })
  .refine(
    (billUntil) =>
      billUntil.type !== 'duration' || billUntil.duration !== undefined,
    {
      message: '`duration` is required when `type` is `duration`',
      path: ['duration'],
    }
  )
  .refine(
    (billUntil) =>
      billUntil.type !== 'timestamp' || billUntil.timestamp !== undefined,
    {
      message: '`timestamp` is required when `type` is `timestamp`',
      path: ['timestamp'],
    }
  );

const SubscriptionBillingScheduleAppliesToSchema = z
  .object({
    type: z
      .literal('price')
      .describe(
        'Controls which subscription items the billing schedule applies to.'
      ),
    price: z
      .string()
      .optional()
      .describe(
        'The price ID of the subscription item this schedule applies to.'
      ),
  })
  .refine((appliesTo) => !!appliesTo.price, {
    message: '`price` is required when `type` is `price`',
    path: ['price'],
  });

const BILL_UNTIL_DESCRIPTION = 'Specifies when this billing schedule ends.';

const BillingScheduleTargetFields = {
  applies_to: z
    .array(SubscriptionBillingScheduleAppliesToSchema)
    .optional()
    .describe(
      'Which subscription items this schedule applies to. When omitted, applies to all items.'
    ),
  key: z
    .string()
    .max(200)
    .optional()
    .describe(
      'Unique identifier for the billing schedule. Up to 200 characters.'
    ),
};

/**
 * Sets the billing schedules for the subscription (create — `bill_until` required).
 */
export const SubscriptionBillingScheduleSchema = z.object({
  bill_until: SubscriptionBillingScheduleBillUntilSchema.describe(
    BILL_UNTIL_DESCRIPTION
  ),
  ...BillingScheduleTargetFields,
});

/**
 * Sets the billing schedules for the subscription (update — `bill_until` optional).
 */
export const SubscriptionUpdateBillingScheduleSchema = z.object({
  bill_until: SubscriptionBillingScheduleBillUntilSchema.optional().describe(
    BILL_UNTIL_DESCRIPTION
  ),
  ...BillingScheduleTargetFields,
});

/**
 * Data used to generate a new Price object inline for `add_invoice_items`.
 * Unlike subscription item `price_data`, recurring is not used — these are one-off invoice items.
 * `unit_amount` may be negative to credit the customer.
 */
export const SubscriptionAddInvoiceItemPriceDataSchema = z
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
      .describe('The ID of the product this price is associated with.'),
    tax_behavior: z
      .enum(['exclusive', 'inclusive', 'unspecified'])
      .optional()
      .describe(TAX_BEHAVIOR_DESCRIPTION),
    unit_amount: z
      .number()
      .int()
      .optional()
      .describe(
        'A non-zero integer in the smallest currency unit (cents for USDC) representing how much to charge. May be negative to credit the customer.'
      ),
    unit_amount_decimal: z
      .string()
      .optional()
      .describe(
        'Same as `unit_amount`, but accepts a decimal string with at most 12 decimal places.'
      ),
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

const SubscriptionAddInvoiceItemPeriodEndSchema = z
  .object({
    type: z
      .enum(['min_item_period_end', 'timestamp'])
      .describe('How the end of the invoice item period is calculated.'),
    timestamp: z
      .number()
      .int()
      .optional()
      .describe(
        'A Unix timestamp for the end of the invoice item period. Required when `type` is `timestamp`.'
      ),
  })
  .refine(
    (periodEnd) =>
      periodEnd.type !== 'timestamp' || periodEnd.timestamp !== undefined,
    {
      message: '`timestamp` is required when `type` is `timestamp`',
      path: ['timestamp'],
    }
  );

const SubscriptionAddInvoiceItemPeriodStartSchema = z
  .object({
    type: z
      .enum(['max_item_period_start', 'now', 'timestamp'])
      .describe('How the start of the invoice item period is calculated.'),
    timestamp: z
      .number()
      .int()
      .optional()
      .describe(
        'A Unix timestamp for the start of the invoice item period. Required when `type` is `timestamp`.'
      ),
  })
  .refine(
    (periodStart) =>
      periodStart.type !== 'timestamp' || periodStart.timestamp !== undefined,
    {
      message: '`timestamp` is required when `type` is `timestamp`',
      path: ['timestamp'],
    }
  );

const SubscriptionAddInvoiceItemPeriodSchema = z
  .object({
    end: SubscriptionAddInvoiceItemPeriodEndSchema.describe(
      'End of the invoice item period.'
    ),
    start: SubscriptionAddInvoiceItemPeriodStartSchema.describe(
      'Start of the invoice item period.'
    ),
  })
  .refine(
    (period) => {
      if (
        period.start.type === 'timestamp' &&
        period.end.type === 'timestamp' &&
        period.start.timestamp !== undefined &&
        period.end.timestamp !== undefined
      ) {
        return period.end.timestamp >= period.start.timestamp;
      }
      return true;
    },
    {
      message:
        '`period.end.timestamp` must be greater than or equal to `period.start.timestamp`',
      path: ['end', 'timestamp'],
    }
  );

/**
 * A price and quantity that will generate an invoice item appended to the next invoice for this
 * subscription. You may pass up to 20 items.
 */
export const SubscriptionAddInvoiceItemSchema = z
  .object({
    discountable: z
      .boolean()
      .optional()
      .describe('Controls whether discounts apply to this invoice item.'),
    discounts: z
      .array(InvoiceItemDiscountSchema)
      .optional()
      .describe(
        'The coupons, promotion codes, or existing discounts to apply. Pass exactly one of `coupon`, `discount`, or `promotion_code` per entry.'
      ),
    metadata: MetadataSchema,
    period: SubscriptionAddInvoiceItemPeriodSchema.optional().describe(
      'The period associated with this invoice item.'
    ),
    price: z.string().optional().meta({
      description: PRICE_DESCRIPTION,
      'x-zoneless-required': PRICE_REQUIRED,
    }),
    price_data: SubscriptionAddInvoiceItemPriceDataSchema.optional().meta({
      description:
        'Data used to generate a one-off Price object inline. Unlike subscription item `price_data`, `recurring` is not used.',
      'x-zoneless-required': PRICE_DATA_REQUIRED,
    }),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(ITEM_QUANTITY_DESCRIPTION),
    tax_rates: z
      .array(z.string())
      .optional()
      .describe('The tax rates that apply to this invoice item.'),
  })
  .refine((item) => !!item.price || !!item.price_data, {
    message: 'Either `price` or `price_data` is required',
  })
  .refine((item) => !(item.price && item.price_data), {
    message: 'Only one of `price` or `price_data` may be specified',
  });

/**
 * A subscription item attached when creating a subscription. Up to 20 items.
 */
export const SubscriptionCreateItemSchema = z
  .object({
    billing_thresholds:
      SubscriptionItemBillingThresholdsSchema.optional().describe(
        'Define thresholds at which an invoice is sent for this item.'
      ),
    discounts: z
      .array(InvoiceItemDiscountSchema)
      .optional()
      .describe(
        'The coupons, promotion codes, or existing discounts to apply to this item. Pass exactly one of `coupon`, `discount`, or `promotion_code` per entry.'
      ),
    metadata: MetadataSchema,
    price: z.string().optional().meta({
      description: PRICE_DESCRIPTION,
      'x-zoneless-required': PRICE_REQUIRED,
    }),
    price_data: SubscriptionItemPriceDataSchema.optional().meta({
      description:
        'Data used to generate a new Price object inline for this item.',
      'x-zoneless-required': PRICE_DATA_REQUIRED,
    }),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(ITEM_QUANTITY_DESCRIPTION),
    tax_rates: z
      .array(z.string())
      .optional()
      .describe(
        "A list of tax rate IDs that apply to this item. Overrides the subscription's `default_tax_rates`."
      ),
  })
  .refine((item) => !!item.price || !!item.price_data, {
    message: 'Either `price` or `price_data` is required',
  })
  .refine((item) => !(item.price && item.price_data), {
    message: 'Only one of `price` or `price_data` may be specified',
  });

/**
 * A subscription item when updating a subscription. Omit `id` to add a new item;
 * set `deleted` to remove an existing one. Up to 20 items.
 */
export const SubscriptionUpdateItemSchema = z
  .object({
    id: z.string().optional().describe('Subscription item to update.'),
    billing_thresholds:
      SubscriptionItemBillingThresholdsSchema.optional().describe(
        'Define thresholds at which an invoice is sent for this item. Pass an empty string to remove previously-defined thresholds.'
      ),
    clear_usage: z
      .boolean()
      .optional()
      .describe(
        "Delete all usage for a given subscription item. Allowed only when `deleted` is set to `true` and the price's `usage_type` is `metered`."
      ),
    deleted: z
      .boolean()
      .optional()
      .describe(
        'Delete the specified subscription item from the subscription.'
      ),
    discounts: z
      .union([z.array(InvoiceItemDiscountSchema), z.literal('')])
      .optional()
      .describe(
        'The coupons, promotion codes, or existing discounts to apply to this item. Pass exactly one of `coupon`, `discount`, or `promotion_code` per entry. Pass an empty string to remove previously-defined discounts.'
      ),
    metadata: MetadataSchema,
    price: z.string().optional().describe(PRICE_DESCRIPTION),
    price_data: SubscriptionItemPriceDataSchema.optional().describe(
      'Data used to generate a new Price object inline for this item.'
    ),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(ITEM_QUANTITY_DESCRIPTION),
    tax_rates: z
      .union([z.array(z.string()), z.literal('')])
      .optional()
      .describe(
        "A list of tax rate IDs that apply to this item. Overrides the subscription's `default_tax_rates`. Pass an empty string to remove previously-defined tax rates."
      ),
  })
  .refine((item) => !item.deleted || !!item.id, {
    message: '`id` is required when `deleted` is true',
    path: ['id'],
  })
  .refine(
    (item) => item.deleted || !!item.id || !!item.price || !!item.price_data,
    {
      message:
        'Either `price` or `price_data` is required when adding a subscription item',
    }
  )
  .refine((item) => !(item.price && item.price_data), {
    message: 'Only one of `price` or `price_data` may be specified',
  });

/**
 * If specified, payment collection for this subscription will be paused.
 * Pass an empty string to resume collection.
 */
export const SubscriptionPauseCollectionSchema = z.object({
  behavior: z
    .enum(['keep_as_draft', 'mark_uncollectible', 'void'])
    .describe(
      'The payment collection behavior for this subscription while paused.'
    ),
  resumes_at: z
    .number()
    .int()
    .optional()
    .describe(
      'The time after which the subscription resumes collecting payments.'
    ),
});

/**
 * Details about why this subscription was cancelled.
 */
export const SubscriptionCancellationDetailsSchema = z.object({
  comment: z
    .string()
    .optional()
    .describe(
      'Additional comments about why the user canceled the subscription.'
    ),
  feedback: z
    .enum([
      'customer_service',
      'low_quality',
      'missing_features',
      'other',
      'switched_service',
      'too_complex',
      'too_expensive',
      'unused',
    ])
    .optional()
    .describe('The customer submitted reason for why they canceled.'),
});

/**
 * On update, `billing_cycle_anchor` is either `now` or `unchanged` (not a timestamp).
 */
export const SubscriptionUpdateBillingCycleAnchorSchema = z.enum([
  'now',
  'unchanged',
]);

const SubscriptionIssuerSchema = z
  .object({
    type: z
      .enum(['account', 'self'])
      .describe('Type of the account referenced.'),
    account: z
      .string()
      .optional()
      .describe(
        'The connected account being referenced when `type` is `account`.'
      ),
  })
  .refine((issuer) => issuer.type !== 'account' || !!issuer.account, {
    message: '`account` is required when `type` is `account`',
    path: ['account'],
  });

const SubscriptionInvoiceCustomFieldSchema = z.object({
  name: z.string().min(1).max(40).describe('The name of the custom field.'),
  value: z.string().min(1).max(140).describe('The value of the custom field.'),
});

/**
 * All invoices will be billed using the specified settings.
 */
export const SubscriptionInvoiceSettingsSchema = z.object({
  account_tax_ids: z
    .array(z.string())
    .optional()
    .describe(
      'The account tax IDs associated with the subscription. Set on invoices generated by the subscription.'
    ),
  custom_fields: z
    .array(SubscriptionInvoiceCustomFieldSchema)
    .max(4)
    .optional()
    .describe(
      'A list of up to 4 custom fields to be displayed on the invoice.'
    ),
  description: z
    .string()
    .optional()
    .describe(
      'An arbitrary string attached to invoices created by this subscription.'
    ),
  footer: z
    .string()
    .optional()
    .describe('Footer to be displayed on the invoice.'),
  issuer: SubscriptionIssuerSchema.optional().describe(
    'The connected account that issues the invoice.'
  ),
});

/**
 * Payment settings to pass to invoices created by the subscription.
 * @remarks Stripe's `payment_method_options` also define option bags for many fiat rails
 * (ACH, cards, iDEAL, etc.). Zoneless only accepts USDC wallet payments, so only the
 * `crypto` bag is exposed — matching Invoice / PaymentIntent / Checkout Session / Payment Link.
 */
export const SubscriptionPaymentSettingsSchema = z.object({
  payment_method_options: z
    .object({
      crypto: z
        .object({
          setup_future_usage: z
            .enum(['none'])
            .optional()
            .describe(
              'Indicates that you intend to make future payments with this payment method. `none` uses it for a single payment.'
            ),
        })
        .optional()
        .describe('Configuration for USDC wallet payments.'),
    })
    .optional()
    .describe(
      'Payment-method-specific configuration passed to invoices created by the subscription.'
    ),
  payment_method_types: z
    .array(z.enum(['crypto']))
    .optional()
    .describe(
      'The list of payment method types to provide to every invoice created by the subscription.'
    ),
  save_default_payment_method: z
    .enum(['off', 'on_subscription'])
    .optional()
    .meta({
      description:
        'Configure whether `subscription.default_payment_method` is updated when payment succeeds. Defaults to `off`.',
      'x-enumDescriptions': {
        off: '`subscription.default_payment_method` is never set.',
        on_subscription:
          '`subscription.default_payment_method` is set when a subscription payment succeeds.',
      },
    }),
});

/**
 * Specifies an interval for how often to bill for any pending invoice items.
 */
export const SubscriptionPendingInvoiceItemIntervalSchema = z.object({
  interval: RecurringIntervalSchema.describe(
    'Specifies invoicing frequency. One of `hour`, `day`, `week`, `month`, or `year`.'
  ),
  interval_count: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The number of intervals between invoices.'),
});

/**
 * If specified, the funds from the subscription's invoices will be transferred to the destination.
 */
export const SubscriptionTransferDataSchema = z.object({
  destination: z
    .string()
    .min(1)
    .describe(
      'The account where funds from the payment are transferred upon payment success.'
    ),
  amount_percent: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .describe(
      'A non-negative decimal between 0 and 100, with at most two decimal places. By default, the entire amount is transferred to the destination.'
    ),
});

/**
 * Settings related to subscription trials.
 */
export const SubscriptionTrialSettingsSchema = z.object({
  end_behavior: z
    .object({
      missing_payment_method: z
        .enum(['cancel', 'create_invoice', 'pause'])
        .default('create_invoice')
        .meta({
          description:
            "Indicates how the subscription should change when the trial ends if the user didn't provide a payment method.",
          'x-enumDescriptions': {
            cancel:
              "Cancel the subscription if a payment method isn't attached when the trial ends.",
            create_invoice:
              "Create an invoice when the trial ends, even if the user didn't set up a payment method.",
            pause:
              "Pause the subscription if a payment method isn't attached when the trial ends.",
          },
        }),
    })
    .describe(
      "Defines how the subscription should behave when the user's trial ends."
    ),
});

/**
 * A timestamp at which the subscription should cancel, or a special enum value.
 */
export const SubscriptionCancelAtSchema = z.union([
  z.number().int(),
  z.enum(['max_billed_until', 'max_period_end', 'min_period_end']),
]);

/**
 * Unix timestamp representing the end of the trial period, or the special value `now` to end
 * the customer's trial immediately.
 */
export const SubscriptionTrialEndSchema = z.union([
  z.number().int(),
  z.literal('now'),
]);

const COLLECTION_METHOD_VALUES = [
  'charge_automatically',
  'send_invoice',
] as const;
const BILLING_SCHEDULES_DESCRIPTION =
  'Sets the billing schedules for the subscription.';
const BILLING_THRESHOLDS_DESCRIPTION =
  'Define thresholds at which an invoice is sent, and the subscription advanced to a new billing period.';
const DEFAULT_TAX_RATES_DESCRIPTION =
  'The tax rates that will apply to any subscription item that does not have `tax_rates` set.';
const DISCOUNTS_DESCRIPTION =
  'The coupons, promotion codes, or existing discounts to apply to this subscription. Pass exactly one of `coupon`, `discount`, or `promotion_code` per entry.';
const TRANSFER_DATA_DESCRIPTION =
  "If specified, the funds from the subscription's invoices will be transferred to the destination account.";

/** Parameters accepted when both creating and updating a subscription. */
const SubscriptionWritableFields = {
  add_invoice_items: z
    .array(SubscriptionAddInvoiceItemSchema)
    .max(20)
    .optional()
    .describe(
      'A list of up to 20 prices and quantities that will generate invoice items appended to the next invoice for this subscription.'
    ),
  application_fee_percent: z
    .number()
    .min(0)
    .max(100)
    .nullable()
    .optional()
    .describe(
      "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account."
    ),
  automatic_tax: CheckoutSessionAutomaticTaxSchema.optional().describe(
    'Automatic tax settings for this subscription.'
  ),
  cancel_at: SubscriptionCancelAtSchema.nullable()
    .optional()
    .describe(
      'A timestamp at which the subscription should cancel, or one of the special values `max_billed_until`, `max_period_end` or `min_period_end`.'
    ),
  cancel_at_period_end: z
    .boolean()
    .optional()
    .describe(
      'Whether this subscription should cancel at the end of the current period.'
    ),
  collection_method: z
    .enum(COLLECTION_METHOD_VALUES)
    .optional()
    .describe(
      'Either `charge_automatically`, or `send_invoice`. When charging automatically, the subscription is paid at the end of the cycle using the default payment method attached to the customer. When sending an invoice, the customer is emailed an invoice with payment instructions and the subscription is marked as active. Defaults to `charge_automatically`.'
    ),
  days_until_due: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      'Number of days a customer has to pay invoices generated by this subscription. Only valid for subscriptions where `collection_method=send_invoice`.'
    ),
  default_payment_method: z
    .string()
    .nullable()
    .optional()
    .describe(
      'ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`.'
    ),
  default_source: z
    .string()
    .nullable()
    .optional()
    .describe(
      'ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state.'
    ),
  description: z
    .string()
    .max(500)
    .nullable()
    .optional()
    .describe(
      "The subscription's description, meant to be displayable to the customer. Maximum length is 500 characters."
    ),
  invoice_settings: SubscriptionInvoiceSettingsSchema.optional().describe(
    'All invoices will be billed using the specified settings.'
  ),
  metadata: MetadataSchema,
  off_session: z
    .boolean()
    .optional()
    .describe(
      'Indicates if a customer is on or off-session while an invoice payment is attempted.'
    ),
  on_behalf_of: z
    .string()
    .nullable()
    .optional()
    .describe(
      "The account on behalf of which to charge, for each of the subscription's invoices."
    ),
  payment_settings: SubscriptionPaymentSettingsSchema.optional().describe(
    'Payment settings to pass to invoices created by the subscription.'
  ),
  pending_invoice_item_interval:
    SubscriptionPendingInvoiceItemIntervalSchema.nullable()
      .optional()
      .describe(
        'Specifies an interval for how often to bill for any pending invoice items.'
      ),
  trial_end: SubscriptionTrialEndSchema.optional().describe(
    'Unix timestamp representing the end of the trial period the customer gets before being charged for the first time. Can also be the string `now` to end the trial immediately. Mutually exclusive with `trial_from_plan=true`.'
  ),
  trial_from_plan: z
    .boolean()
    .optional()
    .describe(
      "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed."
    ),
  trial_settings: SubscriptionTrialSettingsSchema.optional().describe(
    'Settings related to subscription trials.'
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Create Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating a Subscription.
 * Creates a new subscription on an existing customer. Each customer can have up to 500 active
 * or scheduled subscriptions.
 * @see https://docs.stripe.com/api/subscriptions/create
 */
export const CreateSubscriptionSchema = z
  .object({
    ...SubscriptionWritableFields,
    items: z
      .array(SubscriptionCreateItemSchema)
      .min(1)
      .max(20)
      .describe(
        'A list of up to 20 subscription items, each with an attached price.'
      ),
    backdate_start_date: z
      .number()
      .int()
      .optional()
      .describe(
        "A past timestamp to backdate the subscription's start date to. If set, the first invoice reflects a prorated amount between the backdate and now. Can be combined with a trial period."
      ),
    billing_cycle_anchor: z
      .number()
      .int()
      .optional()
      .describe(
        "A future timestamp to anchor the subscription's billing cycle. Mutually exclusive with `billing_cycle_anchor_config`."
      ),
    billing_cycle_anchor_config:
      SubscriptionBillingCycleAnchorConfigSchema.optional().describe(
        'Mutually exclusive with `billing_cycle_anchor`. Only valid with monthly and yearly price intervals. When provided, the billing cycle anchor is set to the next occurrence of the day of month at the hour, minute, and second UTC.'
      ),
    billing_mode: SubscriptionBillingModeSchema.optional().describe(
      'Controls how prorations and invoices for subscriptions are calculated and orchestrated.'
    ),
    billing_schedules: z
      .array(SubscriptionBillingScheduleSchema)
      .optional()
      .describe(
        `${BILLING_SCHEDULES_DESCRIPTION} Each schedule requires \`bill_until\`.`
      ),
    billing_thresholds: SubscriptionBillingThresholdsSchema.optional().describe(
      BILLING_THRESHOLDS_DESCRIPTION
    ),
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .optional()
      .describe(CURRENCY_DESCRIPTION),
    customer: z.string().max(500).optional().meta({
      description: 'The ID of the customer to subscribe.',
      'x-zoneless-required': 'Required unless customer_account is provided',
    }),
    customer_account: z.string().optional().meta({
      description:
        'The ID of the account representing the customer to subscribe.',
      'x-zoneless-required': 'Required unless customer is provided',
    }),
    default_tax_rates: z
      .array(z.string())
      .optional()
      .describe(DEFAULT_TAX_RATES_DESCRIPTION),
    discounts: z
      .array(InvoiceItemDiscountSchema)
      .optional()
      .describe(DISCOUNTS_DESCRIPTION),
    payment_behavior:
      SubscriptionCreatePaymentBehaviorSchema.optional().describe(
        'Only applies when `collection_method` is `charge_automatically`. Controls how to handle the initial payment. `allow_incomplete` creates the subscription in `incomplete` status if the first payment fails. `default_incomplete` creates it in `incomplete` status if the first payment requires action or fails. `error_if_incomplete` returns an HTTP 402 error if the first payment fails.'
      ),
    proration_behavior:
      SubscriptionCreateProrationBehaviorSchema.optional().describe(
        'Determines how to handle prorations when `billing_cycle_anchor` is set or when the subscription start date is backdated. Defaults to `create_prorations`.'
      ),
    transfer_data: SubscriptionTransferDataSchema.optional().describe(
      TRANSFER_DATA_DESCRIPTION
    ),
    trial_period_days: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'Integer representing the number of trial period days before the customer is charged for the first time. Mutually exclusive with `trial_end`.'
      ),
  })
  .merge(ExpandableSchema)
  .refine((data) => !!data.customer || !!data.customer_account, {
    message: 'Either `customer` or `customer_account` is required',
  })
  .refine((data) => !(data.customer && data.customer_account), {
    message: 'Only one of `customer` or `customer_account` may be specified',
  })
  .refine(
    (data) => !(data.billing_cycle_anchor && data.billing_cycle_anchor_config),
    {
      message:
        'Only one of `billing_cycle_anchor` or `billing_cycle_anchor_config` may be specified',
    }
  )
  .refine(
    (data) => !(data.trial_end !== undefined && data.trial_from_plan === true),
    {
      message:
        'Setting `trial_from_plan` to `true` together with `trial_end` is not allowed',
    }
  );

export type CreateSubscriptionInput = z.infer<typeof CreateSubscriptionSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating a Subscription.
 * Updates an existing subscription to match the specified parameters. When changing prices
 * or quantities, prorations are created by default.
 * @see https://docs.stripe.com/api/subscriptions/update
 */
export const UpdateSubscriptionSchema = z
  .object({
    ...SubscriptionWritableFields,
    billing_cycle_anchor:
      SubscriptionUpdateBillingCycleAnchorSchema.optional().describe(
        "Either `now` or `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC)."
      ),
    billing_schedules: z
      .array(SubscriptionUpdateBillingScheduleSchema)
      .optional()
      .describe(BILLING_SCHEDULES_DESCRIPTION),
    billing_thresholds: z
      .union([SubscriptionBillingThresholdsSchema, z.literal('')])
      .optional()
      .describe(
        `${BILLING_THRESHOLDS_DESCRIPTION} Pass an empty string to remove previously-defined thresholds.`
      ),
    cancellation_details:
      SubscriptionCancellationDetailsSchema.optional().describe(
        'Details about why this subscription was cancelled.'
      ),
    default_tax_rates: z
      .union([z.array(z.string()), z.literal('')])
      .optional()
      .describe(
        `${DEFAULT_TAX_RATES_DESCRIPTION} Pass an empty string to remove previously-defined tax rates.`
      ),
    discounts: z
      .union([z.array(InvoiceItemDiscountSchema), z.literal('')])
      .optional()
      .describe(
        `${DISCOUNTS_DESCRIPTION} Pass an empty string to clear the subscription's discounts. An empty array leaves discounts unchanged; a populated array overwrites them.`
      ),
    items: z
      .array(SubscriptionUpdateItemSchema)
      .max(20)
      .optional()
      .describe(
        'A list of up to 20 subscription items, each with an attached price. Include an `id` to update an existing item, or omit it to create a new one. Set `deleted` to remove an item.'
      ),
    pause_collection: z
      .union([SubscriptionPauseCollectionSchema, z.literal('')])
      .optional()
      .describe(
        'If specified, payment collection for this subscription is paused. Pass an empty string to resume payment collection.'
      ),
    payment_behavior: SubscriptionPaymentBehaviorSchema.optional().describe(
      'Use `allow_incomplete` to create pending updates when the latest invoice payment fails, or `pending_if_incomplete` to keep the update pending until payment succeeds.'
    ),
    proration_behavior: SubscriptionProrationBehaviorSchema.optional().describe(
      'Determines how to handle prorations when the billing cycle changes or when items are updated.'
    ),
    proration_date: z
      .number()
      .int()
      .optional()
      .describe(
        'If set, the proration is calculated as though the subscription was updated at the given time.'
      ),
    transfer_data: z
      .union([SubscriptionTransferDataSchema, z.literal('')])
      .optional()
      .describe(`${TRANSFER_DATA_DESCRIPTION} Pass an empty string to unset.`),
  })
  .merge(ExpandableSchema)
  .refine(
    (data) => !(data.trial_end !== undefined && data.trial_from_plan === true),
    {
      message:
        'Setting `trial_from_plan` to `true` together with `trial_end` is not allowed',
    }
  );

export type UpdateSubscriptionInput = z.infer<typeof UpdateSubscriptionSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving a Subscription.
 * @see https://docs.stripe.com/api/subscriptions/retrieve
 */
export const RetrieveSubscriptionSchema = ExpandableSchema;
export type RetrieveSubscriptionInput = z.infer<
  typeof RetrieveSubscriptionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Subscriptions Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Status filter for listing subscriptions. Includes subscription statuses plus
 * special values `all` and `ended`.
 * @see https://docs.stripe.com/api/subscriptions/list#list_subscriptions-status
 */
export const ListSubscriptionsStatusSchema = z.enum([
  'active',
  'all',
  'canceled',
  'ended',
  'incomplete',
  'incomplete_expired',
  'past_due',
  'paused',
  'trialing',
  'unpaid',
]);

const SubscriptionFilterFields = {
  automatic_tax: z
    .object({
      enabled: z
        .boolean()
        .describe(
          'Only return subscriptions with this automatic tax enabled value.'
        ),
    })
    .optional()
    .describe('Filter subscriptions by automatic tax settings.'),
  collection_method: z
    .enum(COLLECTION_METHOD_VALUES)
    .optional()
    .describe('The collection method of the subscriptions to retrieve.'),
  customer: z
    .string()
    .optional()
    .describe('The ID of the customer whose subscriptions will be retrieved.'),
  customer_account: z
    .string()
    .optional()
    .describe(
      'The ID of the account representing the customer whose subscriptions will be retrieved.'
    ),
  price: z
    .string()
    .optional()
    .describe('Filter for subscriptions that contain this recurring price ID.'),
  status: ListSubscriptionsStatusSchema.optional().describe(
    'The status of the subscriptions to retrieve. By default, returns non-canceled subscriptions. Pass `canceled` to list canceled subscriptions, or `all` to list every subscription.'
  ),
  test_clock: z
    .string()
    .optional()
    .describe(
      'Filter for subscriptions associated with the specified test clock.'
    ),
};

/**
 * Schema for listing Subscriptions.
 * By default, returns subscriptions that have not been canceled. Pass
 * `status=canceled` (or `all` / `ended`) to include canceled subscriptions.
 * @see https://docs.stripe.com/api/subscriptions/list
 */
export const ListSubscriptionsSchema = z
  .object({
    ...SubscriptionFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return subscriptions that were created during the given date interval.'
    ),
    current_period_end: CreatedFilterSchema.optional().describe(
      "A filter on the list based on the subscription's `current_period_end` field."
    ),
    current_period_start: CreatedFilterSchema.optional().describe(
      "A filter on the list based on the subscription's `current_period_start` field."
    ),
  })
  .merge(ExpandableSchema);

export type ListSubscriptionsInput = z.infer<typeof ListSubscriptionsSchema>;

export const ListSubscriptionsFiltersSchema = z.object(
  SubscriptionFilterFields
);
export type ListSubscriptionsFiltersInput = z.infer<
  typeof ListSubscriptionsFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Cancel Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for canceling a Subscription.
 * Cancels a customer's subscription immediately. The customer won't be charged again.
 * After it's canceled, the subscription is largely immutable — you can still update
 * its metadata and `cancellation_details`.
 * @see https://docs.stripe.com/api/subscriptions/cancel
 */
export const CancelSubscriptionSchema = z
  .object({
    cancellation_details:
      SubscriptionCancellationDetailsSchema.optional().describe(
        'Details about why this subscription was cancelled.'
      ),
    invoice_now: z
      .boolean()
      .optional()
      .describe(
        'Generate a final invoice that invoices for any un-invoiced metered usage and new/pending proration invoice items. Defaults to `false`.'
      ),
    prorate: z
      .boolean()
      .optional()
      .describe(
        'Generate a prorated invoice for the remaining portion of the subscription period. Defaults to `false`.'
      ),
  })
  .merge(ExpandableSchema);

export type CancelSubscriptionInput = z.infer<typeof CancelSubscriptionSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Migrate Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Billing mode for migrating a subscription. Only `flexible` is supported — this upgrades
 * an existing subscription's billing_mode from classic.
 * @see https://docs.stripe.com/api/subscriptions/migrate#migrate_subscription-billing_mode
 */
export const MigrateSubscriptionBillingModeSchema = z.object({
  type: z.literal('flexible').describe('Must be `flexible` when migrating.'),
  flexible: BillingModeFlexibleSchema,
});

/**
 * Schema for migrating a Subscription.
 * Upgrades the `billing_mode` of an existing subscription to `flexible`.
 * @see https://docs.stripe.com/api/subscriptions/migrate
 */
export const MigrateSubscriptionSchema = z
  .object({
    billing_mode: MigrateSubscriptionBillingModeSchema.describe(
      "Controls how prorations and invoices for subscriptions are calculated and orchestrated. Use this endpoint to upgrade a subscription's billing mode to `flexible`."
    ),
  })
  .merge(ExpandableSchema);

export type MigrateSubscriptionInput = z.infer<
  typeof MigrateSubscriptionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Resume Subscription Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for resuming a Subscription.
 * Initiates resumption of a paused subscription, optionally resetting the billing cycle
 * anchor and creating prorations. Only available for subscriptions with
 * `collection_method=charge_automatically`.
 * @see https://docs.stripe.com/api/subscriptions/resume
 */
export const ResumeSubscriptionSchema = z
  .object({
    billing_cycle_anchor:
      SubscriptionUpdateBillingCycleAnchorSchema.optional().describe(
        "Either `now` or `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC). The default is `now`."
      ),
    proration_behavior: SubscriptionProrationBehaviorSchema.optional().describe(
      'Determines how to handle prorations when resuming the subscription.'
    ),
    proration_date: z
      .number()
      .int()
      .optional()
      .describe(
        'If set, the proration is calculated as though the subscription was resumed at the given time.'
      ),
  })
  .merge(ExpandableSchema);

export type ResumeSubscriptionInput = z.infer<typeof ResumeSubscriptionSchema>;
