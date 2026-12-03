import { z } from 'zod';

export const AddressSchema = z.object({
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

/** Where a physical product is sent, and how it is tracked. */
export const ShippingSchema = z.object({
  address: AddressSchema.describe('Shipping address.'),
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
