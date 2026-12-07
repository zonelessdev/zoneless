import { z } from 'zod';

export const ExpandableSchema = z.object({
  expand: z
    .array(z.string())
    .optional()
    .describe('Specifies which fields in the response should be expanded.'),
});

export type ExpandableInput = z.infer<typeof ExpandableSchema>;
