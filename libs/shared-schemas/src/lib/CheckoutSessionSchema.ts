import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { ExpandableSchema } from './ExpandableSchema';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';

const CURRENCY_DESCRIPTION = 'Currency code, in lowercase. Use `usdc`.';
const TAX_BEHAVIOR_VALUES = ['exclusive', 'inclusive', 'unspecified'] as const;
const ISSUER_TYPE_DESCRIPTION = 'Type of the account referenced.';
const ISSUER_ACCOUNT_DESCRIPTION =
  'The connected account being referenced when `type` is `account`.';
import { RecurringIntervalSchema } from './PriceSchema';

// ─────────────────────────────────────────────────────────────────────────────
// Reusable nested object schemas
// ─────────────────────────────────────────────────────────────────────────────

const HexColorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a hex color starting with #');

const CheckoutSessionAfterExpirationSchema = z.object({
  recovery: z
    .object({
      enabled: z
        .boolean()
        .describe(
          'If `true`, a recovery URL is generated to recover this Session if it expires before a transaction completes.'
        ),
      allow_promotion_codes: z
        .boolean()
        .optional()
        .describe(
          'Enables user redeemable promotion codes on the recovered Session. Defaults to `false`.'
        ),
    })
    .optional()
    .describe('Configuration used to recover the Checkout Session on expiry.'),
});

export const CheckoutSessionAutomaticTaxSchema = z.object({
  enabled: z.boolean().describe('Whether tax is computed automatically.'),
  liability: z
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
    .describe("The account that's liable for tax."),
});

const CheckoutSessionBrandingImageSchema = z.object({
  type: z
    .enum(['file', 'url'])
    .describe('The type of image: an uploaded `file` or a `url`.'),
  file: z
    .string()
    .optional()
    .describe('The ID of the uploaded file. Used when `type` is `file`.'),
  url: z
    .string()
    .url()
    .refine(IsHttpUrl, HTTP_URL_MESSAGE)
    .optional()
    .describe('The URL of the image. Used when `type` is `url`.'),
});

const CheckoutSessionBrandingSettingsSchema = z.object({
  background_color: HexColorSchema.optional().describe(
    'A hex color value starting with `#` for the background.'
  ),
  border_style: z
    .enum(['pill', 'rectangular', 'rounded'])
    .optional()
    .describe('The border style for the Checkout Session.'),
  button_color: HexColorSchema.optional().describe(
    'A hex color value starting with `#` for the button.'
  ),
  display_name: z
    .string()
    .optional()
    .describe('The display name shown on the Checkout Session.'),
  font_family: z
    .string()
    .optional()
    .describe('The font family for the Checkout Session.'),
  icon: CheckoutSessionBrandingImageSchema.optional().describe(
    'The icon shown on the Checkout Session. You cannot set both a logo and an icon.'
  ),
  logo: CheckoutSessionBrandingImageSchema.optional().describe(
    'The logo shown on the Checkout Session. You cannot set both a logo and an icon.'
  ),
});

export const CheckoutSessionConsentCollectionSchema = z.object({
  payment_method_reuse_agreement: z
    .object({
      position: z
        .enum(['auto', 'hidden'])
        .describe(
          'Determines the position and visibility of the payment method reuse agreement.'
        ),
    })
    .optional()
    .describe(
      'If set to `hidden`, hides legal text related to the reuse of a payment method.'
    ),
  promotions: z
    .enum(['auto', 'none'])
    .optional()
    .describe(
      'If set to `auto`, enables collection of customer consent for promotional communications.'
    ),
  terms_of_service: z
    .enum(['none', 'required'])
    .optional()
    .describe(
      'If set to `required`, customers must accept the terms of service before paying.'
    ),
});

const CustomFieldInputFields = {
  default_value: z
    .string()
    .max(255)
    .optional()
    .describe('The value that prefills the field on the payment page.'),
  maximum_length: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      "The maximum character length constraint for the customer's input."
    ),
  minimum_length: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      "The minimum character length requirement for the customer's input."
    ),
};

export const CheckoutSessionCustomFieldSchema = z
  .object({
    key: z
      .string()
      .min(1)
      .max(200)
      .regex(/^[a-zA-Z0-9_-]+$/, 'Key must be alphanumeric')
      .describe(
        'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.'
      ),
    label: z
      .object({
        custom: z
          .string()
          .min(1)
          .max(50)
          .describe(
            'Custom text for the label, displayed to the customer. Up to 50 characters.'
          ),
        type: z
          .literal('custom')
          .describe('The type of the label. Only `custom` is supported.'),
      })
      .describe('The label for the field, displayed to the customer.'),
    type: z
      .enum(['dropdown', 'numeric', 'text'])
      .describe(
        'The type of the field. One of `dropdown`, `numeric`, or `text`.'
      ),
    dropdown: z
      .object({
        options: z
          .array(
            z.object({
              label: z
                .string()
                .min(1)
                .max(100)
                .describe(
                  'The label for the option, displayed to the customer. Up to 100 characters.'
                ),
              value: z
                .string()
                .min(1)
                .max(100)
                .describe(
                  'The value for this option, not displayed to the customer. Up to 100 characters.'
                ),
            })
          )
          .max(200)
          .describe(
            'The options available for the customer to select. Up to 200 options.'
          ),
        default_value: z
          .string()
          .max(100)
          .optional()
          .describe(
            'The value that prefills the field on the payment page. Must match a `value` in the `options` array.'
          ),
      })
      .optional()
      .describe('Configuration for `type=dropdown` fields.'),
    numeric: z
      .object(CustomFieldInputFields)
      .optional()
      .describe('Configuration for `type=numeric` fields.'),
    optional: z
      .boolean()
      .optional()
      .describe(
        'Whether the customer can complete the Checkout Session without filling in this field. Defaults to `false`.'
      ),
    text: z
      .object(CustomFieldInputFields)
      .optional()
      .describe('Configuration for `type=text` fields.'),
  })
  .refine((field) => field[field.type] !== undefined, {
    message: 'The configuration object matching `type` is required',
  });

