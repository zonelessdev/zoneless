import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { ExpandableSchema } from './ExpandableSchema';

// ─────────────────────────────────────────────────────────────────────────────
// List Events Schema
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Schema for listing events.
 * Events support filtering by creation timestamp, event type(s), and pagination.
 *
 * @see https://docs.zoneless.com/events/list
 */
export const ListEventsSchema = z
  .object({
    ...PaginationFields,
    created: CreatedFilterSchema.describe(
      'Only return events that were created during the given date interval.'
    ),
    related_object: z.string().meta({
      description:
        'Only return the events for this object, for example the events of one payment intent. Events match when their `data.object.id` is this ID.',
      'x-zoneless-extension': true,
    }),
    type: z
      .string()
      .describe(
        'A specific event name, or a group of events using `*` as a wildcard. For example, `account.*` returns all account events.'
      ),
    types: z
      .array(z.string())
      .max(20)
      .describe(
        'An array of up to 20 specific event names. You may pass either `type` or `types`, but not both.'
      ),
  })
  .merge(ExpandableSchema)
  .partial();

export type ListEventsInput = z.infer<typeof ListEventsSchema>;
