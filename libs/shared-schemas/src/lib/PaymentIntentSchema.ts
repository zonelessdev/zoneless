import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { AddressSchema, ShippingSchema } from './AddressSchema';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const NO_EFFECT = 'Accepted for API compatibility; it currently has no effect.';
const AMOUNT_DESCRIPTION =
  'Amount intended to be collected by this PaymentIntent. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.';
const TRANSFER_AMOUNT_DESCRIPTION =
  'The amount transferred automatically when the payment succeeds. Capped at the total transaction amount. If omitted, the full amount is transferred.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @remarks Stripe's line-item `payment_method_options` also define card, card_present,
 * klarna, and paypal commodity/category bags. Those are fiat-rail specific and omitted.
 */
const PaymentIntentAmountDetailsSchema = z.object({
  discount_amount: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'The total discount applied on the transaction, in the smallest currency unit. An integer greater than 0. Mutually exclusive with per-line-item `discount_amount`.'
    ),
  enforce_arithmetic_validation: z
    .boolean()
    .optional()
    .describe(
      'Set to `false` to return arithmetic validation errors in the response without failing the request. Omit or set to `true` to return a 400 error when validation fails.'
    ),
  line_items: z
    .array(
      z.object({
        product_name: z
          .string()
          .min(1)
          .max(1024)
          .describe(
            'The product name of the line item. At most 1024 characters.'
          ),
        quantity: z
          .number()
          .int()
          .positive()
          .describe('The quantity of items. An integer greater than 0.'),
        unit_cost: z
          .number()
          .int()
          .nonnegative()
          .describe(
            'The unit cost of the line item in the smallest currency unit. An integer greater than or equal to 0.'
          ),
        discount_amount: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            'The discount applied on this line item in the smallest currency unit. Mutually exclusive with top-level `amount_details.discount_amount`.'
          ),
        product_code: z
          .string()
          .max(12)
          .optional()
          .describe(
            'The product code of the line item, such as an SKU. At most 12 characters.'
          ),
        tax: z
          .object({
            total_tax_amount: z
              .number()
              .int()
              .nonnegative()
              .describe(
                'The total amount of tax on this line item in the smallest currency unit. Mutually exclusive with top-level `amount_details.tax.total_tax_amount`.'
              ),
          })
          .optional()
          .describe('Contains information about the tax on the item.'),
        unit_of_measure: z
          .string()
          .max(12)
          .optional()
          .describe(
            'A unit of measure for the line item, such as gallons or meters. At most 12 characters.'
          ),
      })
    )
    .max(200)
    .optional()
    .describe(
      'A list of line items for the PaymentIntent. Maximum of 200 line items.'
    ),
  shipping: z
    .object({
      amount: z
        .number()
        .int()
        .nonnegative()
        .optional()
        .describe('The cost of shipping in the smallest currency unit.'),
      from_postal_code: z
        .string()
        .max(10)
        .optional()
        .describe(
          'Postal code of where the good is being shipped from. At most 10 characters.'
        ),
      to_postal_code: z
        .string()
        .max(10)
        .optional()
        .describe(
          'Postal code of where the good is being shipped to. At most 10 characters.'
        ),
    })
    .optional()
    .describe('Contains information about the shipping portion of the amount.'),
  tax: z
    .object({
      total_tax_amount: z
        .number()
        .int()
        .nonnegative()
        .describe(
          'The total amount of tax on the transaction in the smallest currency unit. Mutually exclusive with per-line-item tax amounts.'
        ),
    })
    .optional()
    .describe('Contains information about the tax portion of the amount.'),
});

const PaymentIntentAutomaticPaymentMethodsSchema = z.object({
  enabled: z.boolean().describe('Whether this feature is enabled.'),
  allow_redirects: z
    .enum(['always', 'never'])
    .optional()
    .describe(
      'Controls whether this PaymentIntent accepts redirect-based payment methods. Defaults to `always`.'
    ),
});

