import { z } from 'zod';

export const MetadataSchema = z
  .record(z.string(), z.string())
  .optional()
  .describe(
    'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.'
  );
