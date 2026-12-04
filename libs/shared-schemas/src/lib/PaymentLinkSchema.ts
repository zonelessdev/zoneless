import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import {
  CheckoutSessionAdjustableQuantitySchema,
  CheckoutSessionAfterCompletionSchema,
  CheckoutSessionAutomaticTaxSchema,
  CheckoutSessionConsentCollectionSchema,
  CheckoutSessionCustomFieldSchema,
  CheckoutSessionCustomTextSchema,
  CheckoutSessionInvoiceCreationSchema,
  CheckoutSessionNameCollectionSchema,
  CheckoutSessionOptionalItemSchema,
  CheckoutSessionPhoneNumberCollectionSchema,
  CheckoutSessionPriceDataSchema,
  CheckoutSessionShippingAddressCollectionSchema,
  CheckoutSessionTaxIdCollectionSchema,
  CheckoutSessionTransferDataSchema,
} from './CheckoutSessionSchema';
import { PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const ADJUSTABLE_QUANTITY_DESCRIPTION =
  "When set, provides configuration for this item's quantity to be adjusted by the customer during checkout.";

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

const PaymentLinkLineItemSchema = z
  .object({
    quantity: z
      .number()
      .int()
      .nonnegative()
      .describe('The quantity of the line item being purchased.'),
    adjustable_quantity:
      CheckoutSessionAdjustableQuantitySchema.optional().describe(
        ADJUSTABLE_QUANTITY_DESCRIPTION
      ),
    price: z
      .string()
      .optional()
      .describe(
        'The ID of the Price object. One of `price` or `price_data` is required.'
      ),
    price_data: CheckoutSessionPriceDataSchema.optional().describe(
      'Data used to generate a new Price object inline for this line item.'
    ),
  })
  .refine((lineItem) => !!lineItem.price || !!lineItem.price_data, {
    message: 'Either `price` or `price_data` is required for each line item',
  });

/** PaymentIntent parameters that can be set on create and changed on update. */
const PaymentIntentDataUpdatableFields = {
  description: z
    .string()
    .nullable()
    .optional()
    .describe(
      'An arbitrary string attached to the object. Often useful for displaying to users.'
    ),
  metadata: z
    .record(z.string(), z.string())
    .optional()
    .describe(
      'Set of key-value pairs that will set metadata on Payment Intents generated from this payment link.'
    ),
  statement_descriptor: z
    .string()
    .max(22)
    .nullable()
    .optional()
    .describe(
      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters.'
    ),
  statement_descriptor_suffix: z
    .string()
    .nullable()
    .optional()
    .describe(
      'Suffix retained for API compatibility with statement descriptors.'
    ),
  transfer_group: z
    .string()
    .nullable()
    .optional()
    .describe(
      'A string that identifies the resulting payment as part of a group.'
    ),
};

/**
 * A subset of parameters passed to PaymentIntent creation for Checkout Sessions in
 * `payment` mode created by this payment link.
 */
const PaymentLinkPaymentIntentDataSchema = z.object({
  ...PaymentIntentDataUpdatableFields,
  capture_method: z
    .enum(['automatic', 'automatic_async', 'manual'])
    .optional()
    .describe("Controls when funds are captured from the customer's account."),
  setup_future_usage: z
    .enum(['off_session', 'on_session'])
    .optional()
    .describe(
      'Indicates that you intend to make future payments with the payment method collected during checkout.'
    ),
});

/**
 * Payment-method-specific configuration.
 * @remarks Stripe's documented Payment Link options here are card brand restrictions.
 * Zoneless only accepts USDC wallet payments; the `card` bag is retained for API parity,
 * and `crypto` is exposed to match Checkout Session payment method options.
 */
const PaymentLinkPaymentMethodOptionsSchema = z.object({
  card: z
    .object({
      restrictions: z
        .object({
          brands_blocked: z
            .array(
              z.enum([
                'american_express',
                'discover_global_network',
                'mastercard',
                'visa',
              ])
            )
            .optional()
            .describe('The card brands to block.'),
        })
        .optional()
        .describe('Restrictions to apply to the card payment method.'),
    })
    .optional()
    .describe(
      'Configuration for `card` payment methods, retained for API parity.'
    ),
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
    .describe(
      'Configuration applied to crypto (USDC wallet) payment attempts.'
    ),
});

const PaymentLinkRestrictionsSchema = z.object({
  completed_sessions: z
    .object({
      limit: z
        .number()
        .int()
        .positive()
        .describe(
          'The maximum number of checkout sessions that can be completed for this restriction.'
        ),
    })
    .describe('Configuration for the `completed_sessions` restriction type.'),
});

const PaymentLinkShippingOptionSchema = z.object({
  shipping_rate: z
    .string()
    .optional()
    .describe('The ID of the Shipping Rate to use for this shipping option.'),
});

/** Subscription configuration that can be set on create and changed on update. */
const SubscriptionDataUpdatableFields = {
  invoice_settings: z
    .object({
      issuer: z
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
        .optional()
        .describe('The connected account that issues the invoice.'),
    })
    .optional()
    .describe('All invoices will be billed using the specified settings.'),
  metadata: z
    .record(z.string(), z.string())
    .optional()
    .describe(
      'Set of key-value pairs that will set metadata on Subscriptions generated from this payment link.'
    ),
  trial_period_days: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'Integer representing the number of trial period days before the customer is charged for the first time. Must be at least 1.'
    ),
  trial_settings: z
    .object({
      end_behavior: z
        .object({
          missing_payment_method: z
            .enum(['cancel', 'create_invoice', 'pause'])
            .describe(
              'Indicates how the subscription should change when the trial ends if the customer did not provide a payment method.'
            ),
        })
        .describe('Defines how the subscription behaves when the trial ends.'),
    })
    .optional()
    .describe('Settings related to subscription trials.'),
};