const CheckoutSessionCustomTextEntrySchema = z.object({
  message: z
    .string()
    .min(1)
    .max(1200)
    .describe('Text to display, up to 1200 characters.'),
});

export const CheckoutSessionCustomTextSchema = z.object({
  after_submit: CheckoutSessionCustomTextEntrySchema.optional().describe(
    'Custom text displayed after the payment confirmation button.'
  ),
  shipping_address: CheckoutSessionCustomTextEntrySchema.optional().describe(
    'Custom text displayed alongside shipping address collection.'
  ),
  submit: CheckoutSessionCustomTextEntrySchema.optional().describe(
    'Custom text displayed alongside the payment confirmation button.'
  ),
  terms_of_service_acceptance:
    CheckoutSessionCustomTextEntrySchema.optional().describe(
      'Custom text displayed in place of the default terms of service agreement text.'
    ),
});

/** Post-purchase behavior (hosted confirmation page vs redirect). Shared with Payment Links. */
export const CheckoutSessionAfterCompletionSchema = z
  .object({
    type: z
      .enum(['hosted_confirmation', 'redirect'])
      .describe(
        'The behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.'
      ),
    hosted_confirmation: z
      .object({
        custom_message: z
          .string()
          .max(500)
          .optional()
          .describe(
            'A custom message to display to the customer after the purchase is complete. Up to 500 characters.'
          ),
      })
      .optional()
      .describe('Configuration when `type=hosted_confirmation`.'),
    redirect: z
      .object({
        url: z
          .string()
          .url()
          .refine(IsHttpUrl, HTTP_URL_MESSAGE)
          .describe(
            'The URL the customer is redirected to after the purchase is complete.'
          ),
      })
      .optional()
      .describe('Configuration when `type=redirect`.'),
  })
  .refine(
    (afterCompletion) =>
      afterCompletion.type !== 'redirect' || !!afterCompletion.redirect,
    {
      message: '`redirect` is required when `type` is `redirect`',
      path: ['redirect'],
    }
  );

const CheckoutSessionCustomerUpdateSchema = z.object({
  address: z
    .enum(['auto', 'never'])
    .optional()
    .describe(
      'Describes whether Checkout saves the billing address onto the customer.'
    ),
  name: z
    .enum(['auto', 'never'])
    .optional()
    .describe('Describes whether Checkout saves the name onto the customer.'),
  shipping: z
    .enum(['auto', 'never'])
    .optional()
    .describe(
      'Describes whether Checkout saves shipping information onto the customer.'
    ),
});

const CheckoutSessionDiscountSchema = z
  .object({
    coupon: z
      .string()
      .optional()
      .describe('The ID of the coupon to apply to this Session.'),
    promotion_code: z
      .string()
      .optional()
      .describe('The ID of a promotion code to apply to this Session.'),
  })
  .refine((discount) => !(discount.coupon && discount.promotion_code), {
    message: 'Only one of `coupon` or `promotion_code` may be specified',
  });

export const CheckoutSessionInvoiceCreationSchema = z.object({
  enabled: z.boolean().describe('Set to `true` to enable invoice creation.'),
  invoice_data: z
    .object({
      account_tax_ids: z
        .array(z.string())
        .optional()
        .describe('The account tax IDs associated with the invoice.'),
      custom_fields: z
        .array(
          z.object({
            name: z
              .string()
              .min(1)
              .max(40)
              .describe(
                'The name of the custom field. Maximum length is 40 characters.'
              ),
            value: z
              .string()
              .min(1)
              .max(140)
              .describe(
                'The value of the custom field. Maximum length is 140 characters.'
              ),
          })
        )
        .optional()
        .describe('Custom fields to be displayed on the invoice.'),
      description: z
        .string()
        .optional()
        .describe('An arbitrary string attached to the invoice.'),
      footer: z
        .string()
        .optional()
        .describe('Footer displayed on the invoice.'),
      issuer: z
        .object({
          type: z.enum(['account', 'self']).describe(ISSUER_TYPE_DESCRIPTION),
          account: z.string().optional().describe(ISSUER_ACCOUNT_DESCRIPTION),
        })
        .optional()
        .describe('The connected account that issues the invoice.'),
      metadata: MetadataSchema,
      rendering_options: z
        .object({
          amount_tax_display: z
            .enum(['exclude_tax', 'include_inclusive_tax'])
            .optional()
            .describe(
              'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.'
            ),
          template: z
            .string()
            .optional()
            .describe(
              'ID of the invoice rendering template to use for this invoice.'
            ),
        })
        .optional()
        .describe('Options for invoice PDF rendering.'),
    })
    .optional()
    .describe('Parameters passed when creating invoices for this Session.'),
});

const CheckoutSessionProductDataSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(200)
    .describe('The product name, meant to be displayable to the customer.'),
  description: z
    .string()
    .optional()
    .describe(
      'The product description, meant to be displayable to the customer.'
    ),
  images: z
    .array(z.string())
    .max(8)
    .optional()
    .describe(
      'A list of up to 8 image URLs, meant to be displayable to the customer.'
    ),
  metadata: MetadataSchema,
  tax_code: z.string().optional().describe('A tax code ID.'),
  tax_details: z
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
    ),
  unit_label: z
    .string()
    .max(12)
    .optional()
    .describe(
      'A label that represents units of this product. The maximum length is 12 characters.'
    ),
});

