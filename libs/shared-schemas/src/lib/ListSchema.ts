import { z } from 'zod';

/** A range of timestamps, sent as `created[gte]=…`. */
const RangeFilterSchema = z.object({
  gt: z
    .number()
    .int()
    .optional()
    .describe('Minimum value to filter by (exclusive).'),
  gte: z
    .number()
    .int()
    .optional()
    .describe('Minimum value to filter by (inclusive).'),
  lt: z
    .number()
    .int()
    .optional()
    .describe('Maximum value to filter by (exclusive).'),
  lte: z
    .number()
    .int()
    .optional()
    .describe('Maximum value to filter by (inclusive).'),
});

/**
 * A filter on the `created` timestamp: one exact timestamp, sent as
 * `created=…`, or a range of them.
 */
export const CreatedFilterSchema = z.union([
  z.number().int(),
  RangeFilterSchema,
]);

/** Cursor pagination parameters accepted by every list endpoint. */
export const PaginationFields = {
  ending_before: z
    .string()
    .optional()
    .describe(
      'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. If a list request returns 100 objects starting with `obj_bar`, pass `ending_before=obj_bar` to fetch the previous page.'
    ),
  limit: z
    .number()
    .int()
    .min(1)
    .max(100)
    .optional()
    .describe(
      'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.'
    ),
  starting_after: z
    .string()
    .optional()
    .describe(
      'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. If a list request returns 100 objects ending with `obj_foo`, pass `starting_after=obj_foo` to fetch the next page.'
    ),
};