const PaymentIntentHooksSchema = z.object({
  inputs: z
    .object({
      tax: z
        .object({
          calculation: z.string().min(1).describe('The TaxCalculation ID.'),
        })
        .optional()
        .describe('Tax arguments for automations.'),
    })
    .optional()
    .describe('Arguments passed into automations.'),
});

const PaymentIntentMandateDataSchema = z.object({
  customer_acceptance: z
    .object({
      type: z
        .enum(['online', 'offline'])
        .describe(
          'The type of customer acceptance information included with the mandate. One of `online` or `offline`.'
        ),
      accepted_at: z
        .number()
        .int()
        .positive()
        .optional()
        .describe('The time at which the customer accepted the mandate.'),
      offline: z
        .object({})
        .optional()
        .describe('Details of a mandate accepted offline. Takes no fields.'),
      online: z
        .object({
          ip_address: z
            .string()
            .min(1)
            .describe(
              'The IP address from which the mandate was accepted by the customer.'
            ),
          user_agent: z
            .string()
            .min(1)
            .describe(
              'The user agent of the browser from which the mandate was accepted by the customer.'
            ),
        })
        .optional()
        .describe('Details of a mandate accepted online.'),
    })
    .describe("Details about the customer's acceptance of the mandate."),
});

const PaymentIntentPaymentDetailsSchema = z.object({
  customer_reference: z
    .string()
    .optional()
    .describe('A unique value to identify the customer.'),
  order_reference: z
    .string()
    .optional()
    .describe(
      'A unique value assigned by the business to identify the transaction.'
    ),
});

/**
 * @remarks Stripe defines 40+ per-type hashes here (acss_debit, card, klarna, etc.).
 * Zoneless only accepts USDC wallet payments, so only the `crypto` bag is exposed.
 */
const PaymentIntentPaymentMethodDataSchema = z.object({
  type: z
    .enum(['crypto'])
    .optional()
    .describe('The type of the PaymentMethod. Use `crypto`.'),
  allow_redisplay: z
    .enum(['always', 'limited', 'unspecified'])
    .optional()
    .describe(
      `Indicates whether this payment method can be shown again to its customer in a checkout flow. ${NO_EFFECT}`
    ),
  billing_details: z
    .object({
      address: AddressSchema.optional().describe('Billing address.'),
      email: z.string().email().max(800).optional().describe('Email address.'),
      name: z.string().optional().describe('Full name.'),
      phone: z
        .string()
        .optional()
        .describe('Billing phone number (including extension).'),
      tax_id: z.string().optional().describe('Taxpayer identification number.'),
    })
    .optional()
    .describe('Billing information associated with the PaymentMethod.'),
  crypto: z
    .object({})
    .optional()
    .describe('Options for a `crypto` PaymentMethod. Takes no fields.'),
  metadata: MetadataSchema,
  shared_payment_granted_token: z
    .string()
    .optional()
    .describe('ID of a granted shared payment token to pay with.'),
});

/**
 * @remarks Stripe defines 40+ per-payment-method-type option bags here. Zoneless only
 * accepts USDC wallet payments, so only the `crypto` option bag is exposed.
 */
const PaymentIntentPaymentMethodOptionsSchema = z.object({
  crypto: z
    .object({
      setup_future_usage: z
        .enum(['none'])
        .optional()
        .describe(
          "Indicates that you intend to make future payments with this PaymentIntent's payment method. Use `none` to override a top-level `setup_future_usage` value for this payment method."
        ),
    })
    .optional()
    .describe(
      "If this PaymentIntent's `payment_method_types` includes `crypto`, this hash contains configuration applied to each payment attempt of that type."
    ),
});

const PaymentIntentRadarOptionsSchema = z.object({
  session: z
    .string()
    .optional()
    .describe(
      'A session snapshot of browser and device details used for risk assessment.'
    ),
});