export const CheckoutSessionPriceDataSchema = z
  .object({
    currency: z.string().min(1).max(4).describe(CURRENCY_DESCRIPTION),
    product: z
      .string()
      .optional()
      .describe(
        'The ID of the product this price belongs to. Pass this or `product_data`.'
      ),
    product_data: CheckoutSessionProductDataSchema.optional().describe(
      'Data used to generate a new Product object inline.'
    ),
    recurring: z
      .object({
        interval: RecurringIntervalSchema.describe(
          'The frequency at which a subscription is billed. One of `hour`, `day`, `week`, `month`, or `year`.'
        ),
        interval_count: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            'The number of intervals between subscription billings. Defaults to 1.'
          ),
      })
      .optional()
      .describe(
        'The recurring components of a price used for subscription-mode line items.'
      ),
    tax_behavior: z
      .enum(TAX_BEHAVIOR_VALUES)
      .optional()
      .describe(
        'Specifies whether the price is considered inclusive of taxes or exclusive of taxes.'
      ),
    unit_amount: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(
        'A non-negative integer in the smallest currency unit representing the amount to charge. For USDC this is cents (100 = 1 USDC).'
      ),
    unit_amount_decimal: z
      .string()
      .optional()
      .describe(
        'Same as `unit_amount`, but accepts a decimal string with at most 12 decimal places.'
      ),
  })
  .refine((priceData) => !!priceData.product || !!priceData.product_data, {
    message: 'Either `product` or `product_data` is required',
  })
  .refine(
    (priceData) =>
      priceData.unit_amount !== undefined ||
      priceData.unit_amount_decimal !== undefined,
    { message: 'Either `unit_amount` or `unit_amount_decimal` is required' }
  );

export const CheckoutSessionAdjustableQuantitySchema = z.object({
  enabled: z
    .boolean()
    .describe(
      'Set to `true` to allow the customer to adjust the line item quantity at checkout.'
    ),
  maximum: z
    .number()
    .int()
    .min(1)
    .max(999999)
    .optional()
    .describe(
      'The maximum quantity the customer can purchase. Must be between 1 and 999999.'
    ),
  minimum: z
    .number()
    .int()
    .min(0)
    .optional()
    .describe(
      'The minimum quantity the customer can purchase. Must be 0 or greater.'
    ),
});

const ADJUSTABLE_QUANTITY_DESCRIPTION =
  'When set, provides configuration for the customer to adjust the quantity of the line item at checkout.';
const LINE_ITEM_PRICE_DATA_DESCRIPTION =
  'Data used to generate a new Price object inline for this line item.';
const LINE_ITEM_QUANTITY_DESCRIPTION =
  'The quantity of the line item being purchased.';
const LINE_ITEM_TAX_RATES_DESCRIPTION =
  'The tax rate IDs that apply to this line item.';

const CheckoutSessionLineItemSchema = z
  .object({
    adjustable_quantity:
      CheckoutSessionAdjustableQuantitySchema.optional().describe(
        ADJUSTABLE_QUANTITY_DESCRIPTION
      ),
    dynamic_tax_rates: z.array(z.string()).optional().meta({
      description: 'The dynamic tax rate IDs that apply to this line item.',
      'x-zoneless-extension': true,
    }),
    metadata: MetadataSchema,
    price: z.string().optional().meta({
      description: 'The ID of the price object.',
      'x-zoneless-required': 'Required unless price_data is provided',
    }),
    price_data: CheckoutSessionPriceDataSchema.optional().meta({
      description: LINE_ITEM_PRICE_DATA_DESCRIPTION,
      'x-zoneless-required': 'Required unless price is provided',
    }),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(LINE_ITEM_QUANTITY_DESCRIPTION),
    tax_rates: z
      .array(z.string())
      .optional()
      .describe(LINE_ITEM_TAX_RATES_DESCRIPTION),
  })
  .refine((lineItem) => !!lineItem.price || !!lineItem.price_data, {
    message: 'Either `price` or `price_data` is required for each line item',
  });

export const CheckoutSessionOptionalItemSchema = z.object({
  price: z.string().min(1).describe('The ID of the price object.'),
  quantity: z
    .number()
    .int()
    .nonnegative()
    .describe(
      'The initial quantity of the line item created when the item is checked out.'
    ),
  adjustable_quantity:
    CheckoutSessionAdjustableQuantitySchema.optional().describe(
      'When set, provides configuration for the customer to adjust the quantity of the item.'
    ),
});

const CheckoutSessionNameCollectionEntrySchema = z.object({
  enabled: z.boolean().describe('Set to `true` to collect this name.'),
  optional: z
    .boolean()
    .optional()
    .describe(
      'Whether the customer can leave the field empty. Defaults to `false`.'
    ),
});

export const CheckoutSessionNameCollectionSchema = z.object({
  business: CheckoutSessionNameCollectionEntrySchema.optional().describe(
    "Settings for collecting a business's name."
  ),
  individual: CheckoutSessionNameCollectionEntrySchema.optional().describe(
    "Settings for collecting an individual's name."
  ),
});

const CheckoutSessionShippingSchema = z.object({
  address: z
    .object({
      line1: z
        .string()
        .min(1)
        .describe(
          'Address line 1, such as the street, PO Box, or company name.'
        ),
      city: z
        .string()
        .optional()
        .describe('City, district, suburb, town, or village.'),
      country: z
        .string()
        .optional()
        .describe('Two-letter country code (ISO 3166-1 alpha-2).'),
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
    })
    .describe('Shipping address.'),
  name: z.string().min(1).describe('Recipient name.'),
  carrier: z
    .string()
    .optional()
    .describe(
      'The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.'
    ),
  phone: z
    .string()
    .optional()
    .describe('Recipient phone (including extension).'),
  tracking_number: z
    .string()
    .optional()
    .describe(
      'The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.'
    ),
});

