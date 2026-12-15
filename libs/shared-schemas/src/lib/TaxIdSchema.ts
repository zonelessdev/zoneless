import { z } from 'zod';
import { TAX_ID_TYPES } from '@zoneless/shared-types';
import { ExpandableSchema } from './ExpandableSchema';
import { PaginationFields } from './ListSchema';

/** How many tax IDs Stripe lets a customer have. */
export const MAX_TAX_IDS = 5;

/** A tax ID to add to a customer. The API checks its value once it knows its type. */
export const TaxIdDataFields = {
  type: z
    .enum(TAX_ID_TYPES)
    .describe('Type of the tax ID, such as `eu_vat`, `gb_vat` or `us_ein`.'),
  value: z
    .string()
    .describe(
      'Value of the tax ID. It has to have the format of its type, and can be given with or without spaces and punctuation.'
    ),
};

/**
 * Schema for creating a tax ID of a customer.
 */
export const CreateCustomerTaxIdSchema = z
  .object(TaxIdDataFields)
  .merge(ExpandableSchema);
export type CreateCustomerTaxIdInput = z.infer<
  typeof CreateCustomerTaxIdSchema
>;

/**
 * Schema for listing the tax IDs of a customer.
 */
export const ListCustomerTaxIdsSchema = z
  .object(PaginationFields)
  .merge(ExpandableSchema);
export type ListCustomerTaxIdsInput = z.infer<typeof ListCustomerTaxIdsSchema>;
