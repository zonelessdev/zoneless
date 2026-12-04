import { z } from 'zod';

/**
 * A value of metadata. An update removes a key that is given an empty value,
 * and null is read as an empty value.
 */
const MetadataValueSchema = z
  .string()
  .nullable()
  .transform((value) => value ?? '');

/** Null, which an empty value is read as, removes every key on an update. */
export const MetadataSchema = z
  .record(z.string(), MetadataValueSchema)
  .nullable()
  .optional()
  .describe(
    'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.\n\nTo remove a key, give it an empty value. To remove every key, give `metadata` an empty value.'
  );
