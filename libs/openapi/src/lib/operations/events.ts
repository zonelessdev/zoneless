import { ListEventsSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Events';

export const EVENT_OPERATIONS: ApiOperation[] = [
  {
    method: 'get',
    path: '/v1/events/{id}',
    tag: TAG,
    summary: 'Retrieve an event',
    description:
      'Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.',
    response: { type: 'Event' },
  },
  {
    method: 'get',
    path: '/v1/events',
    tag: TAG,
    summary: 'List all events',
    description:
      'Lists events, going back up to 30 days. Platforms receive events for themselves and all their connected accounts.',
    query: ListEventsSchema,
    bracketArrays: ['types'],
    response: { list: 'Event' },
  },
];