export const CheckoutSessionTransferDataSchema = z.object({
  destination: z
    .string()
    .min(1)
    .describe(
      'ID of an existing connected account where funds from the payment will be transferred.'
    ),
  amount: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      'The amount that will be transferred automatically when the payment succeeds. If no amount is set, the full amount is transferred. For USDC this is cents (100 = 1 USDC).'
    ),
});

/**
 * A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.
 * @remarks Stripe's `capture_method` here also accepts `automatic`/`automatic_async`; Zoneless
 * settles USDC transfers on confirmation, so only `manual` (hold funds) is meaningful to expose.
 */
const CheckoutSessionPaymentIntentDataSchema = z.object({
  application_fee_amount: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe(
      "The amount of the application fee (if any) transferred to the application owner's account."
    ),
  capture_method: z
    .enum(['automatic', 'automatic_async', 'manual'])
    .optional()
    .describe("Controls when funds are captured from the customer's account."),
  description: z
    .string()
    .optional()
    .describe('An arbitrary string attached to the resulting PaymentIntent.'),
  metadata: MetadataSchema,
  on_behalf_of: z
    .string()
    .optional()
    .describe('The connected account for which the funds are intended.'),
  receipt_email: z
    .string()
    .email()
    .optional()
    .describe('Email address to send the receipt to.'),
  setup_future_usage: z
    .enum(['off_session', 'on_session'])
    .optional()
    .describe(
      'Indicates that you intend to make future payments with this payment method.'
    ),
  shipping: CheckoutSessionShippingSchema.optional().describe(
    'Shipping information for the resulting PaymentIntent.'
  ),
  statement_descriptor: z
    .string()
    .max(22)
    .optional()
    .describe(
      'Text retained for API compatibility as a statement descriptor. Limited to 22 characters.'
    ),
  statement_descriptor_suffix: z
    .string()
    .optional()
    .describe(
      'Suffix retained for API compatibility with statement descriptors.'
    ),
  transfer_data: CheckoutSessionTransferDataSchema.optional().describe(
    'Parameters used to automatically create a Transfer when the payment succeeds.'
  ),
  transfer_group: z
    .string()
    .optional()
    .describe(
      'A string that identifies the resulting payment as part of a group.'
    ),
});

const CheckoutSessionPermissionsSchema = z.object({
  update_shipping_details: z
    .enum(['client_only', 'server_only'])
    .optional()
    .describe(
      'Determines which entity is allowed to update the shipping details. Defaults to `client_only`.'
    ),
});

export const CheckoutSessionPhoneNumberCollectionSchema = z.object({
  enabled: z
    .boolean()
    .describe("Set to `true` to collect the customer's phone number."),
});

const CheckoutSessionSavedPaymentMethodOptionsSchema = z.object({
  allow_redisplay_filters: z
    .array(z.enum(['always', 'limited', 'unspecified']))
    .optional()
    .describe(
      'Filters the saved payment methods presented to a returning customer by their `allow_redisplay` value.'
    ),
  payment_method_remove: z
    .enum(['disabled', 'enabled'])
    .optional()
    .describe(
      'Enables customers to choose whether to remove their saved payment methods. Disabled by default.'
    ),
  payment_method_save: z
    .enum(['disabled', 'enabled'])
    .optional()
    .describe(
      'Enables customers to choose whether to save their payment method for future use. Disabled by default.'
    ),
});

const CheckoutSessionSetupIntentDataSchema = z.object({
  description: z
    .string()
    .optional()
    .describe('An arbitrary string attached to the resulting SetupIntent.'),
  metadata: MetadataSchema,
  on_behalf_of: z
    .string()
    .optional()
    .describe('The connected account for which the SetupIntent is intended.'),
});

export const CheckoutSessionShippingAddressCollectionSchema = z.object({
  /**
   * @remarks Stripe defines ~240 supported country codes here; kept as a plain string array
   * for maintainability, matching the simplification already used for CheckoutSession's
   * `shipping_address_collection.allowed_countries`.
   */
  allowed_countries: z
    .array(z.string().length(2))
    .min(1)
    .describe(
      'Two-letter country codes representing which countries Checkout should offer as shipping locations.'
    ),
});

const CheckoutSessionDeliveryEstimateSchema = z.object({
  unit: z
    .enum(['business_day', 'day', 'hour', 'month', 'week'])
    .describe('A unit of time.'),
  value: z.number().int().positive().describe('Must be greater than 0.'),
});

const SHIPPING_TAX_BEHAVIOR_DESCRIPTION =
  'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes.';

