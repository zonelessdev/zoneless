import { z } from 'zod';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

const CustomerAddressSchema = z.object({
  city: z
    .string()
    .nullable()
    .optional()
    .describe('City, district, suburb, town, or village.'),
  country: z
    .string()
    .nullable()
    .optional()
    .describe(
      'A freeform text field for the country. To activate some tax features, use a two-letter country code (ISO 3166-1 alpha-2).'
    ),
  line1: z
    .string()
    .nullable()
    .optional()
    .describe('Address line 1, such as the street, PO Box, or company name.'),
  line2: z
    .string()
    .nullable()
    .optional()
    .describe(
      'Address line 2, such as the apartment, suite, unit, or building.'
    ),
  postal_code: z.string().nullable().optional().describe('ZIP or postal code.'),
  state: z
    .string()
    .nullable()
    .optional()
    .describe('State, county, province, or region (ISO 3166-2).'),
});

const CustomerCashBalanceSchema = z.object({
  settings: z
    .object({
      reconciliation_mode: z
        .enum(['automatic', 'manual', 'merchant_default'])
        .optional()
        .describe(
          'Controls how funds transferred by the customer are applied to payment intents and invoices. A request that leaves it out keeps the mode the customer has.'
        ),
    })
    .optional()
    .describe(
      "Settings controlling the behavior of the customer's cash balance, such as reconciliation of funds received."
    ),
});

const CustomerInvoiceCustomFieldSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(40)
    .describe(
      'The name of the custom field. The maximum length is 40 characters.'
    ),
  value: z
    .string()
    .min(1)
    .max(140)
    .describe(
      'The value of the custom field. The maximum length is 140 characters.'
    ),
});

const CustomerInvoiceSettingsSchema = z.object({
  custom_fields: z
    .array(CustomerInvoiceCustomFieldSchema)
    .max(4)
    .nullable()
    .optional()
    .describe(
      'The list of up to 4 default custom fields to be displayed on invoices for this customer.'
    ),
  default_payment_method: z
    .string()
    .nullable()
    .optional()
    .describe(
      "ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices."
    ),
  footer: z
    .string()
    .nullable()
    .optional()
    .describe('Default footer to be displayed on invoices for this customer.'),
  rendering_options: z
    .object({
      amount_tax_display: z
        .enum(['exclude_tax', 'include_inclusive_tax'])
        .nullable()
        .optional()
        .meta({
          description:
            'How line-item prices and amounts are displayed with respect to tax on invoice PDFs.',
          'x-enumDescriptions': {
            exclude_tax:
              'Exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
            include_inclusive_tax:
              'Include inclusive tax (and exclude exclusive tax) in invoice PDF amounts.',
          },
        }),
      template: z
        .string()
        .nullable()
        .optional()
        .describe(
          'ID of the invoice rendering template to use for future invoices.'
        ),
    })
    .nullable()
    .optional()
    .describe('Default options for invoice PDF rendering for this customer.'),
});

const CustomerShippingSchema = z.object({
  address: CustomerAddressSchema.describe('Customer shipping address.'),
  name: z.string().min(1).describe('Customer name.'),
  phone: z
    .string()
    .nullable()
    .optional()
    .describe('Customer phone (including extension).'),
});

const TAX_IP_ADDRESS_DESCRIPTION =
  'A recent IP address of the customer used for tax reporting and tax location inference. Update it when a new payment method is attached or the `address` field on the customer changes.';

const VALIDATE_LOCATION_VALUES = {
  auto: 'Validate the tax location when the address or IP address changes.',
  deferred:
    "Defer the validation of the customer's tax location until needed, such as when calculating taxes on an invoice.",
  immediately:
    "Validate the customer's tax location immediately. An error is returned if the tax location is invalid. Recommended if calculating taxes.",
};

const CustomerTaxSchema = z.object({
  ip_address: z
    .string()
    .nullable()
    .optional()
    .describe(TAX_IP_ADDRESS_DESCRIPTION),
  validate_location: z.enum(['deferred', 'immediately']).optional().meta({
    description:
      "When to validate the customer's tax location. Defaults to `deferred`.",
    'x-enumDescriptions': VALIDATE_LOCATION_VALUES,
  }),
});

const CustomerUpdateTaxSchema = z.object({
  ip_address: z
    .string()
    .nullable()
    .optional()
    .describe(TAX_IP_ADDRESS_DESCRIPTION),
  validate_location: z
    .enum(['auto', 'deferred', 'immediately'])
    .optional()
    .meta({
      description:
        "When to validate the customer's tax location. Defaults to `auto`.",
      'x-enumDescriptions': VALIDATE_LOCATION_VALUES,
    }),
});

const CustomerTaxIdDataSchema = z.object({
  type: z
    .string()
    .min(1)
    .describe(
      'Type of the tax ID, for example `us_ein`, `eu_vat`, `gb_vat`, or `jp_trn`.\n\n**Difference from Stripe:** Stripe supports 100+ country-specific values. Zoneless keeps this as a free-form string for maintainability.'
    ),
  value: z.string().min(1).describe('Value of the tax ID.'),
});

