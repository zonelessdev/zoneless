// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Event } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type { ListEventsInput } from './Inputs';

export class Events extends BaseResource {
  /** Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook. */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Event>;
  retrieve(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<Event>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Event> {
    return this.Send<Event>('GET', `/events/${id}`, params, options);
  }

  /** Lists events, going back up to 30 days. Platforms receive events for themselves and all their connected accounts. */
  list(
    params?: ListEventsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Event> {
    return this.SendList<Event>(`/events`, params, options, ['types']);
  }
}
