import { z } from 'zod';
import { ShippingSchema } from './AddressSchema';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const STATEMENT_DESCRIPTOR_DESCRIPTION =
  'Text that appears as the statement descriptor. Limited to 22 characters. Retained for API compatibility; blockchain transfers do not display bank statement descriptors.';
const STATEMENT_DESCRIPTOR_SUFFIX_DESCRIPTION =
  'Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.';
const SHIPPING_DESCRIPTION =
  'Shipping information for the charge. Helps prevent fraud on charges for physical goods.';
const TRANSFER_AMOUNT_DESCRIPTION =
  'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.';
const TRANSFER_DATA_DESCRIPTION =
  'An optional dictionary including the account to automatically transfer to as part of a destination charge.';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

const ChargeRadarOptionsSchema = z.object({
  session: z
    .string()
    .optional()
    .describe(
      'A session snapshot of browser and device details used for risk assessment.'
    ),
});

const ChargeTransferDataSchema = z.object({
  destination: z
    .string()
    .min(1)
    .describe('ID of an existing connected account.'),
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
});

const ChargeFraudDetailsSchema = z.object({
  user_report: z
    .enum(['safe', 'fraudulent'])
    .describe('Either `safe` or `fraudulent`.'),
});

// ─────────────────────────────────────────────────────────────────────────────
// Create Charge Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating a Charge.
 * @remarks This method is no longer recommended by Stripe—prefer the Payment Intents API.
 * Kept for 1:1 API compatibility.
 * @see https://docs.stripe.com/api/charges/create
 */
export const CreateChargeSchema = z
  .object({
    amount: z
      .number()
      .int('Amount must be an integer (cents)')
      .positive('Amount must be positive')
      .max(99999999, 'Amount supports up to eight digits')
      .describe(
        'Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.'
      ),
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .default('usdc')
      .describe('Currency code, in lowercase. Defaults to `usdc`.'),
    application_fee_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        "A fee in the smallest currency unit that will be applied to the charge and transferred to the application owner's account. The request must be made on behalf of a connected account."
      ),
    capture: z
      .boolean()
      .optional()
      .describe(
        'Whether to immediately capture the charge. Defaults to `true`. When `false`, the charge issues an authorization and must be captured later. Uncaptured charges expire after a set number of days (7 by default).'
      ),
    customer: z
      .string()
      .max(500)
      .optional()
      .describe(
        'The ID of an existing customer that will be charged in this request.'
      ),
    description: z
      .string()
      .optional()
      .describe(
        'An arbitrary string which you can attach to a Charge object. It is displayed in the dashboard alongside the charge.'
      ),
    metadata: MetadataSchema,
    on_behalf_of: z
      .string()
      .optional()
      .describe(
        'The connected account ID for which these funds are intended. Use this to set the business of record without triggering an automatic transfer.'
      ),
    radar_options: ChargeRadarOptionsSchema.optional().describe(
      'Options to configure risk assessment.'
    ),
    receipt_email: z
      .string()
      .email()
      .max(800)
      .optional()
      .describe(
        "The email address to which this charge's receipt will be sent. The receipt is not sent until the charge is paid. Receipts are not sent for test mode charges."
      ),
    shipping: ShippingSchema.optional().describe(SHIPPING_DESCRIPTION),
    source: z
      .string()
      .optional()
      .describe(
        'A payment source to be charged, such as a payment method or wallet ID. For new integrations, prefer PaymentIntents with `payment_method`.'
      ),
    statement_descriptor: z
      .string()
      .max(22, 'Statement descriptor must be 22 characters or less')
      .optional()
      .describe(STATEMENT_DESCRIPTOR_DESCRIPTION),
    statement_descriptor_suffix: z
      .string()
      .optional()
      .describe(STATEMENT_DESCRIPTOR_SUFFIX_DESCRIPTION),
    transfer_data: ChargeTransferDataSchema.optional().describe(
      TRANSFER_DATA_DESCRIPTION
    ),
    transfer_group: z
      .string()
      .optional()
      .describe(
        'A string that identifies this transaction as part of a group.'
      ),
  })
  .merge(ExpandableSchema);

export type CreateChargeInput = z.infer<typeof CreateChargeSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Charge Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating a Charge.
 * @see https://docs.stripe.com/api/charges/update
 */