/** Parameters accepted when both creating and updating a customer. */
const CustomerWritableFields = {
  address: CustomerAddressSchema.nullable()
    .optional()
    .describe(
      "The customer's address. Recommended if you plan to calculate tax for this customer."
    ),
  balance: z
    .number()
    .int()
    .optional()
    .describe(
      "An integer amount in the smallest currency unit that represents the customer's current balance, which affects the customer's future invoices. A negative amount is a credit that decreases the amount due on an invoice; a positive amount increases it. For USDC this is cents (100 = 1 USDC)."
    ),
  business_name: z
    .string()
    .max(150)
    .nullable()
    .optional()
    .describe(
      "The customer's business name. The maximum length is 150 characters."
    ),
  cash_balance: CustomerCashBalanceSchema.optional().describe(
    'Balance information and default balance settings for this customer.'
  ),
  description: z
    .string()
    .nullable()
    .optional()
    .describe(
      "An arbitrary string that you can attach to a customer object. It's displayed alongside the customer in the dashboard."
    ),
  email: z
    .string()
    .email()
    .max(512)
    .nullable()
    .optional()
    .describe(
      "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. The maximum length is 512 characters."
    ),
  individual_name: z
    .string()
    .max(150)
    .nullable()
    .optional()
    .describe(
      "The customer's full name. The maximum length is 150 characters."
    ),
  invoice_prefix: z
    .string()
    .regex(
      /^[A-Z0-9]{3,12}$/,
      'Invoice prefix must be 3-12 uppercase letters or numbers'
    )
    .optional()
    .describe(
      'The prefix for the customer used to generate unique invoice numbers. Must be 3–12 uppercase letters or numbers.'
    ),
  invoice_settings: CustomerInvoiceSettingsSchema.optional().describe(
    'Default invoice settings for this customer.'
  ),
  metadata: MetadataSchema,
  name: z
    .string()
    .max(256)
    .nullable()
    .optional()
    .describe(
      "The customer's full name or business name. The maximum length is 256 characters."
    ),
  next_invoice_sequence: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      "The sequence to be used on the customer's next invoice. Defaults to 1."
    ),
  phone: z
    .string()
    .max(20)
    .nullable()
    .optional()
    .describe(
      "The customer's phone number. The maximum length is 20 characters."
    ),
  preferred_locales: z
    .array(z.string())
    .optional()
    .describe("Customer's preferred languages, ordered by preference."),
  shipping: CustomerShippingSchema.nullable()
    .optional()
    .describe(
      "The customer's shipping information. Appears on invoices emailed to this customer."
    ),
  source: z
    .string()
    .optional()
    .describe(
      'Creates a new source object, makes it the customer default source, and deletes the old default if one exists. To add sources without replacing the default, use the External Wallets API.'
    ),
  tax_exempt: z
    .enum(['exempt', 'none', 'reverse'])
    .nullable()
    .optional()
    .describe(
      "The customer's tax exemption. One of `none`, `exempt`, or `reverse`."
    ),
};

/**
 * Schema for retrieving a customer.
 */
export const RetrieveCustomerSchema = ExpandableSchema;
export type RetrieveCustomerInput = z.infer<typeof RetrieveCustomerSchema>;

/**
 * Schema for creating a customer.
 */
export const CreateCustomerSchema = z
  .object({
    ...CustomerWritableFields,
    payment_method: z
      .string()
      .optional()
      .describe('The ID of the payment method to attach to the customer.'),
    tax: CustomerTaxSchema.optional().describe(
      'Tax details about the customer.'
    ),
    tax_id_data: z
      .array(CustomerTaxIdDataSchema)
      .optional()
      .describe("The customer's tax IDs."),
    test_clock: z
      .string()
      .optional()
      .describe('ID of the test clock to attach to the customer.'),
  })
  .merge(ExpandableSchema);

export type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;

/**
 * Schema for updating a customer. All fields are optional; any parameters not
 * provided are left unchanged. Accepts mostly the same arguments as customer creation.
 */
export const UpdateCustomerSchema = z
  .object({
    ...CustomerWritableFields,
    default_source: z
      .string()
      .max(500)
      .optional()
      .describe(
        "The ID of a payment source already attached to this customer, to make it the customer's default payment source. To add a new payment source and make it the default, use `source`. The maximum length is 500 characters."
      ),
    tax: CustomerUpdateTaxSchema.optional().describe(
      'Tax details about the customer.'
    ),
  })
  .merge(ExpandableSchema);

export type UpdateCustomerInput = z.infer<typeof UpdateCustomerSchema>;

/**
 * Schema for listing customers.
 */
export const ListCustomersSchema = z
  .object({
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return customers that were created during the given date interval.'
    ),
    email: z
      .string()
      .email()
      .max(512)
      .optional()
      .describe(
        "A case-sensitive filter on the list based on the customer's `email` field. The maximum length is 512 characters."
      ),
    test_clock: z
      .string()
      .optional()
      .describe(
        "Only return customers associated with the specified test clock. The response doesn't include customers with test clocks if this parameter isn't set."
      ),
  })
  .merge(ExpandableSchema);

export type ListCustomersInput = z.infer<typeof ListCustomersSchema>;

export const ListCustomersFiltersSchema = z.object({
  email: z.string().email().max(512).optional(),
  test_clock: z.string().optional(),
});
export type ListCustomersFiltersInput = z.infer<
  typeof ListCustomersFiltersSchema
>;
