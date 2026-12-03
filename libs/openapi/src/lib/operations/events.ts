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
    example: { path: { id: 'evt_z_1Nv0FGQ9RKHgCVdK' } },
    returns:
      'Returns an `Event` object if a valid identifier was provided. All events share a common structure. The only property that differs is `data`.\n\nIn each case, `data` has an attribute called `object`, and its value is the same as retrieving that object directly from the API. For example, a `payout.paid` event has the same information as retrieving the payout would.\n\nWhere the attributes of an object have changed, `data` also contains a dictionary called `previous_attributes` with the values they had before.',
    stripeDocsUrl: 'https://docs.stripe.com/api/events/retrieve',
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
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` events, starting after event `starting_after`. Each entry in the array is a separate `Event` object. If no more events are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/events/list',
  },
];
