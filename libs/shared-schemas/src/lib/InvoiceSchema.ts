import { z } from 'zod';
import {
  CheckoutSessionAutomaticTaxSchema,
  CheckoutSessionTransferDataSchema,
} from './CheckoutSessionSchema';
import { ExpandableSchema } from './ExpandableSchema';
import { InvoiceItemDiscountSchema } from './InvoiceItemSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const COLLECTION_METHOD_VALUES = [
  'charge_automatically',
  'send_invoice',
] as const;
const TAX_BEHAVIOR_VALUES = ['exclusive', 'inclusive', 'unspecified'] as const;
const SHIPPING_TAX_BEHAVIOR_DESCRIPTION =
  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.';
const AUTO_ADVANCE_DESCRIPTION =
  "Controls whether automatic collection of the invoice is performed. If `false`, the invoice's state doesn't automatically advance without an explicit action.";
const CUSTOM_FIELDS_DESCRIPTION =
  'A list of up to 4 custom fields to be displayed on the invoice.';
const DEFAULT_TAX_RATES_DESCRIPTION =
  'The tax rates that will apply to any line item that does not have `tax_rates` set.';
const TRANSFER_DATA_DESCRIPTION =
  "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.";

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

const InvoiceCustomFieldSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(40)
    .describe('The name of the custom field. Maximum length is 40 characters.'),
  value: z
    .string()
    .min(1)
    .max(140)
    .describe(
      'The value of the custom field. Maximum length is 140 characters.'
    ),
});

const InvoiceFromInvoiceSchema = z.object({
  action: z
    .literal('revision')
    .describe(
      'The relation between the new invoice and the original invoice. Only `revision` is permitted.'
    ),
  invoice: z
    .string()
    .min(1)
    .describe('The `id` of the invoice that will be cloned.'),
});