const TransferDataDetailFields = {
  amount: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(TRANSFER_AMOUNT_DESCRIPTION),
  description: z
    .string()
    .optional()
    .describe('An arbitrary string attached to the transfer.'),
  metadata: z
    .record(z.string(), z.string())
    .optional()
    .describe('Set of key-value pairs attached to the transfer.'),
  payment_data: z
    .object({
      description: z
        .string()
        .optional()
        .describe('An arbitrary string attached to the destination payment.'),
      metadata: z
        .record(z.string(), z.string())
        .optional()
        .describe(
          'Set of key-value pairs attached to the destination payment.'
        ),
    })
    .optional()
    .describe('Data used to populate the destination payment.'),
};

const PaymentIntentTransferDataSchema = z.object({
  destination: z
    .string()
    .min(1)
    .describe(
      'If specified, successful payments are attributed to the destination account for tax reporting, and funds are transferred to that account after payment success.'
    ),
  ...TransferDataDetailFields,
});

/** Update omits `destination`; it can only be set at create time. */
const PaymentIntentUpdateTransferDataSchema = z.object(
  TransferDataDetailFields
);

/** Parameters accepted when both creating and updating a PaymentIntent. */
const PaymentIntentWritableFields = {
  amount_details: PaymentIntentAmountDetailsSchema.optional().describe(
    'Provides industry-specific information about the amount.'
  ),
  application_fee_amount: z
    .number()
    .int()
    .nonnegative()
    .nullable()
    .optional()
    .describe(
      "The amount of the application fee (if any) that will be applied to the payment and transferred to the application owner's account. Capped at the total amount captured."
    ),
  capture_method: z
    .enum(['automatic', 'automatic_async', 'manual'])
    .optional()
    .describe(
      "Controls when funds are captured from the customer's account. `automatic` captures when the customer authorizes the payment. `automatic_async` (the default) captures asynchronously on authorization. `manual` places a hold and captures later."
    ),
  customer: z
    .string()
    .optional()
    .describe(
      'ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent.'
    ),
  customer_account: z
    .string()
    .optional()
    .describe(
      'ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.'
    ),
  description: z
    .string()
    .nullable()
    .optional()
    .describe(
      'An arbitrary string attached to the object. Often useful for displaying to users.'
    ),
  excluded_payment_method_types: z
    .array(z.string())
    .optional()
    .describe(
      'The list of payment method types to exclude from use with this payment.'
    ),
  hooks: PaymentIntentHooksSchema.optional().describe(
    'Automations to run during the PaymentIntent lifecycle.'
  ),
  metadata: MetadataSchema,
  payment_details: PaymentIntentPaymentDetailsSchema.optional().describe(
    'Provides industry-specific information about the charge.'
  ),
  payment_method: z
    .string()
    .optional()
    .describe(
      "ID of the payment method to attach to this PaymentIntent. If the payment method is attached to a Customer, you must also provide that Customer's ID."
    ),
  payment_method_configuration: z
    .string()
    .max(100)
    .optional()
    .describe(
      'The ID of the payment method configuration to use with this PaymentIntent.'
    ),
  payment_method_data: PaymentIntentPaymentMethodDataSchema.optional().describe(
    'If provided, this hash is used to create a PaymentMethod, which is set as the `payment_method` of this PaymentIntent.\n\nCreating a PaymentMethod this way is not yet supported, and a request that includes this hash is rejected. Pass the ID of an existing PaymentMethod in `payment_method` instead.'
  ),
  payment_method_options:
    PaymentIntentPaymentMethodOptionsSchema.optional().describe(
      'Payment-method-specific configuration for this PaymentIntent.'
    ),
  payment_method_types: z
    .array(z.enum(['crypto']))
    .optional()
    .describe(
      'The list of payment method types that this PaymentIntent can use. Pass `crypto`.'
    ),
  receipt_email: z
    .string()
    .email()
    .nullable()
    .optional()
    .describe('Email address to send the receipt to.'),
  setup_future_usage: z
    .enum(['off_session', 'on_session'])
    .nullable()
    .optional()
    .describe(
      "Indicates that you intend to make future payments with this PaymentIntent's payment method."
    ),
  shipping: ShippingSchema.nullable()
    .optional()
    .describe('Shipping information for this PaymentIntent.'),
  statement_descriptor: z
    .string()
    .max(22, 'Statement descriptor must be 22 characters or less')
    .nullable()
    .optional()
    .describe(
      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters. Blockchain transfers do not display bank statement descriptors.'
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
    .optional()
    .describe(
      'A string that identifies the resulting payment as part of a group.'
    ),
};

// Create Payment Intent Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating a PaymentIntent.
 * @see https://docs.stripe.com/api/payment_intents/create
 */
export const CreatePaymentIntentSchema = z
  .object({
    ...PaymentIntentWritableFields,
    amount: z
      .number()
      .int('Amount must be an integer (cents)')
      .positive('Amount must be positive')
      .max(99999999, 'Amount supports up to eight digits')
      .describe(AMOUNT_DESCRIPTION),
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .default('usdc')
      .describe(
        'Currency code, in lowercase. Defaults to `usdc`, the only currency accepted.'
      ),
    automatic_payment_methods:
      PaymentIntentAutomaticPaymentMethodsSchema.optional().describe(
        'When enabled, this PaymentIntent accepts payment methods that are compatible with its other parameters.'
      ),
    confirm: z
      .boolean()
      .optional()
      .describe(
        'Set to `true` to attempt to confirm this PaymentIntent immediately. Defaults to `false`.\n\nConfirming at creation is not yet supported, and a request that sets this to `true` is rejected. Create the PaymentIntent, then complete payment through your checkout or wallet flow.'
      ),
    confirmation_method: z
      .enum(['automatic', 'manual'])
      .optional()
      .describe(
        'Describes whether this PaymentIntent can be confirmed automatically, or requires server-side confirmation. `automatic` (the default) is confirmable with a publishable key. `manual` requires secret-key confirmation for each attempt.'
      ),
    confirmation_token: z
      .string()
      .optional()
      .describe(
        'ID of the ConfirmationToken used to confirm this PaymentIntent.'
      ),
    error_on_requires_action: z
      .boolean()
      .optional()
      .describe(
        `Set to \`true\` to fail the payment attempt if the PaymentIntent transitions into \`requires_action\`. ${NO_EFFECT}`
      ),
    mandate: z
      .string()
      .optional()
      .describe(`ID of the mandate to be used for this payment. ${NO_EFFECT}`),
    mandate_data: PaymentIntentMandateDataSchema.optional().describe(
      `Details about the mandate to create. ${NO_EFFECT}`
    ),
    off_session: z
      .union([z.boolean(), z.string()])
      .optional()
      .describe(
        `Set to \`true\` to indicate that the customer isn't in your checkout flow during this payment attempt. ${NO_EFFECT}`
      ),
    on_behalf_of: z
      .string()
      .optional()
      .describe('The connected account ID for which these funds are intended.'),
    radar_options: PaymentIntentRadarOptionsSchema.optional().describe(
      'Options to configure risk assessment.'
    ),
    return_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .optional()
      .describe(
        'The URL to redirect your customer back to after they authenticate or cancel their payment.'
      ),
    transfer_data: PaymentIntentTransferDataSchema.optional().describe(
      'Parameters used to automatically create a Transfer when the payment succeeds. Used with connected accounts.'
    ),
    use_stripe_sdk: z.boolean().optional().describe(NO_EFFECT),
  })
  .merge(ExpandableSchema);

export type CreatePaymentIntentInput = z.infer<
  typeof CreatePaymentIntentSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Payment Intent Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating a PaymentIntent.
 * @see https://docs.stripe.com/api/payment_intents/update
 */
export const UpdatePaymentIntentSchema = z
  .object({
    ...PaymentIntentWritableFields,
    amount: z
      .number()
      .int('Amount must be an integer (cents)')
      .positive('Amount must be positive')
      .max(99999999, 'Amount supports up to eight digits')
      .optional()
      .describe(AMOUNT_DESCRIPTION),
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .optional()
      .describe('Currency code, in lowercase. Use `usdc`.'),
    transfer_data: PaymentIntentUpdateTransferDataSchema.optional().describe(
      'Updates transfer data when a Transfer will be created after payment success. `destination` can only be set at create time.'
    ),
  })
  .merge(ExpandableSchema);

export type UpdatePaymentIntentInput = z.infer<
  typeof UpdatePaymentIntentSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Payment Intent Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving a PaymentIntent.
 * `client_secret` is required when using a publishable key.
 * @see https://docs.stripe.com/api/payment_intents/retrieve
 */
export const RetrievePaymentIntentSchema = z
  .object({
    client_secret: z.string().optional().meta({
      description: 'The client secret of the PaymentIntent.',
      'x-zoneless-required': 'Required if you use a publishable key',
    }),
  })
  .merge(ExpandableSchema);

export type RetrievePaymentIntentInput = z.infer<
  typeof RetrievePaymentIntentSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Payment Intents Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for listing PaymentIntents.
 * @see https://docs.stripe.com/api/payment_intents/list
 */
/**
 * PaymentIntent statuses accepted by the list API.
 * `incomplete` is a dashboard convenience filter matching Stripe's list UI —
 * it expands to every non-succeeded, non-canceled status.
 */
export const ListPaymentIntentStatusSchema = z.enum([
  'canceled',
  'processing',
  'requires_action',
  'requires_capture',
  'requires_confirmation',
  'requires_payment_method',
  'succeeded',
  'incomplete',
]);

const PaymentIntentFilterFields = {
  customer: z
    .string()
    .optional()
    .describe(
      'Only return PaymentIntents for the customer specified by this customer ID.'
    ),
  customer_account: z
    .string()
    .optional()
    .describe(
      'Only return PaymentIntents for the account representing the customer specified by this ID.'
    ),
  status: ListPaymentIntentStatusSchema.optional().meta({
    description:
      'Only return PaymentIntents with this status. `incomplete` matches every status other than `succeeded` and `canceled`.',
    'x-zoneless-extension': true,
  }),
};

export const ListPaymentIntentsSchema = z
  .object({
    ...PaymentIntentFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return PaymentIntents that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListPaymentIntentsInput = z.infer<typeof ListPaymentIntentsSchema>;

export const ListPaymentIntentsFiltersSchema = z.object(
  PaymentIntentFilterFields
);
export type ListPaymentIntentsFiltersInput = z.infer<
  typeof ListPaymentIntentsFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Payment Intent Line Items Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for listing PaymentIntent amount details line items.
 * @see https://docs.stripe.com/api/payment_intents/amount_details_line_items
 */
export const ListPaymentIntentLineItemsSchema = z
  .object(PaginationFields)
  .merge(ExpandableSchema);

export type ListPaymentIntentLineItemsInput = z.infer<
  typeof ListPaymentIntentLineItemsSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Cancel Payment Intent Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for canceling a PaymentIntent.
 * @see https://docs.stripe.com/api/payment_intents/cancel
 */
export const CancelPaymentIntentSchema = z
  .object({
    cancellation_reason: z
      .enum(['abandoned', 'duplicate', 'fraudulent', 'requested_by_customer'])
      .optional()
      .describe('Reason for canceling this PaymentIntent.'),
  })
  .merge(ExpandableSchema);

export type CancelPaymentIntentInput = z.infer<
  typeof CancelPaymentIntentSchema
>;