const CheckoutSessionShippingRateDataSchema = z.object({
  display_name: z
    .string()
    .min(1)
    .max(100)
    .describe(
      'The name of the shipping rate, meant to be displayable to the customer. Maximum length is 100 characters.'
    ),
  delivery_estimate: z
    .object({
      maximum: CheckoutSessionDeliveryEstimateSchema.optional().describe(
        'The upper bound of the estimated range. If empty, represents no upper bound.'
      ),
      minimum: CheckoutSessionDeliveryEstimateSchema.optional().describe(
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
          'A non-negative integer in the smallest currency unit representing the shipping charge.'
        ),
      currency: z.string().min(1).max(4).describe(CURRENCY_DESCRIPTION),
      currency_options: z
        .record(
          z.string(),
          z.object({
            amount: z
              .number()
              .int()
              .nonnegative()
              .describe(
                'A non-negative integer in the smallest currency unit representing the shipping charge.'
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
    .describe('Describes a fixed amount to charge for shipping.'),
  metadata: MetadataSchema,
  tax_behavior: z
    .enum(TAX_BEHAVIOR_VALUES)
    .optional()
    .describe(SHIPPING_TAX_BEHAVIOR_DESCRIPTION),
  tax_code: z.string().optional().describe('A tax code ID.'),
  type: z
    .literal('fixed_amount')
    .optional()
    .describe(
      'The type of calculation to use on the shipping rate. Only `fixed_amount` is supported.'
    ),
});

const CheckoutSessionShippingOptionSchema = z
  .object({
    shipping_rate: z
      .string()
      .optional()
      .describe(
        'The ID of the ShippingRate to use for this shipping option. Pass this or `shipping_rate_data`.'
      ),
    shipping_rate_data:
      CheckoutSessionShippingRateDataSchema.optional().describe(
        'Data used to generate a new ShippingRate object inline.'
      ),
  })
  .refine((option) => !!option.shipping_rate || !!option.shipping_rate_data, {
    message: 'Either `shipping_rate` or `shipping_rate_data` is required',
  });

export const CheckoutSessionTaxIdCollectionSchema = z.object({
  enabled: z.boolean().describe('Set to `true` to collect a tax ID.'),
  required: z
    .enum(['if_supported', 'never'])
    .optional()
    .describe('Indicates whether a tax ID is required on the payment page.'),
});

/**
 * A subset of parameters passed to Subscription creation for Checkout Sessions in
 * `subscription` mode.
 */
const CheckoutSessionSubscriptionDataSchema = z.object({
  application_fee_percent: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .describe(
      'A non-negative decimal between 0 and 100, with at most two decimal places, representing the percentage of the subscription invoice subtotal collected as an application fee.'
    ),
  billing_cycle_anchor: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      'A future timestamp for the subscription to start a new billing period.'
    ),
  description: z
    .string()
    .max(500)
    .optional()
    .describe(
      "The subscription's description, meant to be displayable to the customer."
    ),
  invoice_settings: z
    .object({
      issuer: z
        .object({
          type: z.enum(['account', 'self']).describe(ISSUER_TYPE_DESCRIPTION),
          account: z.string().optional().describe(ISSUER_ACCOUNT_DESCRIPTION),
        })
        .optional()
        .describe(
          'The connected account that issues invoices for this subscription.'
        ),
    })
    .optional()
    .describe('All invoices for this subscription inherit these settings.'),
  metadata: MetadataSchema,
  on_behalf_of: z
    .string()
    .optional()
    .describe(
      "The connected account for which the subscription's payments are intended."
    ),
  proration_behavior: z
    .enum(['create_prorations', 'none'])
    .optional()
    .describe(
      'Determines how to handle prorations when the subscription items change.'
    ),
  transfer_data: z
    .object({
      destination: z
        .string()
        .min(1)
        .describe(
          "The account where funds from the subscription's invoices are transferred to."
        ),
      amount_percent: z
        .number()
        .min(0)
        .max(100)
        .optional()
        .describe(
          'A non-negative decimal between 0 and 100 representing the percentage of the invoice subtotal to transfer.'
        ),
    })
    .optional()
    .describe(
      "Parameters used to automatically create a Transfer for each of the subscription's invoices."
    ),
  trial_end: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The timestamp at which the trial period ends.'),
  trial_period_days: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The number of days the trial period lasts.'),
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
});

/**
 * Payment-method-specific configuration for the PaymentIntent or SetupIntent of this
 * CheckoutSession.
 * @remarks Stripe defines 40+ per-payment-method-type option bags here (acss_debit, card,
 * klarna, wechat_pay, etc.) that are specific to fiat payment rails. Zoneless only accepts
 * USDC wallet payments, so only the `crypto` option bag is exposed, matching the simplification
 * already used for CheckoutSession's `payment_method_options`.
 */
const CheckoutSessionPaymentMethodOptionsSchema = z.object({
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

const CheckoutSessionWalletOptionsSchema = z.object({
  /**
   * @remarks Stripe's only wallet option here is Link, which has no Zoneless equivalent since
   * Zoneless connects Solana wallets directly rather than a Stripe-hosted wallet product.
   * Retained for API parity.
   */
  link: z
    .object({
      display: z
        .enum(['auto', 'never'])
        .optional()
        .describe(
          'Describes whether Checkout should display Link. Defaults to `auto`.'
        ),
    })
    .optional()
    .describe('Configuration for Link, retained for API parity.'),
});

// ─────────────────────────────────────────────────────────────────────────────
// Retrieve Checkout Session Schema
// ─────────────────────────────────────────────────────────────────────────────

export const RetrieveCheckoutSessionSchema = ExpandableSchema;
export type RetrieveCheckoutSessionInput = z.infer<
  typeof RetrieveCheckoutSessionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Create Checkout Session Schema
// ─────────────────────────────────────────────────────────────────────────────

const SHIPPING_OPTIONS_DESCRIPTION =
  'The shipping rate options to apply to this Session. Maximum of 5.';

/**
 * Schema for creating a checkout session (shared shape + common refinements).
 * Public API adds a `success_url` requirement for hosted mode; Payment Link
 * opens use this base so hosted_confirmation links can omit it.
 * @see https://docs.stripe.com/api/checkout/sessions/create
 */
const CreateCheckoutSessionBaseSchema = z
  .object({
    mode: z
      .enum(['payment', 'setup', 'subscription'])
      .default('payment')
      .describe(
        "The mode of the Checkout Session. `payment` accepts a one-time USDC payment. `setup` saves a customer's Solana wallet to charge later, without collecting payment now. `subscription` sets up a recurring USDC subscription."
      ),
    adaptive_pricing: z
      .object({
        enabled: z
          .boolean()
          .optional()
          .describe(
            'Set to `false` to disable Adaptive Pricing. Defaults to `true`.'
          ),
      })
      .optional()
      .describe('Settings for price localization with Adaptive Pricing.'),
    after_completion: CheckoutSessionAfterCompletionSchema.optional().meta({
      description:
        'Behavior after the purchase is complete: a hosted confirmation page or a redirect.',
      'x-zoneless-extension': true,
    }),
    after_expiration: CheckoutSessionAfterExpirationSchema.optional().describe(
      'Configuration for actions to take if this Checkout Session expires.'
    ),
    allow_promotion_codes: z
      .boolean()
      .optional()
      .describe('Enables user redeemable promotion codes.'),
    automatic_tax: CheckoutSessionAutomaticTaxSchema.optional().describe(
      'Settings for automatic tax lookup for this session.'
    ),
    billing_address_collection: z
      .enum(['auto', 'required'])
      .optional()
      .describe(
        "Describes whether Checkout should collect the customer's billing address. Defaults to `auto`."
      ),
    branding_settings:
      CheckoutSessionBrandingSettingsSchema.optional().describe(
        'Settings for branding the Checkout Session.'
      ),
    cancel_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .optional()
      .describe(
        'If set, Checkout displays a back button and customers are directed to this URL if they decide to cancel payment. Not allowed when `ui_mode` is `embedded_page` or `elements`.'
      ),
    client_reference_id: z
      .string()
      .max(200)
      .optional()
      .describe(
        'A unique string to reference the Checkout Session. Can be a customer ID, a cart ID, or similar.'
      ),
    consent_collection:
      CheckoutSessionConsentCollectionSchema.optional().describe(
        'Configuration for the Checkout Session to gather active consent from customers.'
      ),
    currency: z
      .string()
      .min(1)
      .max(4)
      .optional()
      .describe('Currency code, in lowercase. Defaults to `usdc`.'),
    custom_fields: z
      .array(CheckoutSessionCustomFieldSchema)
      .max(3)
      .optional()
      .describe(
        'Collect additional information from your customer using custom fields. Up to 3 fields are supported.'
      ),
    custom_text: CheckoutSessionCustomTextSchema.optional().describe(
      'Display additional text for your customers using custom text.'
    ),
    customer: z
      .string()
      .optional()
      .describe(
        'ID of an existing Customer to attach to this Session. If not provided, Checkout creates a new Customer, subject to `customer_creation`.'
      ),
    customer_account: z
      .string()
      .optional()
      .describe('ID of the Account for this Session.'),
    customer_creation: z
      .enum(['always', 'if_required'])
      .optional()
      .describe(
        'Configures whether a Checkout Session creates a Customer when it completes.'
      ),
    customer_email: z
      .string()
      .email()
      .max(800)
      .optional()
      .describe(
        "If provided, this value is used to prefill the customer's email at Checkout."
      ),
    customer_update: CheckoutSessionCustomerUpdateSchema.optional().describe(
      'Controls what fields on Customer can be updated by the Checkout Session.'
    ),
    discounts: z
      .array(CheckoutSessionDiscountSchema)
      .max(1)
      .optional()
      .describe(
        'The coupon or promotion code to apply to this Session. Maximum of 1.'
      ),
    excluded_payment_method_types: z
      .array(z.string())
      .optional()
      .describe(
        'The list of payment method types to exclude from use with this payment.'
      ),
    expires_at: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        'The timestamp at which the Checkout Session expires. Defaults to 24 hours after Session creation.'
      ),
    integration_identifier: z
      .string()
      .max(200)
      .optional()
      .describe(
        'The integration identifier for this Checkout Session. Multiple sessions can share the same integration identifier.'
      ),
    invoice_creation: CheckoutSessionInvoiceCreationSchema.optional().describe(
      'Generate a post-payment Invoice for one-time payments.'
    ),
    line_items: z
      .array(CheckoutSessionLineItemSchema)
      .max(100)
      .optional()
      .meta({
        description:
          'A list of items the customer is purchasing. Maximum of 100 line items.',
        'x-zoneless-required': 'Required in payment and subscription mode',
      }),
    locale: z
      .string()
      .optional()
      .describe(
        'The IETF language tag of the locale Checkout is displayed in. Defaults to `auto`.'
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
        'Settings for Managed Payments for this Checkout Session and resulting PaymentIntents, Invoices, and Subscriptions.'
      ),
    metadata: MetadataSchema,
    name_collection: CheckoutSessionNameCollectionSchema.optional().describe(
      'Controls name collection settings for the session.'
    ),
    optional_items: z
      .array(CheckoutSessionOptionalItemSchema)
      .max(10)
      .optional()
      .describe(
        'The optional items to present to the customer at checkout. Maximum of 10.'
      ),
    origin_context: z
      .enum(['mobile_app', 'web'])
      .optional()
      .describe(
        'Where the user is coming from. This informs the optimizations that are applied to the session.'
      ),
    payment_intent_data:
      CheckoutSessionPaymentIntentDataSchema.optional().describe(
        'A subset of parameters passed to PaymentIntent creation for Checkout Sessions in `payment` mode.'
      ),
    payment_method_collection: z
      .enum(['always', 'if_required'])
      .optional()
      .describe(
        'Configures whether a Checkout Session should collect a payment method. Defaults to `always`.'
      ),
    payment_method_options:
      CheckoutSessionPaymentMethodOptionsSchema.optional().describe(
        'Payment-method-specific configuration for the PaymentIntent or SetupIntent generated by this Session.'
      ),
    payment_method_types: z
      .array(z.enum(['crypto']))
      .optional()
      .describe(
        'The list of payment method types this Checkout Session is allowed to accept. Defaults to `crypto`.'
      ),
    permissions: CheckoutSessionPermissionsSchema.optional().describe(
      'Sets up permissions for various actions (for example, `update`) on the Checkout Session object.'
    ),
    phone_number_collection:
      CheckoutSessionPhoneNumberCollectionSchema.optional().describe(
        'Controls phone number collection settings for the session.'
      ),
    redirect_on_completion: z
      .enum(['always', 'if_required', 'never'])
      .optional()
      .describe('Applies to `ui_mode: embedded_page`. Defaults to `always`.'),
    return_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .optional()
      .describe(
        'Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer to after they authenticate or cancel their payment.'
      ),
    saved_payment_method_options:
      CheckoutSessionSavedPaymentMethodOptionsSchema.optional().describe(
        'Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.'
      ),
    setup_intent_data: CheckoutSessionSetupIntentDataSchema.optional().describe(
      'A subset of parameters passed to SetupIntent creation for Checkout Sessions in `setup` mode.'
    ),
    shipping_address_collection:
      CheckoutSessionShippingAddressCollectionSchema.optional().describe(
        'Configuration for Checkout to collect a shipping address from a customer.'
      ),
    shipping_options: z
      .array(CheckoutSessionShippingOptionSchema)
      .max(5)
      .optional()
      .describe(SHIPPING_OPTIONS_DESCRIPTION),
    submit_type: z
      .enum(['auto', 'book', 'donate', 'pay', 'subscribe'])
      .optional()
      .describe(
        'Describes the type of transaction being performed by Checkout, used to customize relevant text on the page.'
      ),
    subscription_data:
      CheckoutSessionSubscriptionDataSchema.optional().describe(
        'A subset of parameters passed to Subscription creation for Checkout Sessions in `subscription` mode.'
      ),
    success_url: z
      .string()
      .url()
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .optional()
      .meta({
        description:
          'The URL to redirect your customer to after they complete payment successfully.',
        'x-zoneless-required':
          'Required unless ui_mode is embedded_page or elements',
      }),
    tax_id_collection: CheckoutSessionTaxIdCollectionSchema.optional().describe(
      'Controls tax ID collection settings for the session.'
    ),
    ui_mode: z
      .enum(['elements', 'embedded_page', 'hosted_page'])
      .optional()
      .describe('The UI mode of the Session. Defaults to `hosted_page`.'),
    wallet_options: CheckoutSessionWalletOptionsSchema.optional().describe(
      'Wallet-specific configuration for this Checkout Session.'
    ),
  })
  .merge(ExpandableSchema)
  .refine(
    (session) =>
      session.mode === 'setup' || (session.line_items?.length ?? 0) > 0,
    {
      message: '`line_items` is required in `payment` and `subscription` mode',
      path: ['line_items'],
    }
  )
  .refine(
    (session) =>
      !(
        session.cancel_url &&
        (session.ui_mode === 'embedded_page' || session.ui_mode === 'elements')
      ),
    {
      message:
        '`cancel_url` is not allowed when `ui_mode` is `embedded_page` or `elements`',
      path: ['cancel_url'],
    }
  );

/**
 * Schema for creating a checkout session via the public API.
 * Hosted mode requires `success_url`.
 * @see https://docs.stripe.com/api/checkout/sessions/create
 */
export const CreateCheckoutSessionSchema =
  CreateCheckoutSessionBaseSchema.refine(
    (session) =>
      session.ui_mode === 'embedded_page' ||
      session.ui_mode === 'elements' ||
      !!session.success_url,
    {
      message:
        '`success_url` is required unless `ui_mode` is `embedded_page` or `elements`',
      path: ['success_url'],
    }
  );

/**
 * Schema for creating a checkout session from a Payment Link template.
 * Allows omitting `success_url` for hosted_confirmation after_completion.
 */
export const CreateCheckoutSessionFromPaymentLinkSchema =
  CreateCheckoutSessionBaseSchema;

export type CreateCheckoutSessionInput = z.infer<
  typeof CreateCheckoutSessionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Update Checkout Session Schema
// ─────────────────────────────────────────────────────────────────────────────

const CheckoutSessionCollectedInformationSchema = z.object({
  shipping_details: z
    .object({
      address: z
        .object({
          country: z
            .string()
            .length(2)
            .describe('Two-letter country code (ISO 3166-1 alpha-2).'),
          line1: z
            .string()
            .min(1)
            .describe(
              'Address line 1, such as the street, PO Box, or company name.'
            ),
          city: z
            .string()
            .optional()
            .describe('City, district, suburb, town, or village.'),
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
        })
        .describe('Customer address.'),
      name: z.string().min(1).max(255).describe('Customer name.'),
    })
    .optional()
    .describe('Shipping information for this Checkout Session.'),
});

/**
 * To retain an existing line item, specify its `id`. To update one, specify its `id` along
 * with the fields to change. To add a new line item, omit `id` and specify `price` or
 * `price_data` with a `quantity`. To remove a line item, omit it from the array entirely.
 */
const UpdateCheckoutSessionLineItemSchema = z
  .object({
    adjustable_quantity:
      CheckoutSessionAdjustableQuantitySchema.optional().describe(
        ADJUSTABLE_QUANTITY_DESCRIPTION
      ),
    id: z
      .string()
      .optional()
      .describe(
        'The ID of an existing line item on the Checkout Session. To retain a line item unchanged, specify only its `id`. To update one, specify its `id` along with the fields to change.'
      ),
    metadata: MetadataSchema,
    price: z
      .string()
      .optional()
      .describe(
        'The ID of the price object. Omit `id` when adding a new line item.'
      ),
    price_data: CheckoutSessionPriceDataSchema.optional().describe(
      LINE_ITEM_PRICE_DATA_DESCRIPTION
    ),
    quantity: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe(LINE_ITEM_QUANTITY_DESCRIPTION),
    tax_rates: z
      .array(z.string())
      .optional()
      .describe(LINE_ITEM_TAX_RATES_DESCRIPTION),
  })
  .refine(
    (lineItem) => !!lineItem.id || !!lineItem.price || !!lineItem.price_data,
    {
      message:
        'A new line item requires `price` or `price_data`; an existing one requires `id`',
    }
  );

export const UpdateCheckoutSessionSchema = z
  .object({
    collected_information:
      CheckoutSessionCollectedInformationSchema.optional().describe(
        'Information about the customer collected within the Checkout Session.'
      ),
    line_items: z
      .array(UpdateCheckoutSessionLineItemSchema)
      .max(100)
      .optional()
      .describe(
        'A list of items the customer is purchasing. To retain an existing line item unchanged, specify only its `id`. To update one, specify its `id` along with the fields to change. To add a new line item, omit `id` and specify `price` or `price_data` with a `quantity`. To remove a line item, omit it from the array. Maximum of 100 line items.'
      ),
    metadata: MetadataSchema,
    shipping_options: z
      .array(CheckoutSessionShippingOptionSchema)
      .max(5)
      .nullable()
      .optional()
      .describe(SHIPPING_OPTIONS_DESCRIPTION),
  })
  .merge(ExpandableSchema);

export type UpdateCheckoutSessionInput = z.infer<
  typeof UpdateCheckoutSessionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Checkout Sessions Schema
// ─────────────────────────────────────────────────────────────────────────────

const CheckoutSessionFilterFields = {
  customer: z
    .string()
    .optional()
    .describe(
      'Only return Checkout Sessions for the Customer specified by this customer ID.'
    ),
  customer_account: z
    .string()
    .optional()
    .describe(
      'Only return Checkout Sessions for the Account specified by this ID.'
    ),
  customer_details: z
    .object({
      email: z
        .string()
        .email()
        .max(800)
        .describe('Only return Checkout Sessions with this customer email.'),
    })
    .optional()
    .describe('Only return Checkout Sessions with the given customer details.'),
  payment_intent: z
    .string()
    .optional()
    .describe(
      'Only return Checkout Sessions for the PaymentIntent specified by this ID.'
    ),
  payment_link: z
    .string()
    .optional()
    .describe(
      'Only return Checkout Sessions for the Payment Link specified by this ID.'
    ),
  status: z
    .enum(['complete', 'expired', 'open'])
    .optional()
    .describe('Only return Checkout Sessions with this status.'),
  subscription: z
    .string()
    .optional()
    .describe(
      'Only return Checkout Sessions for the Subscription specified by this ID.'
    ),
};

export const ListCheckoutSessionsSchema = z
  .object({
    ...CheckoutSessionFilterFields,
    ...PaginationFields,
    created: CreatedFilterSchema.optional().describe(
      'Only return Checkout Sessions that were created during the given date interval.'
    ),
  })
  .merge(ExpandableSchema);

export type ListCheckoutSessionsInput = z.infer<
  typeof ListCheckoutSessionsSchema
>;

export const ListCheckoutSessionsFiltersSchema = z.object(
  CheckoutSessionFilterFields
);
export type ListCheckoutSessionsFiltersInput = z.infer<
  typeof ListCheckoutSessionsFiltersSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Expire Checkout Session Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Takes no parameters. Only sessions in the `open` status can be expired.
 */
export const ExpireCheckoutSessionSchema = z.object({});
export type ExpireCheckoutSessionInput = z.infer<
  typeof ExpireCheckoutSessionSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// List Checkout Session Line Items Schema
// ─────────────────────────────────────────────────────────────────────────────

export const ListCheckoutSessionLineItemsSchema = z
  .object(PaginationFields)
  .merge(ExpandableSchema);

export type ListCheckoutSessionLineItemsInput = z.infer<
  typeof ListCheckoutSessionLineItemsSchema
>;

// ─────────────────────────────────────────────────────────────────────────────
// Prepare Checkout Payment Schema (public payment_pages)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Body for POST /v1/payment_pages/:urlSlug/prepare.
 * Collects customer details configured on the Checkout Session before building
 * the unsigned payment transaction.
 */
export const PrepareCheckoutPaymentAddressSchema = z.object({
  line1: z.string().max(500).optional(),
  line2: z.string().max(500).optional(),
  city: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  postal_code: z.string().max(20).optional(),
  country: z.string().length(2).optional(),
});

export const PrepareCheckoutPaymentShippingAddressSchema =
  PrepareCheckoutPaymentAddressSchema.extend({
    /** Recipient name required by Stripe when collecting a shipping address. */
    name: z.string().max(150).optional(),
  });

/** What the hosted page sends once the buyer's wallet has signed. */
export const ConfirmCheckoutPaymentSchema = z.object({
  signature: z.string().min(1).max(200).optional(),
  signed_transaction: z.string().min(1).optional(),
  already_subscribed: z.boolean().optional(),
  subscription_step: z.enum(['init_authority', 'subscribe']).optional(),
});
export type ConfirmCheckoutPaymentInput = z.infer<
  typeof ConfirmCheckoutPaymentSchema
>;

export const PrepareCheckoutPaymentSchema = z.object({
  payer_wallet: z.string().min(1),
  email: z.string().email().max(512).optional(),
  name: z.string().max(150).optional(),
  business_name: z.string().max(150).optional(),
  phone: z.string().max(20).optional(),
  /** Structured billing address matching Stripe Checkout. */
  address: PrepareCheckoutPaymentAddressSchema.optional(),
  /** Structured shipping address matching Stripe Checkout. */
  shipping_address: PrepareCheckoutPaymentShippingAddressSchema.optional(),
  tax_id: z.string().max(50).optional(),
  custom_fields: z
    .array(
      z.object({
        key: z.string().min(1).max(200),
        value: z.string().max(255),
      })
    )
    .max(3)
    .optional(),
  terms_of_service_accepted: z.boolean().optional(),
});
export type PrepareCheckoutPaymentInput = z.infer<
  typeof PrepareCheckoutPaymentSchema
>;

/**
 * Body of the test helper that completes a session: the details hosted
 * Checkout would collect. The payer defaults to the simulated test wallet.
 */
export const CompleteSimulatedCheckoutSchema =
  PrepareCheckoutPaymentSchema.extend({
    payer_wallet: z.string().min(1).optional(),
  });
export type CompleteSimulatedCheckoutInput = z.infer<
  typeof CompleteSimulatedCheckoutSchema
>;