const InvoiceIssuerSchema = z
  .object({
    type: z
      .enum(['account', 'self'])
      .describe(
        'Type of the account referenced. `account` is a connected account related to the account making the request; `self` is the account making the request.'
      ),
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

/**
 * Configuration settings for the PaymentIntent generated when the invoice is finalized.
 * @remarks Stripe's `payment_method_options` also define option bags for many fiat rails
 * (ACH, cards, iDEAL, etc.). Zoneless only accepts USDC wallet payments, so only the
 * `crypto` bag is exposed — matching PaymentIntent / Checkout Session / Payment Link.
 */
const InvoicePaymentSettingsSchema = z.object({
  default_mandate: z
    .string()
    .optional()
    .describe(
      "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's `default_payment_method` or `default_source`, if set."
    ),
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
      'Payment-method-specific configuration to provide when collecting payment for the invoice.'
    ),
  payment_method_types: z
    .array(z.enum(['crypto']))
    .optional()
    .describe(
      'The list of payment method types to provide when collecting payment for the invoice. If not set, the types to use are determined automatically.'
    ),
});

const InvoiceRenderingSchema = z.object({
  amount_tax_display: z
    .enum(['exclude_tax', 'include_inclusive_tax'])
    .optional()
    .describe(
      'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`.'
    ),
  pdf: z
    .object({
      page_size: z
        .enum(['a4', 'auto', 'letter'])
        .optional()
        .describe(
          'Page size of the invoice PDF. If set to `auto`, page size switches to `a4` or `letter` based on customer locale.'
        ),
    })
    .optional()
    .describe('Invoice PDF rendering options.'),
  template: z
    .string()
    .optional()
    .describe('ID of the rendering template that the invoice is formatted by.'),
  template_version: z
    .number()
    .int()
    .optional()
    .describe('Version of the rendering template that the invoice is using.'),
});

const InvoiceDeliveryEstimateBoundSchema = z.object({
  unit: z
    .enum(['business_day', 'day', 'hour', 'month', 'week'])
    .describe('A unit of time.'),
  value: z.number().int().positive().describe('Must be greater than 0.'),
});

const InvoiceShippingRateDataSchema = z
  .object({
    display_name: z
      .string()
      .min(1)
      .max(100)
      .describe(
        'The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.'
      ),
    type: z
      .literal('fixed_amount')
      .describe(
        'The type of calculation to use on the shipping rate. Only `fixed_amount` is supported.'
      ),
    delivery_estimate: z
      .object({
        maximum: InvoiceDeliveryEstimateBoundSchema.optional().describe(
          'The upper bound of the estimated range. If empty, represents no upper bound.'
        ),
        minimum: InvoiceDeliveryEstimateBoundSchema.optional().describe(
          'The lower bound of the estimated range. If empty, represents no lower bound.'
        ),
      })
      .optional()
      .describe('The estimated range for how long shipping will take.'),
    fixed_amount: z
      .object({
        amount: z
          .number()
          .int()
          .nonnegative()
          .describe(
            'A non-negative integer in the smallest currency unit representing how much to charge.'
          ),
        currency: z
          .string()
          .min(1)
          .max(4)
          .toLowerCase()
          .describe('Currency code, in lowercase. Use `usdc`.'),
        currency_options: z
          .record(
            z.string(),
            z.object({
              amount: z
                .number()
                .int()
                .nonnegative()
                .describe(
                  'A non-negative integer in the smallest currency unit representing how much to charge.'
                ),
              tax_behavior: z
                .enum(TAX_BEHAVIOR_VALUES)
                .optional()
                .describe(SHIPPING_TAX_BEHAVIOR_DESCRIPTION),
            })
          )
          .optional()
          .describe(
            'Shipping rates defined in each available currency option, keyed by currency code.'
          ),
      })
      .optional()
      .describe(
        'Describes a fixed amount to charge for shipping. Must be present when `type` is `fixed_amount`.'
      ),
    metadata: MetadataSchema,
    tax_behavior: z
      .enum(TAX_BEHAVIOR_VALUES)
      .optional()
      .describe(SHIPPING_TAX_BEHAVIOR_DESCRIPTION),
    tax_code: z.string().optional().describe('A tax code ID.'),
  })
  .refine((rateData) => rateData.fixed_amount !== undefined, {
    message: '`fixed_amount` is required when `type` is `fixed_amount`',
    path: ['fixed_amount'],
  });

const InvoiceShippingCostSchema = z
  .object({
    shipping_rate: z
      .string()
      .optional()
      .describe(
        'The ID of the shipping rate to use for this invoice. Pass this or `shipping_rate_data`.'
      ),
    shipping_rate_data: InvoiceShippingRateDataSchema.optional().describe(
      'Parameters to create a new ad-hoc shipping rate for this invoice.'
    ),
  })
  .refine(
    (shippingCost) =>
      !!shippingCost.shipping_rate || !!shippingCost.shipping_rate_data,
    {
      message: 'Either `shipping_rate` or `shipping_rate_data` is required',
    }
  )
  .refine(
    (shippingCost) =>
      !(shippingCost.shipping_rate && shippingCost.shipping_rate_data),
    {
      message:
        'Only one of `shipping_rate` or `shipping_rate_data` may be specified',
    }
  );

const InvoiceAddressSchema = z.object({
  city: z
    .string()
    .optional()
    .describe('City, district, suburb, town, or village.'),
  country: z
    .string()
    .optional()
    .describe('Two-letter country code (ISO 3166-1 alpha-2).'),
  line1: z
    .string()
    .optional()
    .describe('Address line 1, such as the street, PO Box, or company name.'),
  line2: z
    .string()
    .optional()
    .describe(
      'Address line 2, such as the apartment, suite, unit, or building.'
    ),
  postal_code: z.string().optional().describe('ZIP or postal code.'),
  state: z
    .string()
    .optional()
    .describe('State, county, province, or region (ISO 3166-2).'),
});

const InvoiceShippingDetailsSchema = z.object({
  address: InvoiceAddressSchema.describe('Shipping address.'),
  name: z.string().min(1).describe('Recipient name.'),
  phone: z
    .string()
    .optional()
    .describe('Recipient phone (including extension).'),
});

/** Parameters accepted when both creating and updating an invoice. */
const InvoiceWritableFields = {
  account_tax_ids: z
    .array(z.string())
    .optional()
    .describe(
      'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.'
    ),
  application_fee_amount: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      "A fee in the smallest currency unit that will be applied to the invoice and transferred to the application owner's account."
    ),
  auto_advance: z.boolean().optional().describe(AUTO_ADVANCE_DESCRIPTION),
  automatic_tax: CheckoutSessionAutomaticTaxSchema.optional().describe(
    'Settings for automatic tax lookup for this invoice.'
  ),
  automatically_finalizes_at: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state."
    ),
  collection_method: z
    .enum(COLLECTION_METHOD_VALUES)
    .optional()
    .describe(
      'Either `charge_automatically` or `send_invoice`. When charging automatically, the invoice is paid using the default payment method attached to the customer. When sending an invoice, the customer is emailed payment instructions. Defaults to `charge_automatically`.'
    ),
  days_until_due: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      'The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.'
    ),
  default_payment_method: z
    .string()
    .optional()
    .describe(
      'ID of the default payment method for the invoice. It must belong to the customer associated with the invoice.'
    ),
  default_source: z
    .string()
    .optional()
    .describe(
      'ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state.'
    ),
  description: z
    .string()
    .optional()
    .describe(
      'An arbitrary string attached to the object. Often useful for displaying to users. Referenced as "memo" in the dashboard.'
    ),
  due_date: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.'
    ),
  effective_at: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated "Date of issue" printed on the invoice PDF and receipt.'
    ),
  footer: z
    .string()
    .optional()
    .describe('Footer to be displayed on the invoice.'),
  issuer: InvoiceIssuerSchema.optional().describe(
    'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.'
  ),
  metadata: MetadataSchema,
  number: z
    .string()
    .max(26)
    .optional()
    .describe(
      'Set the number for this invoice. If no number is present, one is assigned automatically when the invoice is finalized. Maximum length is 26 characters.'
    ),
  on_behalf_of: z
    .string()
    .optional()
    .describe(
      'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice is presented with the branding and support information of the specified account.'
    ),
  payment_settings: InvoicePaymentSettingsSchema.optional().describe(
    'Configuration settings for payment collection when the invoice is finalized.'
  ),
  rendering: InvoiceRenderingSchema.optional().describe(
    'The rendering-related settings that control how the invoice is displayed on customer-facing surfaces such as the PDF and hosted invoice page.'
  ),
  shipping_cost: InvoiceShippingCostSchema.optional().describe(
    'Settings for the cost of shipping for this invoice.'
  ),
  shipping_details: InvoiceShippingDetailsSchema.optional().describe(
    'Shipping details for the invoice. The invoice PDF uses `shipping_details` if set; otherwise it renders the shipping address from the customer.'
  ),
  statement_descriptor: z
    .string()
    .regex(/[a-zA-Z]/, 'Statement descriptor must contain at least one letter')
    .optional()
    .describe(
      "Extra information about a charge for the customer's payment statement or receipt. It must contain at least one letter."
    ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Create Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for creating an Invoice.
 * Creates a draft invoice for a given customer. The invoice remains a draft until
 * it is finalized, which allows it to be paid or sent.
 * @see https://docs.stripe.com/api/invoices/create
 */
export const CreateInvoiceSchema = z
  .object({
    ...InvoiceWritableFields,
    currency: z
      .string()
      .min(1)
      .max(4)
      .toLowerCase()
      .optional()
      .describe(
        'The currency to create this invoice in. Defaults to that of `customer` if not specified. Use `usdc`.'
      ),
    custom_fields: z
      .array(InvoiceCustomFieldSchema)
      .max(4)
      .optional()
      .describe(CUSTOM_FIELDS_DESCRIPTION),
    customer: z
      .string()
      .max(500)
      .optional()
      .describe(
        'The ID of the customer to bill. Required unless `from_invoice` is set.'
      ),
    customer_account: z
      .string()
      .optional()
      .describe('The ID of the account to bill.'),
    default_tax_rates: z
      .array(z.string())
      .optional()
      .describe(DEFAULT_TAX_RATES_DESCRIPTION),
    discounts: z
      .union([z.array(InvoiceItemDiscountSchema), z.literal('')])
      .optional()
      .describe(
        "The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts."
      ),
    from_invoice: InvoiceFromInvoiceSchema.optional().describe(
      'Revise an existing invoice. The new invoice will be created in `status=draft`.'
    ),
    pending_invoice_items_behavior: z
      .enum(['exclude', 'include'])
      .optional()
      .describe(
        'How to handle pending invoice items on invoice creation. `exclude` always creates an empty invoice draft. `include` adds any pending invoice items, and creates an empty draft if none exist. Defaults to `exclude`.'
      ),
    subscription: z
      .string()
      .optional()
      .describe(
        "The ID of the subscription to invoice, if any. If set, the created invoice only includes pending invoice items for that subscription. The subscription's billing cycle and regular subscription events aren't affected."
      ),
    transfer_data: CheckoutSessionTransferDataSchema.optional().describe(
      TRANSFER_DATA_DESCRIPTION
    ),
  })
  .merge(ExpandableSchema)
  .refine((data) => !!data.customer || !!data.from_invoice, {
    message: 'Either `customer` or `from_invoice` is required',
  })
  .refine(
    (data) =>
      data.collection_method === 'send_invoice' ||
      data.days_until_due === undefined,
    {
      message:
        '`days_until_due` is only valid when `collection_method` is `send_invoice`',
      path: ['days_until_due'],
    }
  )
  .refine(
    (data) =>
      data.collection_method === 'send_invoice' || data.due_date === undefined,
    {
      message:
        '`due_date` is only valid when `collection_method` is `send_invoice`',
      path: ['due_date'],
    }
  );

export type CreateInvoiceInput = z.infer<typeof CreateInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for updating an Invoice.
 * Draft invoices are fully editable. Once finalized, monetary values and
 * `collection_method` become uneditable.
 * @see https://docs.stripe.com/api/invoices/update
 */
export const UpdateInvoiceSchema = z
  .object({
    ...InvoiceWritableFields,
    custom_fields: z
      .union([z.array(InvoiceCustomFieldSchema).max(4), z.literal('')])
      .optional()
      .describe(
        `${CUSTOM_FIELDS_DESCRIPTION} The list replaces the existing custom fields on this invoice. Pass an empty string to remove previously-defined fields.`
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
        'The discounts that will apply to the invoice. Pass an empty string to remove previously-defined discounts.'
      ),
    transfer_data: z
      .union([CheckoutSessionTransferDataSchema, z.literal('')])
      .optional()
      .describe(`${TRANSFER_DATA_DESCRIPTION} Pass an empty string to unset.`),
  })
  .merge(ExpandableSchema)
  .refine(
    (data) =>
      data.collection_method !== 'charge_automatically' ||
      data.days_until_due === undefined,
    {
      message:
        '`days_until_due` is only valid when `collection_method` is `send_invoice`',
      path: ['days_until_due'],
    }
  )
  .refine(
    (data) =>
      data.collection_method !== 'charge_automatically' ||
      data.due_date === undefined,
    {
      message:
        '`due_date` is only valid when `collection_method` is `send_invoice`',
      path: ['due_date'],
    }
  );

export type UpdateInvoiceInput = z.infer<typeof UpdateInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for retrieving an Invoice.
 * @see https://docs.stripe.com/api/invoices/retrieve
 */
export const RetrieveInvoiceSchema = ExpandableSchema;
export type RetrieveInvoiceInput = z.infer<typeof RetrieveInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// List Invoices Schema
// ─────────────────────────────────────────────────────────────────────────────

const InvoiceFilterFields = {
  collection_method: z
    .enum(COLLECTION_METHOD_VALUES)
    .optional()
    .describe(
      'The collection method of the invoice to retrieve. Either `charge_automatically` or `send_invoice`.'
    ),
  customer: z
    .string()
    .optional()
    .describe(
      'Only return invoices for the customer specified by this customer ID.'
    ),
  customer_account: z
    .string()
    .optional()
    .describe(
      'Only return invoices for the account representing the customer specified by this account ID.'
    ),
  status: z
    .enum(['draft', 'open', 'paid', 'uncollectible', 'void'])
    .optional()
    .describe(
      'The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`.'
    ),
  subscription: z
    .string()
    .optional()
    .describe(
      'Only return invoices for the subscription specified by this subscription ID.'
    ),
};

/**
 * Schema for listing Invoices.
 * Invoices are returned sorted by creation date, with the most recently
 * created invoices appearing first.
 * @see https://docs.stripe.com/api/invoices/list
 */
export const ListInvoicesSchema = z
  .object({
    ...InvoiceFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return invoices that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListInvoicesInput = z.infer<typeof ListInvoicesSchema>;

export const ListInvoicesFiltersSchema = z.object(InvoiceFilterFields);
export type ListInvoicesFiltersInput = z.infer<
  typeof ListInvoicesFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Delete Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for deleting a draft Invoice.
 * Permanently deletes a one-off invoice draft. This cannot be undone. Attempts
 * to delete invoices that are no longer in a draft state will fail; once an
 * invoice has been finalized or if an invoice is for a subscription, it must
 * be voided instead.
 * @see https://docs.stripe.com/api/invoices/delete
 */
export const DeleteInvoiceSchema = z.object({});
export type DeleteInvoiceInput = z.infer<typeof DeleteInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Finalize Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for finalizing a draft Invoice.
 * Stripe automatically finalizes drafts before sending and attempting payment.
 * Use this method to finalize a draft invoice manually.
 * @see https://docs.stripe.com/api/invoices/finalize
 */
export const FinalizeInvoiceSchema = z
  .object({
    auto_advance: z.boolean().optional().describe(AUTO_ADVANCE_DESCRIPTION),
  })
  .merge(ExpandableSchema);

export type FinalizeInvoiceInput = z.infer<typeof FinalizeInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Mark Invoice Uncollectible Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for marking an Invoice as uncollectible.
 * Useful for keeping track of bad debts that can be written off for accounting
 * purposes.
 * @see https://docs.stripe.com/api/invoices/mark_uncollectible
 */
export const MarkInvoiceUncollectibleSchema = ExpandableSchema;
export type MarkInvoiceUncollectibleInput = z.infer<
  typeof MarkInvoiceUncollectibleSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Pay Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for paying an Invoice.
 * Attempts payment on an invoice outside of the normal collection schedule.
 * @see https://docs.stripe.com/api/invoices/pay
 */
export const PayInvoiceSchema = z
  .object({
    forgive: z
      .boolean()
      .optional()
      .describe(
        "When the source used to pay the invoice has insufficient funds, `forgive=true` attempts a charge for the full amount available on the source, up to the amount needed to fully pay the invoice. `forgive=false` fails the charge if the source hasn't been pre-funded with the right amount. Defaults to `false`."
      ),
    mandate: z
      .string()
      .optional()
      .describe(
        "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the `payment_method` param or the invoice's `default_payment_method` or `default_source`, if set."
      ),
    off_session: z
      .boolean()
      .optional()
      .describe(
        'Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `true` (off-session).'
      ),
    paid_out_of_band: z
      .boolean()
      .optional()
      .describe(
        'Whether the invoice is paid outside of Zoneless. This results in no on-chain collection being made. Defaults to `false`.'
      ),
    payment_method: z
      .string()
      .optional()
      .describe(
        'A PaymentMethod to be charged. The PaymentMethod must belong to the customer associated with the invoice being paid.'
      ),
    source: z
      .string()
      .optional()
      .describe(
        'A payment source to be charged. The source must belong to the customer associated with the invoice being paid.'
      ),
    settlement_signature: z.string().optional().meta({
      description:
        'When set, skips on-chain collection and records settlement with this Solana transaction signature (for example, when checkout already collected the first period).',
      'x-zoneless-extension': true,
    }),
  })
  .merge(ExpandableSchema);

export type PayInvoiceInput = z.infer<typeof PayInvoiceSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Void Invoice Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for voiding a finalized Invoice.
 * Mark a finalized invoice as void. This cannot be undone. Voiding is similar
 * to deletion, but only applies to finalized invoices and maintains a papertrail.
 * @see https://docs.stripe.com/api/invoices/void
 */
export const VoidInvoiceSchema = ExpandableSchema;
export type VoidInvoiceInput = z.infer<typeof VoidInvoiceSchema>;