/**
 * Configuration data used when creating a subscription from this payment link.
 * There must be at least one line item with a recurring price to use subscription_data.
 */
const PaymentLinkSubscriptionDataSchema = z.object({
  ...SubscriptionDataUpdatableFields,
  description: z
    .string()
    .max(500)
    .optional()
    .describe(
      "The subscription's description, meant to be displayable to the customer. Up to 500 characters."
    ),
});

/** Parameters accepted when both creating and updating a payment link. */
const PaymentLinkWritableFields = {
  after_completion: CheckoutSessionAfterCompletionSchema.optional().describe(
    'Behavior after the purchase is complete.'
  ),
  allow_promotion_codes: z
    .boolean()
    .optional()
    .describe('Enables user redeemable promotion codes.'),
  automatic_tax: CheckoutSessionAutomaticTaxSchema.optional().describe(
    'Configuration for automatic tax collection.'
  ),
  billing_address_collection: z
    .enum(['auto', 'required'])
    .optional()
    .describe(
      "Configuration for collecting the customer's billing address. Defaults to `auto`."
    ),
  custom_fields: z
    .array(CheckoutSessionCustomFieldSchema)
    .max(3)
    .nullable()
    .optional()
    .describe(
      'Collect additional information from your customer using custom fields. Up to 3 fields are supported.'
    ),
  custom_text: CheckoutSessionCustomTextSchema.optional().describe(
    'Display additional text for your customers using custom text.'
  ),
  customer_creation: z
    .enum(['always', 'if_required'])
    .optional()
    .describe(
      'Configures whether Checkout Sessions created by this payment link create a Customer.'
    ),
  inactive_message: z
    .string()
    .max(500)
    .nullable()
    .optional()
    .describe(
      'The custom message displayed to a customer when a payment link is no longer active. Up to 500 characters.'
    ),
  invoice_creation: CheckoutSessionInvoiceCreationSchema.optional().describe(
    'Generate a post-purchase Invoice for one-time payments.'
  ),
  metadata: MetadataSchema,
  name_collection: CheckoutSessionNameCollectionSchema.nullable()
    .optional()
    .describe("Controls settings applied for collecting the customer's name."),
  optional_items: z
    .array(CheckoutSessionOptionalItemSchema)
    .max(10)
    .nullable()
    .optional()
    .describe(
      'A list of optional items the customer can add to their order at checkout. Maximum of 10 optional items, and a maximum of 20 combined line items and optional items.'
    ),
  payment_method_collection: z
    .enum(['always', 'if_required'])
    .optional()
    .describe(
      'Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout does not collect a payment method when the total due is 0. Can only be set in subscription mode. Defaults to `always`.'
    ),
  payment_method_options: PaymentLinkPaymentMethodOptionsSchema.nullable()
    .optional()
    .describe('Payment-method-specific configuration.'),
  payment_method_types: z
    .array(z.enum(['crypto']))
    .nullable()
    .optional()
    .describe(
      'The list of payment method types that customers can use. Defaults to your payment method settings when omitted.'
    ),
  phone_number_collection:
    CheckoutSessionPhoneNumberCollectionSchema.optional().describe(
      'Controls phone number collection settings during checkout.'
    ),
  restrictions: PaymentLinkRestrictionsSchema.nullable()
    .optional()
    .describe('Settings that restrict the usage of a payment link.'),
  shipping_address_collection:
    CheckoutSessionShippingAddressCollectionSchema.nullable()
      .optional()
      .describe(
        "Configuration for collecting the customer's shipping address."
      ),
  submit_type: z
    .enum(['auto', 'book', 'donate', 'pay', 'subscribe'])
    .optional()
    .describe(
      'Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button.'
    ),
  tax_id_collection: CheckoutSessionTaxIdCollectionSchema.optional().describe(
    'Controls tax ID collection during checkout.'
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Payment Link Schema
// ─────────────────────────────────────────────────────────────────────────────

export const RetrievePaymentLinkSchema = ExpandableSchema;
export type RetrievePaymentLinkInput = z.infer<
  typeof RetrievePaymentLinkSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Create Payment Link Schema
// ─────────────────────────────────────────────────────────────────────────────

const PAYMENT_INTENT_DATA_DESCRIPTION =
  'A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.';
const SUBSCRIPTION_DATA_DESCRIPTION =
  'When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use `subscription_data`.';

/**
 * Schema for creating a payment link.
 * @see https://docs.stripe.com/api/payment_links/payment_links/create
 */
export const CreatePaymentLinkSchema = z
  .object({
    ...PaymentLinkWritableFields,
    line_items: z
      .array(PaymentLinkLineItemSchema)
      .min(1)
      .max(20)
      .describe(
        'The line items representing what is being sold. Up to 20 line items are supported.'
      ),
    application_fee_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account. Can only be applied when there are no line items with recurring prices."
      ),
    application_fee_percent: z
      .number()
      .min(0)
      .max(100)
      .optional()
      .describe(
        "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account. There must be at least 1 line item with a recurring price to use this field."
      ),
    consent_collection:
      CheckoutSessionConsentCollectionSchema.optional().describe(
        'Configure fields to gather active consent from customers.'
      ),
    currency: z
      .string()
      .min(1)
      .max(4)
      .optional()
      .describe(
        "Currency code, in lowercase. Must be supported by each line item's price. Defaults to `usdc`."
      ),
    managed_payments: z
      .object({
        enabled: z
          .boolean()
          .optional()
          .describe('Set to `true` to enable Managed Payments.'),
      })
      .optional()
      .describe(
        'Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions.'
      ),
    on_behalf_of: z
      .string()
      .optional()
      .describe('The account on behalf of which to charge.'),
    payment_intent_data: PaymentLinkPaymentIntentDataSchema.optional().describe(
      PAYMENT_INTENT_DATA_DESCRIPTION
    ),
    shipping_options: z
      .array(PaymentLinkShippingOptionSchema)
      .optional()
      .describe(
        'The shipping rate options to apply to Checkout Sessions created by this payment link.'
      ),
    subscription_data: PaymentLinkSubscriptionDataSchema.optional().describe(
      SUBSCRIPTION_DATA_DESCRIPTION
    ),
    transfer_data: CheckoutSessionTransferDataSchema.optional().describe(
      'The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.'
    ),
  })
  .merge(ExpandableSchema)
  .refine(
    (paymentLink) =>
      (paymentLink.line_items.length ?? 0) +
        (paymentLink.optional_items?.length ?? 0) <=
      20,
    {
      message:
        'Combined `line_items` and `optional_items` must not exceed 20 items',
      path: ['optional_items'],
    }
  );

export type CreatePaymentLinkInput = z.infer<typeof CreatePaymentLinkSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Payment Link Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * To update an existing line item, specify its `id` along with the fields to change.
 * New line items cannot be added via update — use create with `price` / `price_data`.
 */
const UpdatePaymentLinkLineItemSchema = z.object({
  id: z
    .string()
    .min(1)
    .describe('The ID of an existing line item on the payment link.'),
  adjustable_quantity:
    CheckoutSessionAdjustableQuantitySchema.optional().describe(
      ADJUSTABLE_QUANTITY_DESCRIPTION
    ),
  quantity: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe('The quantity of the line item being purchased.'),
});

/**
 * Updatable PaymentIntent parameters for Checkout Sessions created by this payment link.
 * Narrower than create — capture_method and setup_future_usage are not updatable.
 */
const UpdatePaymentLinkPaymentIntentDataSchema = z.object(
  PaymentIntentDataUpdatableFields
);

/**
 * Updatable subscription configuration for this payment link.
 * Narrower than create — description is not updatable.
 */
const UpdatePaymentLinkSubscriptionDataSchema = z.object(
  SubscriptionDataUpdatableFields
);

/**
 * Schema for updating a payment link.
 * @see https://docs.stripe.com/api/payment_links/payment_links/update
 */
export const UpdatePaymentLinkSchema = z
  .object({
    ...PaymentLinkWritableFields,
    active: z
      .boolean()
      .optional()
      .describe(
        "Whether the payment link's `url` is active. If `false`, customers visiting the URL see a page saying that the link has been deactivated."
      ),
    line_items: z
      .array(UpdatePaymentLinkLineItemSchema)
      .max(20)
      .optional()
      .describe(
        'The line items representing what is being sold. To update an existing line item, specify its `id` along with the fields to change. New line items cannot be added via update. Up to 20 line items are supported.'
      ),
    payment_intent_data:
      UpdatePaymentLinkPaymentIntentDataSchema.optional().describe(
        PAYMENT_INTENT_DATA_DESCRIPTION
      ),
    subscription_data:
      UpdatePaymentLinkSubscriptionDataSchema.optional().describe(
        SUBSCRIPTION_DATA_DESCRIPTION
      ),
  })
  .merge(ExpandableSchema);

export type UpdatePaymentLinkInput = z.infer<typeof UpdatePaymentLinkSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// List Payment Links Schema
// ─────────────────────────────────────────────────────────────────────────────

const PaymentLinkFilterFields = {
  active: z
    .boolean()
    .optional()
    .describe(
      'Only return payment links that are active or inactive (for example, pass `false` to list all inactive payment links).'
    ),
};

/**
 * Schema for listing payment links.
 * @see https://docs.stripe.com/api/payment_links/payment_links/list
 */
export const ListPaymentLinksSchema = z
  .object({ ...PaymentLinkFilterFields, ...PaginationFields })
  .merge(ExpandableSchema);

export type ListPaymentLinksInput = z.infer<typeof ListPaymentLinksSchema>;

export const ListPaymentLinksFiltersSchema = z.object(PaymentLinkFilterFields);
export type ListPaymentLinksFiltersInput = z.infer<
  typeof ListPaymentLinksFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Payment Link Line Items Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for listing a payment link's line items.
 * @see https://docs.stripe.com/api/payment_links/payment_links/line_items
 */
export const ListPaymentLinkLineItemsSchema = z
  .object(PaginationFields)
  .merge(ExpandableSchema);

export type ListPaymentLinkLineItemsInput = z.infer<
  typeof ListPaymentLinkLineItemsSchema
>;