export const UpdateChargeSchema = z
  .object({
    customer: z
      .string()
      .max(500)
      .optional()
      .describe(
        'The ID of an existing customer that will be associated with this request. This field may only be updated if there is no existing associated customer with this charge.'
      ),
    description: z
      .string()
      .nullable()
      .optional()
      .describe(
        'An arbitrary string which you can attach to a charge object. It is displayed in the dashboard alongside the charge.'
      ),
    fraud_details: ChargeFraudDetailsSchema.optional().describe(
      'A set of key-value pairs you can attach to a charge giving information about its riskiness. If you believe a charge is fraudulent, include a `user_report` key with a value of `fraudulent`. If you believe a charge is safe, use `safe`.'
    ),
    metadata: MetadataSchema,
    receipt_email: z
      .string()
      .email()
      .max(800)
      .nullable()
      .optional()
      .describe(
        'The email address that the receipt for this charge will be sent to. If this field is updated, a new email receipt is sent to the updated address.'
      ),
    shipping: ShippingSchema.nullable()
      .optional()
      .describe(SHIPPING_DESCRIPTION),
    transfer_group: z
      .string()
      .optional()
      .describe(
        'A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not already been set.'
      ),
  })
  .merge(ExpandableSchema);

export type UpdateChargeInput = z.infer<typeof UpdateChargeSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Charge Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving a Charge.
 * @see https://docs.stripe.com/api/charges/retrieve
 */
export const RetrieveChargeSchema = ExpandableSchema;
export type RetrieveChargeInput = z.infer<typeof RetrieveChargeSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// List Charges Schema
// ─────────────────────────────────────────────────────────────────────────────

const ChargeFilterFields = {
  customer: z
    .string()
    .optional()
    .describe(
      'Only return charges for the customer specified by this customer ID.'
    ),
  payment_intent: z
    .string()
    .optional()
    .describe(
      'Only return charges that were created by the PaymentIntent specified by this PaymentIntent ID.'
    ),
  transfer_group: z
    .string()
    .optional()
    .describe('Only return charges for this transfer group, limited to 100.'),
};

/**
 * Schema for listing Charges.
 * @see https://docs.stripe.com/api/charges/list
 */
export const ListChargesSchema = z
  .object({
    ...ChargeFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return charges that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListChargesInput = z.infer<typeof ListChargesSchema>;

export const ListChargesFiltersSchema = z.object(ChargeFilterFields);
export type ListChargesFiltersInput = z.infer<typeof ListChargesFiltersSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Capture Charge Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for capturing a Charge.
 * @see https://docs.stripe.com/api/charges/capture
 */
export const CaptureChargeSchema = z
  .object({
    amount: z
      .number()
      .int('Amount must be an integer (cents)')
      .positive('Amount must be positive')
      .max(99999999, 'Amount supports up to eight digits')
      .optional()
      .describe(
        'The amount to capture, which must be less than or equal to the original amount.'
      ),
    application_fee_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'An application fee amount to add on to this charge, which must be less than or equal to the capture amount.'
      ),
    receipt_email: z
      .string()
      .email()
      .max(800)
      .optional()
      .describe(
        "The email address to send this charge's receipt to. This overrides the previously specified email address for this charge, if one was set. Receipts are not sent in test mode."
      ),
    statement_descriptor: z
      .string()
      .max(22, 'Statement descriptor must be 22 characters or less')
      .optional()
      .describe(STATEMENT_DESCRIPTOR_DESCRIPTION),
    statement_descriptor_suffix: z
      .string()
      .optional()
      .describe(STATEMENT_DESCRIPTOR_SUFFIX_DESCRIPTION),
    transfer_data: z
      .object({
        amount: z
          .number()
          .int()
          .nonnegative()
          .optional()
          .describe(TRANSFER_AMOUNT_DESCRIPTION),
      })
      .optional()
      .describe(TRANSFER_DATA_DESCRIPTION),
    transfer_group: z
      .string()
      .optional()
      .describe(
        'A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not already been set.'
      ),
  })
  .merge(ExpandableSchema);

export type CaptureChargeInput = z.infer<typeof CaptureChargeSchema>;
